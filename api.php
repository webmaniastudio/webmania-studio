
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Database Configuration - EDIT THESE FOR INFINITYFREE
$host = 'localhost';
$user = 'root';
$pass = '';
$db   = 'webmania';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}
$conn->set_charset("utf8mb4");

session_start();
$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

// --- Utilities ---
function sendResponse($data) {
    echo json_encode($data);
    exit;
}

function isAuthenticated() {
    // In production, uncomment session check
    return isset($_SESSION['admin_id']);
}

function handleUpload($file, $subfolder = '') {
    $target_dir = "uploads/" . $subfolder;
    if (!is_dir($target_dir)) mkdir($target_dir, 0777, true);
    
    $ext = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));
    $new_name = time() . "_" . uniqid() . "." . $ext;
    $target_file = $target_dir . $new_name;
    
    if (move_uploaded_file($file["tmp_name"], $target_file)) {
        // Return URL relative to current script
        return $target_file; 
    }
    return false;
}

// --- Actions ---

if ($method === 'POST') {
    // For JSON requests (Login, Delete, Message)
    $jsonData = json_decode(file_get_contents("php://input"), true);
    // For FormData requests (Save with files), $_POST and $_FILES are populated automatically
    
    // Login
    if ($action === 'login') {
        $username = $conn->real_escape_string($jsonData['username']);
        $password = $jsonData['password'];
        $sql = "SELECT * FROM admins WHERE username = '$username'";
        $result = $conn->query($sql);
        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            if (password_verify($password, $row['password'])) {
                $_SESSION['admin_id'] = $row['id'];
                sendResponse(["success" => true]);
            }
        }
        sendResponse(["success" => false, "message" => "Invalid credentials"]);
    }
    
    if ($action === 'logout') {
        session_destroy();
        sendResponse(["success" => true]);
    }

    // --- BLOGS ---
    if ($action === 'save_blog') {
        $title = $conn->real_escape_string($_POST['title']);
        $excerpt = $conn->real_escape_string($_POST['excerpt']);
        $content = $conn->real_escape_string($_POST['content']);
        $tags = $conn->real_escape_string($_POST['tags']);
        $read_time = $conn->real_escape_string($_POST['readTime']);
        $image = $_POST['existing_image'] ?? '';

        if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] == 0) {
            $uploaded = handleUpload($_FILES['image_file'], 'blogs/');
            if ($uploaded) $image = $uploaded;
        }

        if (isset($_POST['id']) && !empty($_POST['id'])) {
            $id = intval($_POST['id']);
            $sql = "UPDATE blogs SET title='$title', excerpt='$excerpt', content='$content', image='$image', tags='$tags', read_time='$read_time' WHERE id=$id";
        } else {
            $sql = "INSERT INTO blogs (title, excerpt, content, image, tags, read_time) VALUES ('$title', '$excerpt', '$content', '$image', '$tags', '$read_time')";
        }
        if ($conn->query($sql)) sendResponse(["success" => true]); else sendResponse(["error" => $conn->error]);
    }
    
    if ($action === 'delete_blog') {
        $id = intval($jsonData['id']);
        $conn->query("DELETE FROM blogs WHERE id=$id");
        sendResponse(["success" => true]);
    }

    // --- PORTFOLIOS ---
    if ($action === 'save_portfolio') {
        $title = $conn->real_escape_string($_POST['title']);
        $category = $conn->real_escape_string($_POST['category']);
        $link = $conn->real_escape_string($_POST['link']);
        $image = $_POST['existing_image'] ?? '';

        if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] == 0) {
            $uploaded = handleUpload($_FILES['image_file'], 'portfolio/');
            if ($uploaded) $image = $uploaded;
        }

        if (isset($_POST['id']) && !empty($_POST['id'])) {
            $id = intval($_POST['id']);
            $sql = "UPDATE portfolios SET title='$title', category='$category', image='$image', link='$link' WHERE id=$id";
        } else {
            $sql = "INSERT INTO portfolios (title, category, image, link) VALUES ('$title', '$category', '$image', '$link')";
        }
        if ($conn->query($sql)) sendResponse(["success" => true]); else sendResponse(["error" => $conn->error]);
    }

    if ($action === 'delete_portfolio') {
        $id = intval($jsonData['id']);
        $conn->query("DELETE FROM portfolios WHERE id=$id");
        sendResponse(["success" => true]);
    }

    // --- TEMPLATES ---
    if ($action === 'save_template') {
        $title = $conn->real_escape_string($_POST['title']);
        $category = $conn->real_escape_string($_POST['category']);
        $price = $conn->real_escape_string($_POST['price']);
        $desc = $conn->real_escape_string($_POST['desc']);
        $link = $conn->real_escape_string($_POST['link']);
        $features = $conn->real_escape_string($_POST['features']);
        $image = $_POST['existing_image'] ?? '';
        $file_path = $_POST['existing_file'] ?? '';

        if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] == 0) {
            $uploaded = handleUpload($_FILES['image_file'], 'templates/img/');
            if ($uploaded) $image = $uploaded;
        }

        if (isset($_FILES['source_file']) && $_FILES['source_file']['error'] == 0) {
            $uploaded = handleUpload($_FILES['source_file'], 'templates/files/');
            if ($uploaded) $file_path = $uploaded;
        }

        if (isset($_POST['id']) && !empty($_POST['id'])) {
            $id = intval($_POST['id']);
            $sql = "UPDATE templates SET title='$title', category='$category', price='$price', description='$desc', image='$image', file_path='$file_path', link='$link', features='$features' WHERE id=$id";
        } else {
            $sql = "INSERT INTO templates (title, category, price, description, image, file_path, link, features) VALUES ('$title', '$category', '$price', '$desc', '$image', '$file_path', '$link', '$features')";
        }
        if ($conn->query($sql)) sendResponse(["success" => true]); else sendResponse(["error" => $conn->error]);
    }

    if ($action === 'delete_template') {
        $id = intval($jsonData['id']);
        $conn->query("DELETE FROM templates WHERE id=$id");
        sendResponse(["success" => true]);
    }

    // --- MESSAGES (Support) ---
    if ($action === 'send_message') {
        $name = $conn->real_escape_string($jsonData['name']);
        $phone = $conn->real_escape_string($jsonData['phone']);
        $msg = $conn->real_escape_string($jsonData['message']);
        $sql = "INSERT INTO messages (name, phone, message) VALUES ('$name', '$phone', '$msg')";
        if ($conn->query($sql)) sendResponse(["success" => true]); else sendResponse(["error" => $conn->error]);
    }

    // --- COLLABORATIONS (Contact Form) ---
    if ($action === 'save_collaboration') {
        $name = $conn->real_escape_string($jsonData['name']);
        $phone = $conn->real_escape_string($jsonData['phone']);
        $business = $conn->real_escape_string($jsonData['business']);
        $desc = $conn->real_escape_string($jsonData['description']);
        $budget = $conn->real_escape_string($jsonData['budget']);
        $idea = $conn->real_escape_string($jsonData['idea']);
        
        $sql = "INSERT INTO collaborations (name, phone, business_type, description, budget, idea) VALUES ('$name', '$phone', '$business', '$desc', '$budget', '$idea')";
        if ($conn->query($sql)) sendResponse(["success" => true]); else sendResponse(["error" => $conn->error]);
    }
}

