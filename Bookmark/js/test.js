var inputName = document.getElementById("NameInput");
var inputURL = document.getElementById("urlInput");
var tableData = document.getElementById("tableData");
var buttonsub = document.getElementById("submit");



var listes = []

if(localStorage.getItem("site")){
  listes = JSON.parse(localStorage.getItem("site"))
  display()
}

function adding(){
if(validateInput(inputRegex.Name , inputName) && validateInput(inputRegex.URL , inputURL)){


 var list = {

      Name : inputName.value ,
      URL :  inputURL.value, 
    }
    listes.push(list)
    restAllInput()
    
    localStorage.setItem("site", JSON.stringify(listes))
display()
}
   
}


// rest element
function restAllInput(){
  inputName.value = null;
  inputURL.value = null;
  inputName.classList.remove("is-valid" , "is-invalid");
  inputURL.classList.remove("is-valid" , "is-invalid");
}


function display(){
  var box = ``
  for(var i=0 ; i<listes.length ; i++ )
    box+= `
  
  

      <tr >
        <td >${i+1}</td>
        <td >${listes[i].Name}</td>
        
            
        
        <td class="  " > <a href="${listes[i].URL}" target="_blank" class="btn bnts">
         <i class="fa-solid fa-eye"></i>
          Visit </a> 
          </td>
        <td class=" btns">  <button onclick="deletInput(${i})" class="btn-3"> <i class="fa-solid fa-trash-can "></i> Delet</button></td>
       
       
    </tr>


`

tableData.innerHTML= box;
} 

//  delet input
function deletInput(index){

listes.splice(index , 1)
// save inside localstorage
localStorage.setItem("site" ,JSON.stringify(listes))

display()
}


var inputRegex = {
Name : /^[A-Z][a-z]{2 ,}$/,
URL: /^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/.*)?$/i,

}






function validateInput(regex , Input){

if(regex.test(Input.value)){
  Input.classList.add("is-valid")
   Input.classList.remove("is-invalid")
   Input.nextElementSibling.classList.replace("d-block" , "d-none")
  return true;
}
else{
   Input.classList.add("is-invalid")
   Input.classList.remove("is-valid")
      Input.nextElementSibling.classList.replace("d-none" , "d-block")
  return false;
}
}