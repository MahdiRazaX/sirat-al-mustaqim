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
  "migration": {
    "question": "What does the cave episode establish about companionship?",
    "sunni": "In Bukhārī 3653, Abū Bakr’s recollection comes through Anas, Thābit al-Bunānī, Hammām and Muḥammad ibn Sinān. The exchange affirms God’s protection and Abū Bakr’s presence. The report does not appoint a successor or identify the exact date of arrival in Medina.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:3653",
        "label": "Ṣaḥīḥ al-Bukhārī 3653 · Book 62, report 5"
      }
    ],
    "shia": "Al-Mufīd’s Amālī transmits through Ḥubshī ibn Junādah, Abū Isḥāq and Isrāʾīl a later recollection in which Abū Bakr refers to a statement heard during the migration about the equivalence of the Prophet’s and ʿAlī’s justice. It recognizes Abū Bakr’s participation in the journey but concerns the fulfillment of a promise and a distinct attribution of virtue. The digital locator 13/35/3/1 displays internal report number 3. No named individual grade is displayed.",
    "shiaLinks": [
      {
        "url": "https://thaqalayn.com/hadith/13/35/3/1",
        "label": "Al-Mufīd · Al-Amālī, assembly 35, internal report 3 · Arabic and English"
      }
    ],
    "finding": "Quran 9:40 recounts the cave and speaks of a companion without naming him. These sources identify Abū Bakr in the migration in different narratives; they do not independently transmit the same utterance. The virtue associated with the migration is not itself a constitutional provision.",
    "test": "Compare independent early routes, the timing of the cave and arrival in the chronological sources, and the transmission of the attributed comparison of justice. The report of the cave cannot authenticate that second saying."
  },
  "ghadir": {
    "question": "Declaration, memory and interpretation: are they the same evidence?",
    "sunni": "Tirmidhī 3713 transmits through Shuʿbah, Salamah ibn Kuhayl and Abū al-Ṭufayl, with uncertainty whether the Companion is Abū Sarīḥah or Zayd ibn Arqam. The compiler calls it ḥasan gharīb; Darussalam displays ṣaḥīḥ. Its concise wording accords ʿAlī the relationship denoted by mawlā and the note names another Shuʿbah route through Maymūn from Zayd. This report itself does not state the place, day or a succession formula.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/tirmidhi:3713",
        "label": "Jāmiʿ al-Tirmidhī 3713 · Book 49, report 109 · Arabic grade and routes"
      }
    ],
    "shia": "Ibn Bābawayh’s Amālī, assembly 26 report 2, attributes to ʿAlī ibn al-Ḥusayn through Abū Isḥāq and Sharīk an explanation of mawlā as an announcement of the next Imam. The assembly heading is dated to 18 Dhū al-Ḥijjah 367 AH, not the original event in 10 AH. The displayed route has no individual grade. This is an attributed later interpretation, not another eyewitness account of the original declaration.",
    "shiaLinks": [
      {
        "url": "https://thaqalayn.com/hadith/29/1/26/2",
        "label": "Ibn Bābawayh · Al-Amālī 29/1/26/2 · Arabic and English"
      }
    ],
    "finding": "The shared phrase is stronger evidence of a declaration about ʿAlī than it is of one uncontested definition of mawlā. The Twelver report explicitly supplies the succession interpretation. Quran 5:67 commands proclamation but does not name ʿAlī or the place; the connection to Ghadīr rests on transmitted exegesis.",
    "test": "Collate routes that independently preserve the occasion, preceding question about authority and exact wording; assess the attributed explanation of the fourth Imam separately. A later assembly’s date cannot settle the original event’s date."
  },
  "succession-634": {
    "question": "Was nomination in 634 the same process as the first pledge?",
    "sunni": "Muslim 1823a transmits an exchange remembered by Ibn ʿUmar through ʿUrwah and Hishām. His father contrasts Abū Bakr’s nomination with his own understanding of the Prophet’s conduct. The report recalls the precedent in retrospect rather than supplying the document of Abū Bakr’s nomination.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/muslim:1823a",
        "label": "Ṣaḥīḥ Muslim 1823a · Book 33, report 13"
      }
    ],
    "shia": "Nahj al-Balāghah sermon 3 attributes to ʿAlī a criticism of the first caliph transferring authority to Ibn al-Khaṭṭāb after himself. The Arabic text explicitly refers to transfer of the office and distinguishes that from ʿAlī’s own view of his claim. The Al-Islam edition’s later notes argue a more extensive case; the sermon’s wording and the editors’ historical commentary should not be conflated. Its individual chain has not been established here.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-3-allah-son-abu-quhafah",
        "label": "Nahj al-Balāghah · Sermon 3, section on endurance · Arabic and English"
      }
    ],
    "finding": "Both selected accounts recognize a nomination. They differ over its legitimacy and the underlying entitlement to leadership. Neither supplies minutes of the consultation preceding it. Quran 42:38 describes mutual consultation as a quality of believers; this is a thematic comparison, not the verse’s own description of the events of 634.",
    "test": "A securely dated nomination document and independently transmitted accounts of who was consulted could clarify the process. Agreement on the method does not decide whether the Prophet had previously designated anyone."
  },
  "council-644": {
    "question": "How did the restricted council and the succeeding pledge relate?",
    "sunni": "Bukhārī 3700, the extended recollection of ʿAmr ibn Maymūn, describes six named candidates, Ibn ʿUmar as a non-candidate witness and ʿAbd al-Raḥmān ibn ʿAwf relinquishing his own candidacy to arbitrate between ʿAlī and ʿUthmān. It records the selection of ʿUthmān and the subsequent pledge. That is a specific procedure rather than a ballot of the entire community.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:3700",
        "label": "Ṣaḥīḥ al-Bukhārī 3700 · council and pledge section, Book 62, report 50"
      }
    ],
    "shia": "The council paragraph of Nahj al-Balāghah sermon 3 attributes to ʿAlī an objection to treating his claim as equivalent to the other contenders and to the influence of relationships within the group. These are claims of the attributed speaker; the editorial footnotes develop a much more detailed reconstruction. No individual chain grade established for the sermon.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-3-allah-son-abu-quhafah",
        "label": "Nahj al-Balāghah · Sermon 3, council paragraph"
      }
    ],
    "finding": "The Sunni report and the Twelver-preserved critique converge on a limited selection group but not on its fairness. The attribution of criticism is not proof of individual motives. Quran 4:58 demands just judgment and fulfillment of trusts; the text does not name the council or authorize a particular appointment method.",
    "test": "Locate separate early reports of the conditions offered to each candidate, distinguish them from later explanatory comments and check the transmission of the sermon. The existing dated chronology corrects confusion between the attacker of ʿUmar and Hormozān; the council is a separate question."
  },
  "accession-656": {
    "question": "Did every participant offer allegiance voluntarily?",
    "sunni": "The Najaf Desert Library’s Arabic al-Ṭabarī, vol. 3 p. 484, preserves a later account of the dispute about the pledge of Ṭalḥah and al-Zubayr. An inquiry in Medina is attributed a statement from Usāmah ibn Zayd that the two had been unwilling; the passage also records ʿAlī denying coercion. The chronicle preserves conflicting claims rather than establishing a single authoritative verdict; no individual grade is displayed.",
    "sunniLinks": [
      {
        "url": "https://najafdesertlibrary.com/book/تاريخ-الطبري/v/3/p/484",
        "label": "Al-Ṭabarī · Tārīkh, Arabic digital pagination 3:484 · dispute over allegiance"
      }
    ],
    "shia": "Nahj al-Balāghah letter 54, attributed to ʿAlī and addressed to Ṭalḥah and al-Zubayr, claims that the public approached him and that the pledge was not bought or imposed by an oppressive power. It explicitly argues against the recipients’ allegation of coercion. Sermon 3’s accession paragraph also depicts the crowd pressing for allegiance and directly cites 28:83. The two attributed texts are not automatically independent witnesses; their individual chains require collation.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-54-talhah-and-az-zubayr",
        "label": "Nahj al-Balāghah · Letter 54 · Arabic and English"
      },
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-3-allah-son-abu-quhafah",
        "label": "Nahj al-Balāghah · Sermon 3 · accession paragraph"
      }
    ],
    "finding": "The pledge and the later dispute over consent are compatible historical facts. The sources preserve contrary claims about willingness, and a participant’s defence cannot alone settle the disagreement. 28:83 is a reported scriptural citation in the attributed sermon: the Quran itself concerns the hereafter and rejection of arrogance and corruption, not the names or dates of those offering allegiance.",
    "test": "An independently transmitted record of the initial pledge and competing testimony from identifiable witnesses could test the claim of coercion. Establish textual provenance of both attributed ʿAlī texts before counting separate support."
  },
  "nahrawan": {
    "question": "What distinguishes a Quranic principle from a dispute over its application?",
    "sunni": "Ṣaḥīḥ Muslim 1066a attributes to ʿAlī via Suwayd ibn Ghafalah, Khaythamah and al-Aʿmash a distinction between his own statements and what he reports from the Prophet about an outwardly religious group. Report 1066b converges at al-Aʿmash and does not add a separate eyewitness. In 1066g, ʿUbayd Allāh ibn Abī Rāfiʿ transmits the Ḥarūriyya’s slogan and ʿAlī’s response from a different witness.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/muslim:1066a",
        "label": "Ṣaḥīḥ Muslim 1066a · Book 12, report 199"
      },
      {
        "url": "https://sunnah.com/muslim:1066b",
        "label": "Ṣaḥīḥ Muslim 1066b · overlapping transmission"
      },
      {
        "url": "https://sunnah.com/muslim:1066g",
        "label": "Ṣaḥīḥ Muslim 1066g · the slogan and response"
      }
    ],
    "shia": "Nahj al-Balāghah sermon 40 attributes to ʿAlī an acknowledgement of God’s judgment while rejecting the inference that human governance is unnecessary. The Al-Islam edition preserves a second version separately; sermon 125 addresses arbitration and explicitly cites 4:59. The collections preserve attributed responses and no independently established individual grade for these sermon routes.",
    "shiaLinks": [
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-40-true-statement-which-false-meaning",
        "label": "Nahj al-Balāghah · Sermon 40 · both versions"
      },
      {
        "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-125-we-did-not-name-people-arbitrators",
        "label": "Nahj al-Balāghah · Sermon 125 · arbitration"
      }
    ],
    "finding": "The agreement on the slogan and its disputed application is not a complete reconstruction of the conflict. Quran 4:59 is a reported citation in sermon 125; it addresses obedience and referral of disputes, not the date of Nahrawān. The competing 37/38 AH dates remain distinct; the selected reports do not date the event. These historical texts are not instructions for violence today.",
    "test": "Compare the earliest independently transmitted versions of the attributed replies and the chronicles’ year variants. A textual similarity does not prove a second witness, nor does a history of the disagreement identify contemporary people as the same group."
  },
  "settlement-661": {
    "question": "What did the agreement establish, and what terms remain uncertain?",
    "sunni": "Bukhārī 2704 preserves al-Ḥasan al-Baṣrī’s account of negotiation and his separately attributed prophetic commendation through Abū Bakrah. The English rendering of that name reads Abu Bakr, but the Arabic has Abū Bakrah. The account describes guarantees offered for the agreement without recording a comprehensive list of terms.",
    "sunniLinks": [
      {
        "url": "https://sunnah.com/bukhari:2704",
        "label": "Ṣaḥīḥ al-Bukhārī 2704 · Book 53, report 14 · Arabic name and settlement"
      }
    ],
    "shia": "Al-Mufīd’s al-Irshād 2:13–15 describes weakened support, an attributed agreement and conditions including protection of ʿAlī’s supporters and ending abuse of him. It then distinguishes public addresses and the contested fulfillment of the promises. The linked Arabic edition is the Āl al-Bayt Institute second edition, 1414/1993, via OpenITI and Babel Madina; the passage is a chronicle, not a separately graded chain for every clause.",
    "shiaLinks": [
      {
        "url": "https://babelmadina.com/livre/irshad/124",
        "label": "Al-Mufīd · Al-Irshād 2:13–15 · settlement and promises, Arabic"
      }
    ],
    "variants": "Al-Ṭabarī’s Dār al-Maʿārif edition 5:324 attributes to Abū Maʿshar a pledge in Jumādā I 41 AH through an unnamed intermediary; the following account through ʿUmar and ʿAlī places the transfer five days before the end of Rabīʿ I 41. TDV’s historical entry distinguishes the agreement and public confirmation. Different dates may refer to different stages; neither is a surviving signed treaty.",
    "variantLinks": [
      {
        "url": "https://najafdesertlibrary.com/book/تاريخ-الطبري-تاريخ-الأمم-والملوك-دار-المعارف/v/5/p/324",
        "label": "Al-Ṭabarī · Dār al-Maʿārif 5:324 · attributed date"
      },
      {
        "url": "https://islamansiklopedisi.org.tr/hasan",
        "label": "TDV · Hasan · historical chronology"
      }
    ],
    "finding": "The selected Sunni and Twelver narratives converge on reconciliation but are unequal in detail about conditions. Transfer of political administration is not a statement that Imam al-Ḥasan relinquished his religious rank. Quran 49:9 is linked as an ethical standard of just reconciliation, not a literal prophecy naming the participants.",
    "test": "Find independently transmitted versions of the actual terms and dated witnesses to the later confirmation. Distinguish the compiler’s report from the prophetic commendation, and compare the Arabic personal name before making a claim about the narrator."
  },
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
