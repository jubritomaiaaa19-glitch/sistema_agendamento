<?php
require "config.php";

$titulo=$_POST["titulo"];
$cliente=$_POST["cliente"];
$data=$_POST["data"];
$inicio=$_POST["inicio"];
$fim=$_POST["fim"];
$local=$_POST["local"];
$status=$_POST["status"];
$obs=$_POST["observacoes"];
$servico=$_POST["titulo"];

$check = $conn->prepare("SELECT * FROM agendamentos WHERE data_agendamento=? AND hora_agendamento=?");
$check->bind_param("ss",$data,$inicio);
$check->execute();
$re = $check->get_result();

if($re->num_rows>0){
    echo "ocupado";
    exit;
}

$sql=$conn->prepare("INSERT INTO agendamentos (titulo,cliente_nome,servico_nome,data_agendamento,hora_agendamento,fim,local,observacoes,status,id_cliente,id_servico,id_usuario) VALUES (?,?,?,?,?,?,?,?,?,1,1,1)");
$sql->bind_param("sssssssss",$titulo,$cliente,$servico,$data,$inicio,$fim,$local,$obs,$status);

if($sql->execute()){
    echo "ok";
} else {
    echo "erro";
}
?>
