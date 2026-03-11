function bd() {
    let data= [
                {id:1, nome: "John Wick", log:"wick", senha:"1234", email:"wick@Ig.com"}, //0
                {id:2, nome: "Juliana Wick", log:"jwick", senha:"1234@", email:"juwick@Ig.com"},//1
                {id:3, nome: "Fulano Wick", log:"fulano", senha:"fulano1234@", email:"fulanouwick@Ig.com"} //2
              ]
   
    let json = JSON.stringify(data) 

    localStorage.setItem("meubanco", json)
    
    return json
}

function adicionar() {
    let bd= JSON.parse(localStorage.getItem("meubanco"))

    let ids = Date.now()
    let nome = document.querySelector("#nome").value
    let lg = document.querySelector("#login").value
    let sn = document.querySelector("#senha").value
    let mail = document.querySelector("#email").value

    let cad = {id:ids, nome:nome, log:lg, senha:sn, email:mail}

    bd.push(cad)

    let json= JSON.stringify(bd)

    localStorage.setItem("meubanco", json)


}

//const dados= bd("meubanco", json)

//console.log(dados)