let form=document.querySelector("form");

form.addEventListener("submit",async(e)=>{
  e.preventDefault();

  let dados=new FormData(form);

  let r=await fetch("agendar.php",{method:"POST",body:dados});
  let t=await r.text();

  if(t==="ok"){
    alert("Agendado com sucesso");
    form.reset();
  }else if(t==="ocupado"){
    alert("Horario ocupado");
  }else{
    alert("Erro ao salvar");
  }
});
