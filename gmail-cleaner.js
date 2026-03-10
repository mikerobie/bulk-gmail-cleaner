function deleteEmailsFromMultipleSenders() {
  const senders = [
    "email@website.com",
    "secondemail@secondsite.com"
    
  ];

  senders.forEach(sender => {
    let deleted = 0;
    while (true) {
      const threads = GmailApp.search(`from:${sender}`, 0, 100);
      if (threads.length === 0) break;
      threads.forEach(t => { t.moveToTrash(); deleted++; });
      Utilities.sleep(500);
    }
    Logger.log(`${sender}: ${deleted} thread(s) trashed`);
  });
}