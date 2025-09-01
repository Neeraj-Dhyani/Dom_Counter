let font = document.querySelector("#number");
    let cout = 0;

    function increas(){
        font.innerHTML = cout+=1;
    }
    function decreas(){
        font.innerHTML = cout-=1;
    }
    function reset(){
        font.innerHTML = cout=0;
    }
