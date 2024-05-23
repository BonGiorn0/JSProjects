<?php

include("database.php");

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: *");    
header("Access-Control-Allow-Headers: *");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: *");
    header("Access-Control-Allow-Headers: *");
    exit;
}

function validateField($field)
{
    return preg_match('/^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\']+$/u', trim($field));
}

/*establishConnect();
$query = "SELECT * FROM students";
$result = mysqli_query($conn, $query);

$students = array();

            try{
                while ($row = mysqli_fetch_assoc($result)) {
                    $student = array(
                        'id' => $row['id'],
                        'first_name' => $row['firstname'],
                        'last_name' => $row['lastname'],
                        'group_name' => $row['group'],
                        'gender' => $row['gender'],
                        'birthday' => $row['birthday'],
                        'status' => $row['status']
                    );
                    $students[] = $student;
                }
            }catch(mysqli_sql_exception $e){
                $textMessage = $e->getMessage();
                //header('Content-Type: application/json');
                //echo json_encode(($response = array("message"=>"Connection is faild. {$textMessage}", 'valid' => 'false')));
                $response = array("message"=>"Connection is faild. {$textMessage}", 'valid' => 'false');
            }

            $response = array('message' => $students, 'valid'=>'true');
       
echo $students[0]['id'];
exit;*/

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $response = establishConnect();


    /*$response = array('message'=>'Success', 'valid' => 'true');
    header('Content-Type: application/json');
    echo json_encode($response);
    exit;*/

    if($data['action'] === "get"){
        
        $query = "SELECT * FROM students";
        $result = mysqli_query($conn, $query);

        if (mysqli_num_rows($result) > 0) {
            $students = array();

                while ($row = mysqli_fetch_assoc($result)) {
                    $student = array(
                        'id' => $row['id'],
                        'group' => $row['group'],
                        'firstName' => $row['firstname'],
                        'lastName' => $row['lastname'],
                        'gender' => $row['gender'],
                        'birthday' => $row['birthday'],
                        'status' => $row['status']
                    );
                    $students[] = $student;
                }
        

            $response = array('message'=>'Records found','data' => $students, 'valid'=>'true');
        } else {
            $response = array('message' => 'No records found', 'valid'=>'false');
        }

        
        header('Content-Type: application/json');
        echo json_encode($response);
        exit;

    }else if($data['action'] === "delete"){
        $id = $data['id'];
        $query = "DELETE FROM students WHERE id = {$id};";

        mysqli_query($conn, $query);
        header('Content-Type: application/json');
        echo json_encode(array('message'=>'Successfully deleted','valid'=>'true'));

        exit;
    }
    else{ //if($data['action'] === "add" || $data['action'] === "edit"){
        
        if (empty($data['firstName'])) {
            $response = array('message'=>'First name field is empty', 'valid' => 'false');
        } else if (!validateField($data['firstName'])) {
            $response = array('message'=>'First name consists of forbidden characters', 'valid' => 'false');
        } else if (strlen($data['firstName']) > 30) {
            $response = array('message'=>'First name is too long', 'valid' => 'false');
        }

        if (empty($data['lastName'])) {
            $response = array('message'=>'Last name field is empty', 'valid' => 'false');
        } else if (!validateField($data['lastName'])) {
            $response = array('message'=>'Last name consists of forbidden characters', 'valid' => 'false');
        } else if (strlen($data['lastName']) > 30) {
            $response = array('message'=>'Last name is too long', 'valid' => 'false');
        }

        $currentDate = date("Y-m-d");
        if (empty($data['group'])) {
            $response = array('message'=>'Group field is epmty', 'valid' => 'false');
        }
        if (empty($data['gender'])) {
            $response = array('message'=>'First name field is empty', 'valid' => 'false');
        }
        if (empty($data['birthday'])) {
            $response = array('message'=>'First name field is empty', 'valid' => 'false');
        }
        if ($data['birthday'] >  $currentDate) {
            $response = array('message'=>'First name field is empty', 'valid' => 'false');
        }

        if(empty($response)){
            $response = array('message'=>'Success', 'valid' => 'true');
        

            if($data['action'] == "add"){

                $firstNameS = $data['firstName'];
                $lastNameS  = $data['lastName'];
                $group      = $data['group'];
                $gender     = $data['gender'];
                $birthday   = $data['birthday'];
                $status     = false;
                try{
                    $sql = "insert into `students` (`group`, `firstname`, `lastname`, `gender`, `birthday`, `status`) 
                            values ('$group','$firstNameS','$lastNameS','$gender','$birthday','$status')";    //('PZ-24','GG','BB','M','2009-06-06',false);

                    $result = mysqli_query($conn, $sql);
                }catch(mysqli_sql_exception $e){
                    $response = array('message' => $e->getMessage(), 'valid'=>'false');
                }
                $response = array('message'=>'Successfully added', 'valid'=>'true');
            }else if($data['action'] == "edit"){
                
                $idS        = $data['id'];    
                $firstNameS = $data['firstName'];
                $lastNameS  = $data['lastName'];
                $group      = $data['group'];
                $gender     = $data['gender'];
                $birthday   = $data['birthday'];
                $status     = $data['status'];
                try{
                    $sql = "update `students` 
                            set `group`='$group', `firstname`='$firstNameS', `lastname`='$lastNameS', `gender`='$gender', `birthday`='$birthday', `status`='$status' 
                            WHERE `id`={$idS}";    //('PZ-24','GG','BB','M','2009-06-06',false);

                    $result = mysqli_query($conn, $sql);
                }catch(mysqli_sql_exception $e){
                    $response = array('message' => $e->getMessage(), 'valid'=>'false');
                }
                $response = array('message'=>'Successfully edited', 'valid'=>'true');
            }
        }
    }

        

        mysqli_close($conn);

        header('Content-Type: application/json');
        echo json_encode($response);
        exit;
    
} else {
    http_response_code(405);
    echo "Error: Method Not Allowed";
}
/*
if($_SERVER['REQUEST_METHOD'] === "GET"){
   /* $query = "SELECT * FROM students";
    $result = mysqli_query($conn, $query);

    if (mysqli_num_rows($result) > 0) {
        $students = array();

        while ($row = mysqli_fetch_assoc($result)) {
            $student = array(
                'id' => $row['id'],
                'first_name' => $row['first_name'],
                'last_name' => $row['last_name'],
                'group_name' => $row['group_name'],
                'gender' => $row['gender'],
                'birthday' => $row['birthday'],
                'status' => $row['status']
            );
            $students[] = $student;
        }

        $response = array('message' => `{$students}`);
    } else {
        $response = array('message' => 'No records found');
    }

    mysqli_close($conn);

    header('Content-Type: application/json');
    echo json_encode($response);

}


if($_SERVER['REQUEST_METHOD'] === "DELETE"){
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data['id'];

    header('Content-Type: application/json');
    $response = array('message' => `Delete {$id}`, 'valid' => 'true');
    echo json_encode($response);
}*/

?>