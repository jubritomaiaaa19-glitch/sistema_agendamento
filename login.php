<?php
require "config.php";

$email = $_POST["email"];
$senha = $_POST["senha"];

$sql = "SELECT * FROM usuarios WHERE email=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s",$email);
$stmt->execute();
$r = $stmt->get_result();

if($r->num_rows==0){
    echo "erro";
    exit;
}

$u = $r->fetch_assoc();

if(password_verify($senha,$u["senha"])){
    echo "ok";
} else {
    echo "erro";
}
?>