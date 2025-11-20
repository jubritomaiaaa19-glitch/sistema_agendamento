<?php
require "config.php";

$res = $conn->query("SELECT * FROM agendamentos ORDER BY data_agendamento,hora_agendamento");

$lista = array();

while($l=$res->fetch_assoc()){
    $lista[]=$l;
}

echo json_encode($lista);
?>
