function verificar() {
    let opcao = document.getElementById("tema").value
    let mensagem = ""

    switch(opcao) {
        case "1":
            mensagem = "Programação é incrível!"
            break
        case "2":
            mensagem = "Jogos são divertidos!"
            break
        case "3":
            mensagem = "Esportes fazem bem pra saúde!"
            break
        case "4":
            mensagem = "Tecnologia está no futuro!"
            break
        default:
            document.getElementById("resposta").innerText = "Opção inválida"
            return
    }

    document.getElementById("resposta").innerText = mensagem
}