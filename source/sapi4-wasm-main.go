//go:build js

package main
import (
 "embed"
 "github.com/phyce/OpenSAPI4/whistler"
 wpack "github.com/phyce/OpenSAPI4/whistler/datapack"
 "fmt"
 "syscall/js"
 "math"
 "unicode/utf16"
 tvtext "github.com/phyce/OpenSAPI4/truvoice/text"
 "github.com/phyce/OpenSAPI4/truvoice"
 "github.com/phyce/OpenSAPI4/truvoice/datapack"
)
//go:embed voices/truvoice voices/microsoft
var files embed.FS
var data *truvoice.Data
var microsoft *whistler.Data
var callback js.Func
type collector struct{ bytes []byte; words []any }
func(c *collector) Audio(b []byte)(int,error){if len(c.bytes)+len(b)>11025*2*120{return 0,fmt.Errorf("speech exceeds two minutes")};c.bytes=append(c.bytes,b...);return len(b),nil}
func(c *collector) Event(e truvoice.Event)error{if e.Kind==truvoice.WordPosition{c.words=append(c.words,map[string]any{"sample":float64(e.Sample),"offset":int(e.Value)})};return nil}
type microsoftCollector struct{*collector}
func(c *microsoftCollector) Event(e whistler.Event)error{if e.Kind==whistler.WordPosition{c.words=append(c.words,map[string]any{"sample":float64(e.Sample),"offset":int(e.Value)})};return nil}
func main(){datapack.EmbeddedFS=files;pack,err:=datapack.Open("voices/truvoice");if err==nil{data,err=truvoice.Load(pack)};if err!=nil{js.Global().Set("sapi4InitError",err.Error());return};wpack.EmbeddedFS=files;wp,e:=wpack.Open("voices/microsoft");if e==nil{microsoft,e=whistler.Load(wp)};if e!=nil{js.Global().Set("sapi4InitError",e.Error());return};callback=js.FuncOf(func(this js.Value,args []js.Value)(result any){defer func(){if r:=recover();r!=nil{result=map[string]any{"error":fmt.Sprint(r)}}}();o:=args[0];if o.Get("engine").Type()==js.TypeString&&o.Get("engine").String()=="microsoft"{return speakMicrosoft(o)};index:=o.Get("voice").Int();process:=data.NewProcess();rules:=o.Get("rules");if rules.Type()==js.TypeObject{for i:=0;i<rules.Length();i++{r:=rules.Index(i);kind:=tvtext.Text;if r.Get("ipa").Type()==js.TypeBoolean&&r.Get("ipa").Bool(){kind=tvtext.IPA};if err:=process.Lexicon().Add(kind,utf16.Encode([]rune(r.Get("word").String())),utf16.Encode([]rune(r.Get("pronunciation").String())));err!=nil{return map[string]any{"error":"pronunciation: "+err.Error()}}}};engine,err:=process.NewEngine(index);if err!=nil{return map[string]any{"error":err.Error()}};basePitch,baseSpeed:=engine.Pitch(),engine.Speed();if semis:=o.Get("pitchSemitones");semis.Type()==js.TypeNumber{p:=math.Round(float64(basePitch)*math.Pow(2,semis.Float()/12));p=math.Max(50,math.Min(400,p));engine.SetPitch(uint16(p))};if ratio:=o.Get("speedRatio");ratio.Type()==js.TypeNumber{v:=math.Round(float64(baseSpeed)*ratio.Float());v=math.Max(50,math.Min(250,v));engine.SetSpeed(uint32(v))};pitch,speed:=o.Get("pitch"),o.Get("speed");if pitch.Type()==js.TypeNumber{if err=engine.SetPitch(uint16(pitch.Int()));err!=nil{return map[string]any{"error":err.Error()}}};if speed.Type()==js.TypeNumber{if err=engine.SetSpeed(uint32(speed.Int()));err!=nil{return map[string]any{"error":err.Error()}}};sink:=&collector{};if err=engine.SpeakString(o.Get("text").String(),sink);err!=nil{return map[string]any{"error":err.Error()}};out:=js.Global().Get("Uint8Array").New(len(sink.bytes));js.CopyBytesToJS(out,sink.bytes);return map[string]any{"pcm":out,"sampleRate":engine.Format().SampleRate,"defaultPitch":int(basePitch),"defaultSpeed":int(baseSpeed),"pitch":int(engine.Pitch()),"speed":int(engine.Speed()),"words":sink.words}});js.Global().Set("sapi4Speak",callback);js.Global().Set("sapi4Ready",true);select{}}

func speakMicrosoft(o js.Value)any{
 mode,ok:=microsoft.Mode(o.Get("mode").String());if !ok{return map[string]any{"error":"Unknown Microsoft voice"}}
 rules:=o.Get("rules");if rules.Type()==js.TypeObject{for i:=0;i<rules.Length();i++{r:=rules.Index(i);if r.Get("ipa").Type()==js.TypeBoolean&&r.Get("ipa").Bool(){word:=r.Get("word").String();microsoft.Lexicon().Remove(word);if _,e:=microsoft.Lexicon().AddIPA(word,r.Get("pronunciation").String());e!=nil{return map[string]any{"error":"Microsoft pronunciation: "+e.Error()}};defer microsoft.Lexicon().Remove(word)}}};engine,err:=microsoft.NewEngine(mode);if err!=nil{return map[string]any{"error":err.Error()}};bp,bs:=engine.Pitch(),engine.Speed()
 if v:=o.Get("pitch");v.Type()==js.TypeNumber{if err=engine.SetPitch(uint16(v.Int()));err!=nil{return map[string]any{"error":"Pitch outside Microsoft mode range"}}}
 if v:=o.Get("speed");v.Type()==js.TypeNumber{if err=engine.SetSpeed(uint32(v.Int()));err!=nil{return map[string]any{"error":"Speed outside Microsoft mode range"}}}
 sink:=&microsoftCollector{&collector{}};if err=engine.SpeakString(o.Get("text").String(),sink);err!=nil{return map[string]any{"error":err.Error()}}
 out:=js.Global().Get("Uint8Array").New(len(sink.bytes));js.CopyBytesToJS(out,sink.bytes);return map[string]any{"pcm":out,"sampleRate":engine.Format().SampleRate,"defaultPitch":int(bp),"defaultSpeed":int(bs),"pitch":int(engine.Pitch()),"speed":int(engine.Speed()),"words":sink.words}
}
