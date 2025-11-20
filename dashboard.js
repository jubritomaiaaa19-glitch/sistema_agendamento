async function carregar(){
  let r=await fetch("listar_agendamentos.php");
  let dados=await r.json();

  let lista=document.getElementById("lista-agendamentos");
  lista.innerHTML="";

  dados.forEach(a=>{
    let d=document.createElement("div");
    d.classList.add("card");

    d.innerHTML=`
      <h3>${a.titulo}</h3>
      <p>Cliente: ${a.cliente_nome}</p>
      <p>Serviço: ${a.servico_nome}</p>
      <p>Data: ${a.data_agendamento}</p>
      <p>Hora: ${a.hora_agendamento}</p>
      <p>Status: ${a.status}</p>
      <p>Local: ${a.local}</p>
      <p>Obs: ${a.observacoes}</p>
    `;

    lista.appendChild(d);
  });
}

carregar();
