const url = "http://localhost:3000/api/users";

const ulElement = document.getElementById("users-list");

fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error("שגיאה בתקשורת עם השרת שלנו");
    return response.json();
  })
  .then((users) => {
    ulElement.innerHTML = '';
    users.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = user.name;
      ulElement.appendChild(li);
    });
  })
  .catch((error) => {
    console.error("אירעה שגיאה:", error);
    ulElement.innerHTML = "<li>לא ניתן לטעון את המשתמשים מהשרת.</li>";
  });
