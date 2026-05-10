<?php
include ("connect.php");
if (isset($_POST['login'])) {
$username = $_POST['username'];
$password = $_POST['password'];
$sql = "SELECT * FROM logain WHERE username='$username' AND password='$password'";
$result = mysqli_query($conn, $sql); 
$row = mysqli_fetch_array($result , MYSQLI_ASSOC);
$count = mysqli_num_rows($result);
if ($count == 1) {
    Header("Location: R.php");
} else {
    
    echo '<script>
    window.location.href = "log.php";
    alert("Username or Password is Wrong")
    </script>';
}
}
?>