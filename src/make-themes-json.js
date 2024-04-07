const fs = require("fs"),
  dirUrl = "assets/layout/images/themes";
const dir = fs.readdir(dirUrl, (err, data) => {
  let themes = [];
  data.forEach((data) => {
    let colorScheme = data.includes("dark") ? "dark" : "light";
    let theme = {
      name: data.split(".")[0],
      src: `${dirUrl}/${data}`,
      colorScheme: colorScheme,
    };
    themes.push(theme);
  });
  const json = JSON.stringify(themes);
  fs.writeFile("./app/layout/api/themes.json", json, {}, (err) => {
    if (err) {
      return console.log(err);
    }
    console.log("Themes Updated");
  });
});
