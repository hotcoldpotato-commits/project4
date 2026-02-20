function showFilter(){
    var o = document.getElementsByClassName("opinion");
    var r = document.getElementsByClassName("recipe");
    var u = document.getElementsByClassName("update");
    
     if(document.getElementById("opinionCheckbox").checked==false){
         for(var i = 0; i < o.length; i++){
             o[i].style.display="none";
         }
    }else{
        for(i = 0; i < o.length; i++){
             o[i].style.display="initial";
         }
    }
    
    if(document.getElementById("recipeCheckbox").checked==false){
        for(i = 0; i < r.length; i++){
             r[i].style.display="none";
         }
    }else{
        for(i = 0; i < r.length; i++){
             r[i].style.display="initial";
         }
    }
    
    if(document.getElementById("updateCheckbox").checked==false){
        for(i = 0; i < u.length; i++){
             u[i].style.display="none";
         }
    }else{
        for(i = 0; i < u.length; i++){
             u[i].style.display="initial";
         }
    }
}

function showAddNew(){
    document.getElementById("newContent").style.display = "block";
}

function addNewArticle(){
    var title = document.getElementById("inputHeader").value;
    var text = document.getElementById("inputArticle").value;
    const article = document.createElement("article");
    const span = document.createElement("span");
    const h2 = document.createElement("h2");
    const p = document.createElement("p");
    const pA = document.createElement("p")
    const a = document.createElement("a");
    
    if(document.getElementById("opinionRadio").checked==true){
        article.classList.add("opinion");
        span.textContent = "Opinion";
    }else if(document.getElementById("recipeRadio").checked==true){
        article.classList.add("recipe");
        span.textContent = "Recipe";
    }else{
        article.classList.add("update");
        span.textContent = "Update";
    }
    
    span.className = "marker";
    h2.textContent = title;
    p.textContent = text;
    a.textContent = "Read more..."
    a.href = "moreDetails.html";
    pA.appendChild(a);
    
    article.append(span,h2,p,pA);
    document.getElementById("articleList").appendChild(article);
}

function filterArticles(){
   
}