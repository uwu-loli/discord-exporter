const data = [];
const channels = [
  "1228617190425624596",
  "1245303051590569985",
  "1213514317249519686",
  "1253486147309535294",
  "1295395979565994074",
  "1295765282874195968",
  "1293951697617682554",
  "1280189452945199186",
  "1276876970516418643",
  "1326630751395123293",
  "1298359458111684618",

  "1277616405235368047",
  "1298957259220451380",
  "1299353657703403640",
  "1299397598066507858",
  "1300182598173196399",
  "1304501416215314462",
  "1317081883305181236",
  "1317730508964233227",
  "1317826629489393674",
  "1322602805420228689",
  "1324555864971149364",
  "1335253643825385503",
  "1341413262947782737",
  "1355839512999104612",
  "1358095681906282609",
  "1360589798057709809",
  "1364613486361055303",
  "1370107782057033779",
  "1370731580418691083",
  "1371007645514989648",
  "1372201195342401608",
  "1377783365872255028",
  "1379050470206869555",
  "1380620481488621598",
  "1382324443145044082",
  "1383509898117251092",
  "1385723225547477163",
]

for (const channel of channels) {
  console.log(channel);
  const res = await fetch(`https://discord.com/api/v9/channels/${channel}/messages?limit=100`, {
    headers: {
      Authorization: Deno.env.get("TOKEN")
    }
  });
  const json = await res.json();
  data.push({channel, messages: json.filter(m => !m.author.bot).reverse().map(m => ({
      content: m.content,
      timestamp: m.timestamp,
      id: m.id,
      channel_id: m.channel_id,
      author: {
        id: m.author.id,
        username: m.author.username,
      },
      embeds: m.embeds,
      attachments: m.attachments,
      message_reference: m.message_reference?.message_id,
    }))
  });
}

Deno.writeTextFileSync("data.json", JSON.stringify(data));