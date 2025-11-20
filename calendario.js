const currentMonthText = document.getElementById("current-month");
const daysGrid = document.getElementById("days-grid");

let date = new Date();

function loadCalendar() {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    currentMonthText.textContent = date.toLocaleString("pt-BR", {
        month: "long",
        year: "numeric"
    });

    daysGrid.innerHTML = "";

    fetch("listar_agendamentos.php")
        .then(r => r.json())
        .then(agendamentos => {
            let diasComAgendamento = {};

            agendamentos.forEach(a => {
                const dia = new Date(a.data_agendamento).getDate();
                diasComAgendamento[dia] = true;
            });

            for (let i = 0; i < firstDay; i++) {
                const div = document.createElement("div");
                div.classList.add("date-button-previous");
                daysGrid.appendChild(div);
            }

            for (let d = 1; d <= lastDay; d++) {
                const div = document.createElement("button");
                div.classList.add("date-button");
                div.textContent = d;

                if (
                    d === new Date().getDate() &&
                    month === new Date().getMonth() &&
                    year === new Date().getFullYear()
                ) {
                    div.classList.add("today");
                }

                if (diasComAgendamento[d]) {
                    div.style.backgroundColor = "#dbc7ab";
                    div.style.fontWeight = "bold";
                    div.style.border = "2px solid #584b38";
                }

                div.onclick = () => abrirDia(d, month + 1, year);
                daysGrid.appendChild(div);
            }
        });
}

function abrirDia(dia, mes, ano) {
    fetch("listar_agendamentos.php")
        .then(r => r.json())
        .then(lista => {
            let filtrados = lista.filter(a => {
                const data = new Date(a.data_agendamento);
                return (
                    data.getDate() === dia &&
                    data.getMonth() + 1 === mes &&
                    data.getFullYear() === ano
                );
            });

            if (filtrados.length === 0) {
                alert("Nenhum agendamento neste dia.");
            } else {
                let texto = "";
                filtrados.forEach(a => {
                    texto +=
                        "Cliente: " + a.cliente_nome +
                        "\nServiço: " + a.servico_nome +
                        "\nHorário: " + a.hora_agendamento +
                        "\n\n";
                });
                alert(texto);
            }
        });
}

document.getElementById("prev-month").onclick = () => {
    date.setMonth(date.getMonth() - 1);
    loadCalendar();
};

document.getElementById("next-month").onclick = () => {
    date.setMonth(date.getMonth() + 1);
    loadCalendar();
};

document.getElementById("today-button").onclick = () => {
    date = new Date();
    loadCalendar();
};

loadCalendar();
