/* 全站共用設定（這個檔案是公開的，只放網址和 ID，不要放密碼或金鑰）
 * uploadUrl：收資料程式（Apps Script 網頁應用程式）的網址，結尾是 /exec。
 * googleClientId：Google Cloud 建立的 OAuth 用戶端 ID（結尾是 .apps.googleusercontent.com），給老師專區登入用。
 * 兩個都還沒設定時請留空 ''：教具照常可以自己練習，只是不能開課收資料。 */
window.PSP = {
  uploadUrl: 'https://script.google.com/macros/s/AKfycbzx88H23whwBBk8NO8fxvpxlUoac8WcRBjQWkFg9V2N4Otkujin6i8obHWKGQ0hr6BI/exec',
  googleClientId: '683555860985-2pl1hv4q462upsiibr26g6a6j6q7r2db.apps.googleusercontent.com',
  leaderboard: true   // 電磁加速器排行榜；改成 false 就整塊不顯示、也不送成績
};
