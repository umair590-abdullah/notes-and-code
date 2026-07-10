<?php

if($_SERVER["REQUEST_METHOD"]=="POST")
{
$name=$_POST["name"];
$email=$_POST["email"];
$message=$_POST["message"];
?>

<!DOCTYPE html>
<html>

<head>

<title>Message Received</title>

<style>

body{

font-family:Arial, Helvetica, sans-serif;
background:linear-gradient(to right,#dbeafe,#f8fafc);
margin:0;
padding:0;

}

.container{

width:50%;
margin:80px auto;
background:white;
padding:30px;
border-radius:15px;
box-shadow:0 0 20px rgba(0,0,0,0.2);
text-align:center;

}

h2{

color:#0d6efd;
margin-bottom:25px;

}

.info{

text-align:left;
font-size:18px;
margin-top:20px;
line-height:35px;

}

b{

color:#0d6efd;

}

button{

margin-top:30px;
padding:12px 25px;
background:#0d6efd;
color:white;
border:none;
border-radius:8px;
cursor:pointer;
font-size:16px;

}

button:hover{

background:#084298;

}

</style>

</head>

<body>

<div class="container">

<h2>✅ Message Received Successfully</h2>

<div class="info">

<p><b>Name:</b> <?php echo $name; ?></p>

<p><b>Email:</b> <?php echo $email; ?></p>

<p><b>Message:</b></p>

<p><?php echo nl2br($message); ?></p>

</div>

<button onclick="history.back()">← Back to Portfolio</button>

</div>

</body>

</html>

<?php
}
?>