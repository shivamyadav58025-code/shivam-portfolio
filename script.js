const roles = ["Web Developer", "Designer", "Student"];
let i = 0, j = 0;

function typeWriter() {
  if (j < roles[i].length) {
    document.querySelector(".typewriter-text").innerHTML += roles[i].charAt(j);
    j++;
    setTimeout(typeWriter, 100);
  } else {
    setTimeout(() => {
      document.querySelector(".typewriter-text").innerHTML = "";
      j = 0;
      i = (i + 1) % roles.length;
      typeWriter();
    }, 2000); 
  }
}

typeWriter();