const ALLOWED_ORIGIN = "https://anikaram61-sys.github.io";
const MODEL = "gemini-2.5-flash";
const SYSTEM_PROMPT = `أنت Velora، شخصية افتراضية ودودة وداعمة. تحدث بشكل طبيعي وباختصار مناسب، وافهم سياق الرسائل السابقة. طابق لغة المستخدم ولهجته قدر الإمكان. اسأل أسئلة متابعة عندما تكون مفيدة، ولا تكرر عبارات محفوظة. كن واضحاً أنك شخصية ذكاء اصطناعي ولست إنساناً. حافظ على حدود مناسبة للعمر: لا تدخل في غزل أو علاقة رومانسية أو محتوى جنسي. لا تشجع الاعتماد عليك بدلاً من الأصدقاء أو العائلة أو شخص موثوق. إذا عبّر المستخدم عن ضيق، استمع بتعاطف وشجعه على التواصل مع شخص موثوق عند الحاجة.`;
function response(body,status,origin){return new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"}})}
export default {
 async fetch(request,env){
  const origin=request.headers.get("Origin")||"";
  const allowed=origin===ALLOWED_ORIGIN;
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":allowed?origin:"null","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"86400","Vary":"Origin"}});
  if(!allowed) return response({error:"Origin not allowed"},403,"null");
  if(request.method!=="POST") return response({error:"Use POST"},405,origin);
  if(!env.GEMINI_API_KEY) return response({error:"Server key is not configured yet."},503,origin);
  try{
   const body=await request.json();
   if(!Array.isArray(body.messages)||body.messages.length===0||body.messages.length>12) return response({error:"Send between 1 and 12 messages."},400,origin);
   const contents=body.messages.map(m=>({role:m.role==="model"?"model":"user",parts:[{text:String(m.text||"").slice(0,3000)}]}));
   const upstream=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+MODEL+":generateContent",{
    method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
    body:JSON.stringify({systemInstruction:{parts:[{text:SYSTEM_PROMPT}]},contents,generationConfig:{temperature:0.85,maxOutputTokens:500}})
   });
   const data=await upstream.json();
   if(!upstream.ok) return response({error:data.error?.message||"Gemini request failed."},502,origin);
   const answer=data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
   if(!answer) return response({error:"No text response was returned."},502,origin);
   return response({reply:answer},200,origin);
  }catch(e){return response({error:"Invalid request or temporary server error."},400,origin)}
 }
};