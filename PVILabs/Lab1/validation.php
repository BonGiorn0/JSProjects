<?php
header("Content-Type: application/x-www-form-urlencoded");
header("Access-Control-Allow-Origin: *");
header("Cache-Control: no-cache");

function handle_error($code, $message) {
    $response["status"] = false;
    $response["error"]["code"] = $code;
    $response["error"]["message"] = $message;
    echo json_encode($response);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (empty($_POST['group'])) {
        handle_error(101, "Choose the group from the dropdown list");
    }
    if (empty($_POST['name'])) {
        handle_error(102, "Student name field can not be empty");
    }
    if (empty($_POST['gender'])) {
        handle_error(104, "Choose the gender from the dropdown list");
    }
    if (empty($_POST['birthday']) || strtotime($_POST['birthday']) === false) {
        handle_error(105, "Choose the date of birth from the dropdown calendar");
    }

    $response["status"] = true;
    echo json_encode($response);
}
else {
    http_response_code(403);
    echo "Requested resource is forbidden";
}
