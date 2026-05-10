<?php
$servername = "localhost";
$username = "root";
$password = "";
$dp_name = "mohamed";
$conn = new mysqli($servername, $username, $password, $dp_name);
// $conn = new mysqli('localhost', 'root', '', 'mohamed');
 if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
    echo "";

?>