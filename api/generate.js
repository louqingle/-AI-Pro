export default async function handler(req,res){

const {prompt,type}=req.body;


const response = await fetch(
"https://api.openai.com/v1/chat/completions",
{
method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":
`Bearer ${process.env.OPENAI_API_KEY}`
},

body:JSON.stringify({

model:"gpt-4.1-mini",

messages:[

{
role:"system",
content:
"你是一名专业的新媒体文案专家"
},

{
role:"user",
content:
`请生成一篇${type}类型文案。
主题：${prompt}`
}

]

})

});


const data=await response.json();


res.status(200).json({

result:
data.choices[0].message.content

});


}
