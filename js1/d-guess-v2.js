// חלק ד
const secret = Math.floor(Math.random() * 20) + 1;
console.log("המספר הסודי לבדיקה:", secret); // למחוק שורה זו בסיום הבדיקה

let html = "";

for (let i = 1; i <= 20; i++) {
  let action = "";

  if (i < secret) {
    action = `alert('${i} קטן מהמספר הסודי. נסי מספר גדול יותר.')`;
  } else if (i > secret) {
    action = `alert('${i} גדול מהמספר הסודי. נסי מספר קטן יותר.')`;
  } else {
    action = `document.body.style.color = 'green'; document.body.innerHTML = '<h1>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${secret}.</h1>'`;
  }

  html += `<button type="button" onclick="${action}">${i}</button>\n`;
}

document.body.innerHTML = html;