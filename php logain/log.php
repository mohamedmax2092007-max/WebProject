<?php
include ("connect.php");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="log.css">
    <title>Document</title>
</head>
<body>
   <div id="log"> 
    <h1>Login Form</h1>
    <form action="logain.php" method="post" name="login">
        <label for="username">Username:</label>
        <input type="text" name="username" placeholder="Username"><br><br>
        <label for="password">Password:</label>
        <input type="password" name="password" placeholder="Password"><br><br>
        <button type="submit" id="login-btn" value="Login" name="login">Login</button>
    </form>
   </div> 
</body>
</html>