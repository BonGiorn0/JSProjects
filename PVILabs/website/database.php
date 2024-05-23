<?php
    $conn      = "";
    function establishConnect(){
        $db_server = "localhost";
        $db_user   = "root";
        $db_pass   = "";
        $db_name   = "mydb";
        global $conn;

        try{
            $conn = mysqli_connect($db_server,
                                $db_user,
                                $db_pass,
                                $db_name);
        }
        catch(mysqli_sql_exception $e){
            $textMessage = $e->getMessage();
            //header('Content-Type: application/json');
            //echo json_encode(($response = array("message"=>"Connection is faild. {$textMessage}", 'valid' => 'false')));
            $response = array("message"=>"Connection is faild. {$textMessage}", 'valid' => 'false');
            return $response;
        }

        if($conn){
            //header('Content-Type: application/json');
            //echo json_encode(($response = array('message'=>'Connection is succes', 'valid' => 'true')));
            return "";
        }else{
            //header('Content-Type: application/json');
            //echo json_encode(($response = array('message'=>'Connection is faild', 'valid' => 'false')));
            $response = array('message'=>'Connection is faild', 'valid' => 'false');
            return $response;
        }
    }
?>


