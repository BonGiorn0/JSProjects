<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CMS</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="Students.css">
    <link rel="manifest" href="./manifest.json">

</head>

<body>
    <?php include("config.php"); ?>
    <nav class="navbar navbar-expand-lg navbar-light bg-dark-subtle">
        <div class="container-fluid">
            <a class="navbar-brand" href="#">CMS</a>
            <ul class="navbar-nav ms-auto">
                <li class="nav-item dropdown ms-auto me-2">
                    <a class="nav-link" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="bi bi-bell h4"></i>
                        <span class="blinking-red-circle"></span> <!-- New: Blinking red circle -->
                    </a>
                    <ul class="dropdown-menu">
                        <li>
                            <a class="dropdown-item" href="#">
                                <i class="bi bi-person-circle h5"></i>
                                Some Message
                            </a>
                        </li>
                        <li>
                            <a class="dropdown-item" href="#">
                                <i class="bi bi-person-circle h5"></i>
                                Some Message
                            </a>
                        </li>
                        <li>
                            <a class="dropdown-item" href="#">
                                <i class="bi bi-person-circle h5"></i>
                                Some Message
                            </a>
                        </li>
                    </ul>
                </li>
            </ul>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-sm-0">
                    <li class="nav-item d-lg-none">
                        <a class="nav-link active" aria-current="page" href="#">Students</a>
                    </li>
                    <li class="nav-item d-lg-none">
                        <a class="nav-link" href="#">Dashboard</a>
                    </li>
                    <li class="nav-item d-lg-none">
                        <a class="nav-link" href="#">Tasks</a>
                    </li>
                </ul>
                <ul class="navbar-nav ms-auto mb-2 mb-lg-0 profile-menu"> 
                    <li class="nav-item dropdown">
                        <a class="nav-link" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="bi bi-person-circle h4"></i>
                            Yasper Moglot
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#">Profile</a></li>
                            <li><a class="dropdown-item" href="#">Log out</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    <div class="modal fade" id="addStudentModal" tabindex="-1" aria-labelledby="addStudentModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="addStudentModalLabel">Add Students</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <!-- Your form to add students goes here -->
                    <form id="form">
                        
                        <div class="mb-3">
                            <label for="group" class="form-label">Group</label>
                            <select id="group" class="form-select" 
                                title="Select the group from the drop-down list" >

                                <option value="" data-group-id="0">--Select Group--</option>
                                <?php foreach($groupArr as $key => $group){ ?>
                                <option value="<?= $key ?>" data-group-id="<?= $key ?>"><?= $group ?></option>
                                <?php } ?>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="studentName" class="form-label">Student Name</label>
                            <input type="text" class="form-control" id="studentName" >
                        </div>
                        <div class="mb-3">
                            <label for="gender" class="form-label">Gender</label>
                            <select id="gender" class="form-select" 
                                title="Select the group from the drop-down list">

                                <option value="" data-gender-id="0">--Select Gender--</option>
                                <?php foreach($genderArr as $key => $gender){ ?>
                                <option value="<?= $key ?>" data-gender-id="<?= $key ?>"><?= $gender ?></option>
                                <?php } ?>

                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="birthday-date" class="form-label">Birthday</label>
                            <input type="date" id="birthday-date" class="form-control" 
                                min="1930-01-01" max="2008-12-31" 
                                title="Select the birthday date from the drop-down calendar">
                        </div>
                        <div style="display: flex;">
                            <label class="form-label" for="flexSwitchCheckDefault">Status</label>
                            <div class="ms-2 form-switch">
                                <input class="form-check-input" type="checkbox" id="flexSwitchCheckDefault" >
                            </div>
                        </div>
                        <!-- Add more form fields as needed -->
                    </form>
                </div>
                <div class="modal-footer">
                    <div class="d-flex justify-content-end">
                        <div id="divErrors" class="container-fluid d-flex align-items-center border border-danger me-3 text-danger rounded-2 d-none"></div>
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="submit" form="form" class="btn btn-primary ms-3">Save changes</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="modal fade" id="deleteStudentModal" tabindex="-1" aria-labelledby="deleteStudentModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="deleteStudentModalLabel">Delete student</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-danger" data-bs-dismiss="modal">Delete</button>
                </div>
            </div>
        </div>
    </div>
    <div class="row ">
        <div class="col-2 sidebar text-black d-none d-lg-block">
            <ul class="nav flex-column m-3">
                <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="#">Students</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Dashboard</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Tasks</a>
                </li>
            </ul>
        </div>
        <div class="col-12 col-lg-10">
        <div class="container mt-4">
            <h2>Students1</h2>
            <div class="d-flex justify-content-end mb-3">
                <button class="btn btn-white border" id="addRowBtn" data-bs-toggle="modal" data-bs-target="#addStudentModal"><i class="bi bi-plus h3"></i></button>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered text-center text-nowrap">
                    <thead>
                        <tr>
                            <th scope="col"><input type="checkbox"></th>
                            <th scope="col">Group</th>
                            <th scope="col">Name</th>
                            <th scope="col">Gender</th>
                            <th scope="col">Birthday</th>
                            <th scope="col">Status</th>
                            <th scope="col">Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        
                    </tbody>
                </table>
            </div>
        </div>
        <nav aria-label="Page navigation example">
            <ul class="pagination justify-content-center">
            <li class="page-item"><a class="page-link" href="#"><</a></li>
            <li class="page-item"><a class="page-link" href="#">1</a></li>
            <li class="page-item"><a class="page-link" href="#">2</a></li>
            <li class="page-item"><a class="page-link" href="#">3</a></li>
            <li class="page-item"><a class="page-link" href="#">></a></li>
            </ul>
        </nav>
        </div>
    </div>


    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.min.js"></script>
    <script src="Students.js"></script>
</body>

</html>
