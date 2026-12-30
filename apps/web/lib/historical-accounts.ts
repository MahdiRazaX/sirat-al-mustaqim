import {chronology} from "./history";

export type Citation = {url:string;label:string};
type Account = {
  question:string;
  sunni:string;
  sunniLinks:Citation[];
  shia:string;
  shiaLinks:Citation[];
  variants?:string;
  variantLinks?:Citation[];
  finding:string;
  test:string;
};

export const accounts: Record<string,Account> = {
  "saqifah": {
    "question": "Who consented, and when?",
    "sunni": "In Bukhārī 6830, Ibn ʿAbbās transmits a later speech in which ʿUmar recalls disagreement at Saqifah, the absence of ʿAlī and others, and his fear of a rival pledge. In 7219, Anas distinguishes the first pledge from the public one the next day.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:6830",
        "label": "Ṣaḥīḥ al-Bukhārī 6830 · ʿUmar’s speech"
      },
      {
        "url": "https://sunnah.com/bukhari:7219",
        "label": "Ṣaḥīḥ al-Bukhārī 7219 · Anas on the pulpit address"
      },
      {
        "url": "https://sunnah.com/bukhari:4240",
        "label": "Ṣaḥīḥ al-Bukhārī 4240–41 · later allegiance"
      }
    ],
    "shia": "Sermon 67 attributes to Imam ʿAlī (peace be upon him) a response to news of the meeting. He challenges the use of kinship with the Prophet as an argument for Quraysh when the Prophet’s closest family had been passed over. The collection preserves a reaction after the gathering.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-67-why-didnt-you-argue",
        "label": "Nahj al-balāghah · Sermon 67 · exchange about Quraysh"
      }
    ],
    "finding": "A first agreement, public support and the later pledge described in Bukhārī 4240–41 can coexist. The later pledge does not show that all interested parties helped make the first decision.",
    "test": "A contemporaneous account of who was invited, consulted or represented before the first pledge could change the assessment. Neither the later speech nor the attributed reply supplies a full attendance record."
  },
  "fadak": {
    "question": "Was the land a gift or part of the estate?",
    "sunni": "Bukhārī 4240–41 and Muslim 1759a trace a request about several properties through ʿĀʾishah. Abū Bakr invokes a charitable rule. Muslim 1757c reports the rule in a different proceeding concerning Banū al-Naḍīr. Ibn Kathīr records a gift tradition through ʿAṭiyyah from Abū Saʿīd, then questions linking the revelation of 17:26 to land acquired years later.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:4240",
        "label": "Ṣaḥīḥ al-Bukhārī 4240–41 · inheritance request"
      },
      {
        "url": "https://sunnah.com/muslim/32/61",
        "label": "Ṣaḥīḥ Muslim 1759a · Book 32, report 61"
      },
      {
        "url": "https://sunnah.com/muslim:1757c",
        "label": "Ṣaḥīḥ Muslim 1757c · Mālik ibn Aws"
      },
      {
        "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura17-aya26.html",
        "label": "Ibn Kathīr · 17:26 · al-Bazzār report and dating objection, Arabic"
      }
    ],
    "shia": "Al-Kāfī places Imam Mūsā’s account at the court of al-Mahdī. It describes a gift accepted by Fāṭimah (peace be upon her), her representatives on the land and a written decision later destroyed. Al-Majlisī marks the chain majhūl, of uncertain standing, at 6/267. Letter 45 speaks of family possession. Nūr al-Qurʾān reads the gift as an application of the relative’s right.",
    "shiaLinks": [
      {
        "url": "https://thaqalayn.com/hadith/1/4/130/5",
        "label": "Al-Kāfī · 1:4:130:5 · report and Mirʾāt 6/267"
      },
      {
        "url": "https://al-islam.org/node/20873",
        "label": "Nahj al-balāghah · Letter 45 · passage on Fadak"
      },
      {
        "url": "https://thaqalayn.com/quran/17/26",
        "label": "Nūr al-Qurʾān · 17:26 · the rights of relatives"
      }
    ],
    "variants": "Al-Balādhurī’s no. 113 names ʿAlī and Umm Ayman as witnesses. No. 114 pairs Umm Ayman with Rabāḥ and leaves a transmitter’s identity uncertain. Both describe rejection of the proof offered. Al-Kāfī instead reports a document issued in Fāṭimah’s favour. No. 116 attributes a different retrospective account to ʿUmar II in which the Prophet declined the request for a gift.",
    "variantLinks": [
      {
        "url": "https://ablibrary.net/book_content/b/2660/75?lang=ar",
        "label": "Futūḥ al-buldān · al-Munajjid ed. · 1:35, nos. 113–114 · Arabic"
      },
      {
        "url": "https://ablibrary.net/book_content/b/2660/76?lang=ar",
        "label": "Futūḥ al-buldān · al-Munajjid ed. · 1:36, no. 116 · Arabic"
      }
    ],
    "finding": "The lifetime claim appears in more than one tradition. The accounts disagree about witnesses and the outcome. A subsequent application of 17:26 is possible even if the occasion of revelation was earlier. Neither chronology nor a family’s use of the proceeds settles legal ownership.",
    "test": "Evidence distinguishing agents acting for Fāṭimah as owner from agents managing household income could decide the gift question. If title passed before death, the inheritance rule cannot dispose of this parcel."
  },
  "jamal": {
    "question": "What do the appeals to Kufa establish?",
    "sunni": "Abū Maryam reports hearing ʿAmmār address the people of Kufa after ʿĀʾishah, Ṭalḥah and al-Zubayr set out for Basra. Al-Ḥasan is with him. ʿAmmār affirms ʿĀʾishah’s standing as the Prophet’s wife while urging a political choice against her position.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:7100",
        "label": "Ṣaḥīḥ al-Bukhārī 7100 · Abū Maryam at the pulpit"
      }
    ],
    "shia": "Letter 1, attributed to ʿAlī on the march towards Basra, appeals to the people of Kufa. It describes the killing of ʿUthmān, defends the voluntary character of the pledge to ʿAlī and criticizes his opponents. The author seeks support for his own cause.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-1-addressed-people-kufa-proceeding-battle-jamal",
        "label": "Nahj al-balāghah · Letter 1 · appeal to Kufa"
      }
    ],
    "finding": "Both accounts place Kufa at the centre of mobilization. The first concerns a public appeal and the second a leader’s defence. Neither gives an eyewitness account of the first fighting near Basra.",
    "test": "A separately transmitted order, negotiation record or early account from the opposing camp could help determine who initiated hostilities. Agreement about mobilization cannot assign that responsibility."
  },
  "siffin": {
    "question": "Why could a participant hesitate to fight?",
    "sunni": "Abū Wāʾil reports being at Ṣiffīn and hearing Sahl ibn Ḥunayf respond to criticism of his reluctance. Sahl recalls Abū Jandal and a time when his own judgement conflicted with the Prophet’s course. He asks his listeners to question their certainty.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:3181",
        "label": "Ṣaḥīḥ al-Bukhārī 3181 · al-Aʿmash questions Abū Wāʾil"
      }
    ],
    "shia": "Letter 58 attributes to ʿAlī an account of shared faith with the Syrian side, disagreement over responsibility for ʿUthmān’s blood and attempts at settlement. The writer denies responsibility and presents his own side’s offer to ease the conflict.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/node/20886",
        "label": "Nahj al-balāghah · Letter 58 · encounter with the Syrians"
      }
    ],
    "finding": "Sahl’s caution and the letter’s account of a dispute among fellow believers illuminate different aspects of the confrontation. Sahl supplies no independent confirmation of the negotiations as described by ʿAlī.",
    "test": "Dated correspondence from both camps could test the order and content of the offers. A participant’s moral hesitation alone cannot establish who rejected which terms."
  },
  "karbala": {
    "question": "What can the reports establish about the aftermath?",
    "sunni": "Bukhārī 3748 transmits through Muḥammad an account from Anas about the head of Imam al-Ḥusayn (peace be upon him) being brought before Ibn Ziyād. Anas describes the use of a stick and recalls al-Ḥusayn’s resemblance to the Prophet.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:3748",
        "label": "Ṣaḥīḥ al-Bukhārī 3748 · Anas on the scene before Ibn Ziyād"
      }
    ],
    "shia": "Al-Mufīd first describes al-Ḥusayn telling Ibn Muṭīʿ of invitations from Iraq. After the killing, his account turns to burial and the court in Kufa. There Zayd ibn Arqam protests when Ibn Ziyād touches the teeth with a rod, recalling the Prophet’s affection for al-Ḥusayn.",
    "shiaLinks": [
      {
        "url": "https://ablibrary.net/book_content/b/4068/72?lang=ar",
        "label": "Al-Irshād · Dār al-Mufīd · 2:72 · the journey, Arabic"
      },
      {
        "url": "https://ablibrary.net/book_content/b/4068/114?lang=ar",
        "label": "Al-Irshād · 2:114 · burial and Ibn Ziyād’s court, Arabic"
      },
      {
        "url": "https://ablibrary.net/book_content/b/4068/115?lang=ar",
        "label": "Al-Irshād · 2:115 · Zayd’s departure and the captives, Arabic"
      }
    ],
    "finding": "The reports converge on a scene before Ibn Ziyād. They name different speakers and give them different responses. Combining the speeches would conceal that difference. Neither account of the court tells us who gave the order on the battlefield.",
    "test": "Earlier transmission paths could clarify whether these are two recollections of one encounter or related versions. Responsibility for the killing also requires evidence about the chain of command before the court scene."
  }
};

