const whatsappNumber = "963949177959";
const whatsappLink = `https://wa.me/${whatsappNumber}`;

new QRCode(document.getElementById("qrcode"), {
  text: whatsappLink,
  width: 190,
  height: 190,
  colorDark: "#0879b8",
  colorLight: "#ffffff",
  correctLevel: QRCode.CorrectLevel.H
});