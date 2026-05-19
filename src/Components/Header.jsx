import { Link } from "react-router-dom"

export const Header=()=>{
    return (
        <>
        
        <center>

            <nav class="navbar navbar-expand-lg navbar-light bg-success p-3">
  <div class="container-fluid">
    <a class="navbar-brand fs-3 text-light me-5 ms-3" href="#">🍓Royal Fruits Hub</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav navv">
        <li class="nav-item">
          <Link class="nav-link active text-light ms-3 fs-5" aria-current="page" to="/">Home</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link text-light ms-3 fs-5 hover-danger" to="/about">About</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link text-light ms-3 fs-5" to="/products">Products</Link>
        </li>

<li class="nav-item">
          <Link class="nav-link text-light ms-3 fs-5" to="/contact">User Form</Link>
        </li>

        </ul>
      

    </div>
  </div>
</nav>

        </center>
        </>
    )
}