const dated:Record<string,Citation[]> = {
  "event-0": [
    {url:"https://islamansiklopedisi.org.tr/hicret",label:"TDV · Hicret · September 622, departure and journey to Medina (Turkish)"}
  ],
  "event-1": [
    {url:"https://islamansiklopedisi.org.tr/gadir-i-hum",label:"TDV · Gadîr-i Hum · return from the Farewell Pilgrimage, 10 AH (Turkish)"}
  ],
  "event-3": [
    {url:"https://islamansiklopedisi.org.tr/omer",label:"TDV · Ömer · the pledge after Abū Bakr’s death, 13 AH (Turkish)"}
  ],
  "event-7": [
    {url:"https://islamansiklopedisi.org.tr/nehrevan-savasi",label:"TDV · Nehrevan Savaşı · 38/658 (Turkish)"}
  ],
  "event-8": [
    {url:"https://islamansiklopedisi.org.tr/hasan",label:"TDV · Hasan · the succession, agreement and public confirmation, 40–41 AH (Turkish)"}
  ],
  "event-2": [
    {
      "url": "https://www.iranicaonline.org/articles/ali-b-abi-taleb/ali-b-abi-taleb-i-life/",
      "label": "Iranica · ʿAlī i · the first succession"
    },
    {
      "url": "https://sunnah.com/bukhari:7219",
      "label": "Bukhārī 7219 · public pledge"
    }
  ],
  "event-fadak": [
    {
      "url": "https://www.iranicaonline.org/articles/fatema-i-in-history-and-shi%CA%BFite-hagiography/",
      "label": "Iranica · Fāṭema i · property claims"
    },
    {
      "url": "https://sunnah.com/bukhari:4240",
      "label": "Bukhārī 4240–41 · estate"
    }
  ],
  "event-4": [
    {
      "url": "https://www.iranicaonline.org/articles/abu-loloa-a-persian-slave-of-mogira-b/",
      "label": "Iranica · Abū Loʾloʾa · I, pp. 333–334"
    },
    {
      "url": "https://www.iranicaonline.org/articles/hormozan/",
      "label": "Iranica · Hormozān · XII, pp. 460–461"
    },
    {
      "url": "https://sunnah.com/bukhari:3700",
      "label": "Bukhārī 3700 · attack and council"
    }
  ],
  "event-5": [
    {
      "url": "https://www.iranicaonline.org/articles/ali-b-abi-taleb/ali-b-abi-taleb-i-life/",
      "label": "Iranica · ʿAlī i · election as caliph"
    }
  ],
  "event-jamal": [
    {
      "url": "https://islamansiklopedisi.org.tr/cemel-vakasi",
      "label": "TDV · Cemel Vakʿası §1 · 36/656, Turkish"
    },
    {
      "url": "https://www.iranicaonline.org/articles/ali-b-abi-taleb/ali-b-abi-taleb-i-life/",
      "label": "Iranica · ʿAlī i · The Battle of the Camel"
    }
  ],
  "event-6": [
    {
      "url": "https://www.iranicaonline.org/articles/ali-b-abi-taleb/ali-b-abi-taleb-i-life/",
      "label": "Iranica · ʿAlī i · armies meet toward the end of 36 AH"
    },
    {url:"https://islamansiklopedisi.org.tr/siffin-savasi",label:"TDV · Sıffîn Savaşı · arrival in 36 AH and fighting in Ṣafar 37 AH (Turkish)"}
  ],
  "event-9": [
    {
      "url": "https://www.iranicaonline.org/articles/hosayn-b-ali-i/",
      "label": "Iranica · Ḥosayn i · Karbala, 10 Muḥarram 61"
    }
  ]
};

const biographies:Record<string,Citation[]> = {
  muhammad:[...dated["event-0"],...dated["event-1"]],
  "abu-bakr":[...dated["event-0"],...dated["event-2"],...dated["event-3"]],
  hasan:dated["event-8"],
  muawiyah:[...dated["event-6"],...dated["event-8"],...dated["event-9"]],
  ali:dated["event-5"].map(source=>({...source,label:"Iranica · ʿAlī i · life and caliphate"})),
  fatima:[dated["event-fadak"][0]],
  aisha:[{url:"https://islamansiklopedisi.org.tr/aise",label:"TDV · Âişe · life and transmission, Turkish"},dated["event-jamal"][0]],
  umar:dated["event-4"],
  uthman:[...dated["event-4"],...dated["event-5"]],
  husayn:dated["event-9"]
};

function general(years:string){
  return [{url:chronology,label:"Iranica · Chronology, part 1 · "+years}];
}
export const eventCitations=(id:string,year:string)=>dated[id] ?? general(year);
export const biographyCitations=(id:string,years:string)=>biographies[id] ?? general(years);
