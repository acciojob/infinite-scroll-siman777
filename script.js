let itemNumber=1;
const list=document.querySelector("#infi-list");

function addItem(count){
    for(let i=0;i<count;i++){
        const item=document.createElement("li");
        item.textContent=`Item Number ${itemNumber}`;
        list.appendChild(item);
        itemNumber++;
    }
};

addItem(10);

list.addEventListener("scroll",(e)=>{
    const maxTopScroll=list.scrollHeight-list.clientHeight;
    if(list.scrollTop>=maxTopScroll-1){
        addItem(2);
        console.log("2 new itemAdded");
    }
})