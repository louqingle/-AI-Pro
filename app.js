let type="小红书";


function setType(t){

type=t;

}


function generate(){

let input=document.getElementById("input").value;


if(!input){

alert("请输入主题");

return;

}


let text=`

【${type}爆款文案】

标题：

${input}


正文：

🔥 你有没有发现？

很多人忽略了这个细节。

真正优秀的人，都在偷偷提升自己。

今天分享一个简单的方法：

${input}

坚持做下去，你会发现改变。

#成长 #生活 #分享

`;


document.getElementById("output").innerText=text;

}
