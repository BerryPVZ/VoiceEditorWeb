#include "tispeech/capi.h"
#include <stdlib.h>
static unsigned char *output;
static int count, rate;
int talk_speak(const char *text,int personality,int pitch,int speed,int style,int voicing,int language){
 if(output)tispeech_free_samples(output);output=0;count=0;rate=0;
 char phonemes[65536];int status=tispeech_text_to_phonemes(language,text,phonemes,sizeof(phonemes));if(status)return status;
 tispeech_voice_options options={personality,pitch,speed,voicing,style,-1,-1,-1,-1};
 return tispeech_synthesize_ex(language,phonemes,&options,&output,&count,&rate);
}
unsigned char *talk_pcm(void){return output;}
int talk_count(void){return count;}
int talk_rate(void){return rate;}
