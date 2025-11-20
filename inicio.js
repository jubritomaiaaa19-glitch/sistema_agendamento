document.addEventListener("DOMContentLoaded", ()=>{

  const toggleSenha = document.getElementById("toggleSenha");
  const senha = document.getElementById("senha");

  if(toggleSenha && senha){
    toggleSenha.addEventListener("click", ()=>{
      let tipo = senha.type === "password" ? "text" : "password";
      senha.type = tipo;
      toggleSenha.textContent = tipo === "password" ? "👁️" : "🙈";
    });
  }

  const form = document.querySelector("form");
  if(!form) return;

  form.addEventListener("submit", async (e)=>{
    e.preventDefault();

    let dados = new FormData(form);

    try {
      let r = await fetch("login.php", { method: "POST", body: dados });
      let t = await r.text();

      if(t.trim() === "ok"){
        window.location.href = "dashboard.html";
      } else {
        alert("Email ou senha incorretos");
      }
    } catch(err) {
      alert("Erro na conexão com o servidor");
      console.error(err);
    }
  });

});
