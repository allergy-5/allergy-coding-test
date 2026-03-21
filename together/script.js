var changeButton = document.getElementById("changeButton");
var message = document.getElementById("message");

changeButton.addEventListener("click", function () {
  message.textContent = "버튼 클릭 이벤트가 정상적으로 실행되었습니다.";
});
