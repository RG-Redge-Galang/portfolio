<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "galangredge29@gmail.com";
    $subject = "New Contact Form Message";
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);
    $headers = "From: $email";

    $body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

    if(mail($to, $subject, $body, $headers)){
        echo "Message sent successfully!";
    } else {
        echo "Failed to send message.";
    }
}
?>