if ($method === 'GET') {
    if ($action === 'get_blogs') {
        $res = $conn->query("SELECT * FROM blogs ORDER BY created_at DESC");
        $out = []; while($row = $res->fetch_assoc()) { $row['tags'] = explode(',', $row['tags']); $out[] = $row; }
        sendResponse($out);
    }
    if ($action === 'get_portfolios') {
        $res = $conn->query("SELECT * FROM portfolios ORDER BY created_at DESC");
        $out = []; while($row = $res->fetch_assoc()) $out[] = $row;
        sendResponse($out);
    }
    if ($action === 'get_templates') {
        $res = $conn->query("SELECT * FROM templates ORDER BY created_at DESC");
        $out = []; while($row = $res->fetch_assoc()) { $row['features'] = explode(',', $row['features']); $out[] = $row; }
        sendResponse($out);
    }
    if ($action === 'get_messages') {
        $res = $conn->query("SELECT * FROM messages ORDER BY created_at DESC");
        $out = []; while($row = $res->fetch_assoc()) $out[] = $row;
        sendResponse($out);
    }
    if ($action === 'get_collaborations') {
        $res = $conn->query("SELECT * FROM collaborations ORDER BY created_at DESC");
        $out = []; while($row = $res->fetch_assoc()) $out[] = $row;
        sendResponse($out);
    }
    if ($action === 'check_auth') {
        sendResponse(["authenticated" => isAuthenticated()]);
    }
}

$conn->close();
?>
