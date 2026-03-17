/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */


document.addEventListener("mousemove", function(e) {
    let x = e.clientX / window.innerWidth;
    let y = e.clientY / window.innerHeight;

    document.body.style.backgroundPosition = `${x*50}px ${y*50}px`;
});