/* Byte, SilverByte assistant (automatic). Plain JS, no cookies, no storage. Styles injected here (no cache mismatch). Unanswered questions are reported anonymously via Web3Forms.
   Answers come from fixed texts below. A message is only sent when the visitor fills in the
   hand-off form and presses send; it goes to the same Web3Forms endpoint as the contact form. */
(function(){
  var d=document,w=window;
  if(!d.body||d.getElementById("sbchat"))return;
  var L=(d.documentElement.lang||"en").slice(0,2);if(!/^(nl|en|fr)$/.test(L))L="en";
  var ENDPOINT="https://api.web3forms.com/submit",KEY="68afc92f-fc43-493a-a9e3-cb375d5aee57",MAIL="info@silverbyte.be";

  var P={ /* page names inside the language folder */
    nl:{web:"website-laten-maken.html",apps:"apps-op-maat.html",home:"index.html",contact:"index.html#contact",services:"diensten.html",home_help:"computerhulp-particulieren.html",privacy:"privacy.html",order:"index.html#order",faq:"index.html#faq"},
    en:{web:"websites.html",apps:"custom-apps.html",home:"index.html",contact:"index.html#contact",services:"services.html",home_help:"computer-help-at-home.html",privacy:"privacy.html",order:"index.html#order",faq:"index.html#faq"},
    fr:{web:"creation-site-internet.html",apps:"applications-sur-mesure.html",home:"index.html",contact:"index.html#contact",services:"services.html",home_help:"depannage-informatique-particuliers.html",privacy:"privacy.html",order:"index.html#order",faq:"index.html#faq"}
  };
  if(/\/tools\//.test(location.pathname))for(var pk in P[L])P[L][pk]="../"+P[L][pk]; /* tools pages sit one folder deeper */

  var T={
    nl:{name:"Byte",badge:"Automatische assistent van SilverByte",open:"Stel een vraag",close:"Sluiten",
      hello:"Hallo, ik ben Byte, de automatische assistent van SilverByte. Waarmee kan ik helpen?",anon:"Vragen zonder antwoord gaan anoniem naar SilverByte, zodat we beter kunnen helpen.",
      ph:"Typ uw vraag...",send:"Verstuur",
      guard:"Deel hier geen wachtwoorden, rekeningnummers of rijksregisternummer. Dit bericht is niet getoond.",
      chips:[["Trage computer","slow"],["Microsoft 365","m365"],["Website","web"],["App op maat","app"],["Videomontage","video"],["Gratis offerte","quote"],["Met iemand praten","human"]],
      more:"Nog iets anders?",
      fallback:"Daar heb ik geen duidelijk antwoord op. Wilt u dat iemand van SilverByte u persoonlijk antwoordt? Dan stuur ik uw vraag door.",
      hf_intro:"Laat uw gegevens achter, dan antwoorden wij meestal binnen één werkdag.",
      hf_name:"Naam",hf_mail:"E-mailadres",hf_msg:"Uw vraag",hf_send:"Verstuur naar SilverByte",hf_cancel:"Annuleren",
      hf_note:"We gebruiken dit alleen om u te antwoorden. Het bericht gaat via Web3Forms, zonder cookies of trackers. Lees ons",hf_pl:"privacybeleid",
      ok:"Bedankt, uw bericht is verstuurd. U hoort snel van ons.",
      fail:"Verzending niet bevestigd. Uw bericht staat nog hierboven. Probeer opnieuw of mail ons op "+MAIL+".",
      sending:"Bezig met versturen...",
      more_link:"Meer info"},
    en:{name:"Byte",badge:"SilverByte's automatic assistant",open:"Ask a question",close:"Close",
      hello:"Hi, I'm Byte, SilverByte's automatic assistant. How can I help?",anon:"Questions I cannot answer go to SilverByte anonymously, so we can improve.",
      ph:"Type your question...",send:"Send",
      guard:"Please do not share passwords, bank numbers or ID numbers here. That message was not shown.",
      chips:[["Slow computer","slow"],["Microsoft 365","m365"],["Website","web"],["Custom app","app"],["Video editing","video"],["Free quote","quote"],["Talk to a person","human"]],
      more:"Anything else?",
      fallback:"I do not have a clear answer to that. Would you like a personal reply from SilverByte? I can pass your question on.",
      hf_intro:"Leave your details and we usually reply within one working day.",
      hf_name:"Name",hf_mail:"Email address",hf_msg:"Your question",hf_send:"Send to SilverByte",hf_cancel:"Cancel",
      hf_note:"We only use this to reply to you. The message goes through Web3Forms, with no cookies or trackers. Read our",hf_pl:"privacy policy",
      ok:"Thank you, your message was sent. You will hear from us soon.",
      fail:"Delivery unconfirmed. Your message is still above. Try again or email us at "+MAIL+".",
      sending:"Sending...",
      more_link:"More info"},
    fr:{name:"Byte",badge:"Assistant automatique de SilverByte",open:"Poser une question",close:"Fermer",
      hello:"Bonjour, je suis Byte, l'assistant automatique de SilverByte. Comment puis-je aider ?",anon:"Les questions sans réponse sont transmises anonymement à SilverByte pour nous améliorer.",
      ph:"Écrivez votre question...",send:"Envoyer",
      guard:"Ne partagez pas ici de mots de passe, numéros de compte ou numéros d'identité. Ce message n'a pas été affiché.",
      chips:[["Ordinateur lent","slow"],["Microsoft 365","m365"],["Site web","web"],["Application","app"],["Montage vidéo","video"],["Devis gratuit","quote"],["Parler à quelqu'un","human"]],
      more:"Autre chose ?",
      fallback:"Je n'ai pas de réponse claire à cela. Souhaitez-vous une réponse personnelle de SilverByte ? Je peux transmettre votre question.",
      hf_intro:"Laissez vos coordonnées, nous répondons en général en un jour ouvrable.",
      hf_name:"Nom",hf_mail:"Adresse e-mail",hf_msg:"Votre question",hf_send:"Envoyer à SilverByte",hf_cancel:"Annuler",
      hf_note:"Nous l'utilisons uniquement pour vous répondre. Le message passe par Web3Forms, sans cookies ni traceurs. Lisez notre",hf_pl:"politique de confidentialité",
      ok:"Merci, votre message est envoyé. Nous vous répondrons vite.",
      fail:"Envoi non confirmé. Votre message est toujours ci-dessus. Réessayez ou écrivez-nous à "+MAIL+".",
      sending:"Envoi...",
      more_link:"En savoir plus"}
  }[L];

  /* intents: k = keywords (accent-free, lower case), a = answer, l = link key */
  var I={
  nl:[
   {id:"human",k:["iemand praten","medewerker","mens","persoon","bellen","contact","bereik","opnemen","spreken met","echte"],a:"Natuurlijk. Laat uw gegevens achter, dan antwoordt een van ons meestal binnen één werkdag.",human:1},
   {id:"slow",k:["traag","trage","vertraagt","langzaam","hangt","blijft hangen","vastlopen","loopt vast","start niet","opstarten","pc","laptop","computer kapot","herstellen"],a:"Een trage of kapotte pc kijken we eerst na, zonder iets te wijzigen. Daarna krijgt u een duidelijke prijs vooraf. Op afstand of aan huis.",l:"home_help"},
   {id:"m365",k:["microsoft 365","office 365","m365","outlook","teams","sharepoint","intune","exchange","entra","mfa","mailbox","e-mail van het bedrijf","azure"],a:"We beheren en beveiligen Microsoft 365: gebruikers, mail, Teams, SharePoint, MFA en Intune. We starten met een controle zonder wijzigingen en een verslag.",l:"services"},
   {id:"web",k:["website","webshop","webpagina","site laten maken","homepage","domeinnaam","hosting"],a:"We bouwen snelle, mooie websites zonder trackers, in meerdere talen. Op onze websitepagina opent u zes demo's en probeert u zelf kleur en stijl. U krijgt altijd een vaste prijs vooraf.",l:"web"},
   {id:"app",k:["app","apps","applicatie","app laten maken","android","iphone","ios","ipad","windows app","webapp","mobiele","play store","app store","spel laten maken","werkbon","voorraad","klantenportaal"],a:"We maken apps op maat voor Android, iPhone, Windows en web: voorraad, werkbonnen, reservaties, een klantenportaal of een klein spel. De code en de winkelaccounts zijn van u. Bekijk schermen van onze eigen apps.",l:"apps"},
   {id:"video",k:["video","montage","filmpje","youtube","reels","tiktok","ondertitel","voice-over","voice over","clip","shorts"],a:"We maken en monteren korte en lange video's voor YouTube, sociale media en uw website: script, montage, ondertitels, voice-over en muziek.",l:"services"},
   {id:"ai",k:["chatbot","ai","kunstmatige","automatiseren","automatisering","power automate","taak automatiseren","assistent"],a:"We bouwen chatbots die antwoorden op basis van uw eigen FAQ en pagina's, en automatiseren terugkerende taken met onder meer Power Automate.",l:"services"},
   {id:"net",k:["wifi","wi-fi","netwerk","internet","router","switch","firewall","vpn","printer","telefonie","voip"],a:"Netwerk, wifi, firewall, VPN, printers en telefonie: we installeren en herstellen ze, ter plaatse of op afstand.",l:"services"},
   {id:"sec",k:["virus","malware","hack","phishing","oplichting","beveilig","veiligheid","ransomware","wachtwoord","back-up","backup"],a:"We controleren uw beveiliging, ruimen virussen en malware op en regelen back-ups. Eerst kijken we, dan zeggen we wat nodig is. Wachtwoorden vragen we nooit.",l:"services"},
   {id:"home",k:["particulier","thuis","aan huis","privé","prive","mijn pc","senior","oma","opa"],a:"Ja, ook voor particulieren: computerhulp aan huis of op afstand, in gewone taal, met een vaste prijs vooraf.",l:"home_help"},
   {id:"quote",k:["offerte","prijs","kost","tarief","hoeveel kost","hoeveel is","gratis","vrijblijvend","budget","betalen"],a:"Een eerste gesprek en een offerte zijn gratis en vrijblijvend. U krijgt altijd eerst een duidelijke prijs, voor we beginnen.",l:"contact",human:1},
   {id:"area",k:["waar","regio","ter plaatse","op afstand","afstand","gebied","provincie","belgie","brussel","antwerpen","gent","brugge","kortrijk","roeselare","oostende","knokke","kom je","komen jullie","verplaatsen","buitenland"],a:"We werken ter plaatse in heel België wanneer het werk dat vraagt, en op afstand overal, ook in het buitenland.",l:"contact"},
   {id:"lang",k:["taal","talen","nederlands","engels","frans","english","francais"],a:"U kunt ons schrijven in het Nederlands, Engels of Frans. Dit gesprek en de website zijn beschikbaar in die drie talen.",l:"home"},
   {id:"how",k:["hoe werken","aanpak","werkwijze","hoe gaat","proces","starten","beginnen","stappen","hoe snel","reactie","antwoord","wanneer"],a:"Vier stappen: kennismaking (gratis), controle en voorstel met prijs, uitvoering, en een kort verslag in gewone taal. Elk bericht krijgt meestal binnen één werkdag antwoord.",l:"home"},
   {id:"priv",k:["privacy","gegevens","cookies","gdpr","avg","tracker"],a:"We gebruiken geen cookies of trackers. Uw gegevens gebruiken we alleen om u te antwoorden. Deze chat bewaart niets.",l:"privacy"},
   {id:"buy",k:["bestellen","kopen","fiverr","gumroad","pakket","pakketten","digitale","digitaal","product","producten","checklist","poster","posters"],a:"Enkele vaste pakketten en digitale producten bestelt u rechtstreeks online via Fiverr of Gumroad.",l:"order"},
   {id:"who",k:["wie zijn","over jullie","over ons","bedrijf","silverbyte","ervaring","wat doen"],a:"SilverByte levert IT en AI: IT-support, Microsoft 365, netwerk en beveiliging, chatbots en automatisering, websites en video, voor bedrijven en particulieren.",l:"services"},
   {id:"hi",k:["hallo","hoi","goedendag","goeiedag","dag","hey","goedemorgen","goedemiddag"],a:"Hallo! Waarmee kan ik helpen?"},
   {id:"thx",k:["bedankt","merci","dank","thanks"],a:"Graag gedaan!"}
  ],
  en:[
   {id:"human",k:["talk to a person","speak to","human","person","someone","real person","call","phone","contact","reach","agent","team member"],a:"Of course. Leave your details and one of us usually replies within one working day.",human:1},
   {id:"slow",k:["slow","sluggish","freezes","freezing","hangs","crash","won't start","wont start","not starting","boot","pc","laptop","broken computer","computer problem","repair","fix my"],a:"For a slow or broken PC we check first without changing anything, then you get a clear price up front. Remote or at your home.",l:"home_help"},
   {id:"m365",k:["microsoft 365","office 365","m365","outlook","teams","sharepoint","intune","exchange","entra","mfa","mailbox","azure","business email"],a:"We manage and secure Microsoft 365: users, email, Teams, SharePoint, MFA and Intune. We start with a check that changes nothing, and a report.",l:"services"},
   {id:"web",k:["website","web shop","webshop","web page","homepage","domain","hosting","build a site","new site"],a:"We build fast, good-looking websites without trackers, in several languages. On our websites page you can open six demos and try colours and styles yourself. You always get a fixed price first.",l:"web"},
   {id:"app",k:["app","apps","application","custom app","android","iphone","ios","ipad","windows app","web app","mobile app","play store","app store","make a game","job sheet","customer portal","software for"],a:"We make custom apps for Android, iPhone, Windows and web: stock, job sheets, bookings, a customer portal or a small game. The code and the store accounts are yours. Have a look at screens from our own apps.",l:"apps"},
   {id:"video",k:["video","editing","edit","youtube","reels","tiktok","subtitles","captions","voice-over","voiceover","clip","shorts"],a:"We make and edit short and long videos for YouTube, social media and your website: script, editing, subtitles, voice-over and music.",l:"services"},
   {id:"ai",k:["chatbot","ai","artificial","automate","automation","power automate","automating","assistant"],a:"We build chatbots that answer from your own FAQ and pages, and automate repeating tasks with tools such as Power Automate.",l:"services"},
   {id:"net",k:["wifi","wi-fi","network","internet","router","switch","firewall","vpn","printer","telephony","voip"],a:"Network, Wi-Fi, firewall, VPN, printers and telephony: we install and fix them, on site or remote.",l:"services"},
   {id:"sec",k:["virus","malware","hack","phishing","scam","security","secure","ransomware","password","backup","back-up"],a:"We check your security, clean up viruses and malware, and set up backups. We look first, then tell you what is needed. We never ask for your passwords.",l:"services"},
   {id:"home",k:["private","at home","home visit","my own pc","personal","senior","grandma","grandpa","individual"],a:"Yes, also for private people: computer help at home or remote, in plain language, with a fixed price up front.",l:"home_help"},
   {id:"quote",k:["quote","price","cost","rate","how much","free","no obligation","budget","pay","estimate","offer"],a:"A first talk and a quote are free and without obligation. You always get a clear price before we start.",l:"contact",human:1},
   {id:"area",k:["where","area","region","on site","onsite","remote","remotely","location","belgium","brussels","antwerp","ghent","bruges","bruges","kortrijk","ostend","come to","do you come","travel","abroad"],a:"We work on site across Belgium when the job needs it, and remotely anywhere, also abroad.",l:"contact"},
   {id:"lang",k:["language","languages","dutch","english","french","nederlands","francais","speak"],a:"You can write to us in Dutch, English or French. The website and this chat are available in those three languages.",l:"home"},
   {id:"how",k:["how do you work","how it works","approach","process","get started","start","steps","how fast","how long","reply","response","when"],a:"Four steps: a first talk (free), a check and proposal with a price, the work itself, and a short report in plain language. Every message usually gets an answer within one working day.",l:"home"},
   {id:"priv",k:["privacy","data","cookies","gdpr","tracker","tracking"],a:"We use no cookies or trackers. We use your details only to reply to you. This chat stores nothing.",l:"privacy"},
   {id:"buy",k:["order","buy","fiverr","gumroad","package","packages","digital","product","products","kit","checklist","poster","posters","purchase"],a:"A few fixed packages and digital products can be ordered directly online through Fiverr or Gumroad.",l:"order"},
   {id:"who",k:["who are you","about you","about us","company","silverbyte","experience","what do you do"],a:"SilverByte provides IT and AI: IT support, Microsoft 365, network and security, chatbots and automation, websites and video, for businesses and private people.",l:"services"},
   {id:"hi",k:["hello","hi","hey","good morning","good afternoon","good evening"],a:"Hello! How can I help?"},
   {id:"thx",k:["thanks","thank you","thx","cheers"],a:"You are welcome!"}
  ],
  fr:[
   {id:"human",k:["parler a","quelqu'un","quelqu un","personne","humain","contact","appeler","telephone","joindre","conseiller","membre de l'equipe"],a:"Bien sûr. Laissez vos coordonnées, l'un de nous répond en général en un jour ouvrable.",human:1},
   {id:"slow",k:["lent","lente","ralenti","plante","bloque","ne demarre pas","demarrage","pc","ordinateur","portable","en panne","reparer","depannage"],a:"Pour un ordinateur lent ou en panne, nous vérifions d'abord sans rien modifier, puis vous recevez un prix clair à l'avance. À distance ou à domicile.",l:"home_help"},
   {id:"m365",k:["microsoft 365","office 365","m365","outlook","teams","sharepoint","intune","exchange","entra","mfa","messagerie","azure"],a:"Nous gérons et sécurisons Microsoft 365 : utilisateurs, e-mail, Teams, SharePoint, MFA et Intune. Nous commençons par un contrôle sans modification, puis un rapport.",l:"services"},
   {id:"web",k:["site web","sites web","site internet","sites internet","un site","boutique en ligne","page web","nom de domaine","hebergement","creer un site"],a:"Nous créons des sites rapides et soignés, sans traceurs, en plusieurs langues. Sur notre page sites web, ouvrez six démos et essayez couleurs et styles. Vous recevez toujours un prix fixe d'avance.",l:"web"},
   {id:"app",k:["app","apps","application","applications","android","iphone","ios","ipad","application web","mobile","play store","app store","bon de travail","portail client","jeu"],a:"Nous créons des applications sur mesure pour Android, iPhone, Windows et le web : stock, bons de travail, réservations, portail client ou petit jeu. Le code et les comptes sont à vous. Découvrez des écrans de nos propres applications.",l:"apps"},
   {id:"video",k:["video","montage","youtube","reels","tiktok","sous-titres","voix off","voix-off","clip","shorts"],a:"Nous réalisons et montons des vidéos courtes et longues pour YouTube, les réseaux sociaux et votre site : script, montage, sous-titres, voix off et musique.",l:"services"},
   {id:"ai",k:["chatbot","ia","intelligence artificielle","automatiser","automatisation","power automate","assistant"],a:"Nous créons des chatbots qui répondent à partir de votre FAQ et de vos pages, et automatisons des tâches répétitives, notamment avec Power Automate.",l:"services"},
   {id:"net",k:["wifi","wi-fi","reseau","internet","routeur","switch","pare-feu","firewall","vpn","imprimante","telephonie","voip"],a:"Réseau, Wi-Fi, pare-feu, VPN, imprimantes et téléphonie : nous les installons et les réparons, sur place ou à distance.",l:"services"},
   {id:"sec",k:["virus","malware","pirate","hack","phishing","arnaque","securite","securiser","ransomware","mot de passe","sauvegarde","backup"],a:"Nous contrôlons votre sécurité, supprimons virus et malwares et mettons en place des sauvegardes. Nous regardons d'abord, puis disons ce qui est nécessaire. Nous ne demandons jamais vos mots de passe.",l:"services"},
   {id:"home",k:["particulier","a domicile","chez moi","prive","senior","mon pc","mon ordinateur"],a:"Oui, aussi pour les particuliers : dépannage informatique à domicile ou à distance, en langage simple, avec un prix fixe à l'avance.",l:"home_help"},
   {id:"quote",k:["devis","prix","cout","tarif","combien coute","combien ca","combien pour","gratuit","sans engagement","budget","payer"],a:"Un premier échange et un devis sont gratuits et sans engagement. Vous recevez toujours un prix clair avant que nous commencions.",l:"contact",human:1},
   {id:"area",k:["region","sur place","a distance","zone","belgique","bruxelles","anvers","gand","bruges","courtrai","ostende","venez-vous","deplacer","etranger"],a:"Nous intervenons sur place partout en Belgique quand le travail le demande, et à distance depuis n'importe où, y compris à l'étranger.",l:"contact"},
   {id:"lang",k:["langue","langues","neerlandais","anglais","francais","dutch","english","parlez"],a:"Vous pouvez nous écrire en néerlandais, anglais ou français. Le site et ce chat existent dans ces trois langues.",l:"home"},
   {id:"how",k:["comment travaillez","methode","demarche","processus","commencer","etapes","combien de temps","delai","reponse","quand"],a:"Quatre étapes : un premier échange (gratuit), un contrôle et une proposition avec prix, l'exécution, puis un court rapport en langage simple. Chaque message reçoit en général une réponse en un jour ouvrable.",l:"home"},
   {id:"priv",k:["confidentialite","donnees","cookies","rgpd","traceur","vie privee"],a:"Nous n'utilisons ni cookies ni traceurs. Vos données servent uniquement à vous répondre. Ce chat ne conserve rien.",l:"privacy"},
   {id:"buy",k:["commander","acheter","fiverr","gumroad","forfait","forfaits","numerique","numériques","produit","produits","checklist","poster","affiche"],a:"Quelques forfaits fixes et produits numériques se commandent directement en ligne via Fiverr ou Gumroad.",l:"order"},
   {id:"who",k:["qui etes","a propos","entreprise","silverbyte","experience","que faites"],a:"SilverByte propose IT et IA : support informatique, Microsoft 365, réseau et sécurité, chatbots et automatisation, sites web et vidéo, pour entreprises et particuliers.",l:"services"},
   {id:"hi",k:["bonjour","salut","bonsoir","coucou","hello"],a:"Bonjour ! Comment puis-je aider ?"},
   {id:"thx",k:["merci"],a:"Avec plaisir !"}
  ]}[L];

  function norm(s){s=String(s).toLowerCase();try{s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");}catch(e){}return " "+s.replace(/[^a-z0-9'+\-\s]/g," ").replace(/\s+/g," ")+" ";}
  function kn(k){return norm(k).replace(/^ | $/g,"");}
  /* returns best intent or null */
  function match(q){
    var n=norm(q),best=null,bs=0;
    for(var i=0;i<I.length;i++){
      var s=0;
      for(var j=0;j<I[i].k.length;j++){
        var k=kn(I[i].k[j]);if(!k)continue;
        if(k.length<=3){ if(n.indexOf(" "+k+" ")>-1)s+=2; }
        else if(n.indexOf(k)>-1)s+=1+Math.min(k.length,12)/12;
      }
      if(s>bs){bs=s;best=I[i];}
    }
    return bs>=1?best:null;
  }
  function sensitive(q){
    var s=q.replace(/[\s.\-]/g,"");
    return /[a-z]{2}\d{2}[a-z0-9]{10,}/i.test(s)||/\d{9,}/.test(s)||/(wachtwoord|password|mot de passe|mdp|pwd)\s*[:=]/i.test(q);
  }

  /* ---------- UI ---------- */
  (function(){var st=d.createElement("style");st.id="sbc-css";st.textContent=".sbc{position:fixed;right:20px;bottom:20px;z-index:60;font:400 1rem/1.45 var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);color:var(--ink,#0a0f1c)}\n.sbc *{box-sizing:border-box}\n.sbc-launch{display:inline-flex;align-items:center;gap:9px;min-height:52px;padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--accent,#2b59ff);color:#fff;font:600 .9375rem/1 var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);cursor:pointer;box-shadow:0 8px 24px rgba(10,15,28,.22);transition:background-color .25s,transform .25s var(--ease)}\n.sbc-launch:hover{background:var(--accent-d);transform:translateY(-2px)}\n.sbc.is-open .sbc-launch{display:none}\n.sbc-panel{position:absolute;right:0;bottom:0;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 40px);display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 18px 56px rgba(10,15,28,.24);overflow:hidden}\n.sbc-panel[hidden]{display:none}\n.sbc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:var(--ink,#0a0f1c);color:#fff}\n.sbc-title b{display:block;font-size:1rem;font-weight:600;letter-spacing:-.01em}\n.sbc-badge{display:inline-block;margin-top:4px;padding:2px 9px;border-radius:999px;background:rgba(255,255,255,.14);font-size:.75rem;font-weight:600;color:#dfe5f3}\n.sbc-x{flex:none;width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}\n.sbc-x:hover{background:rgba(255,255,255,.14)}\n.sbc-log{flex:1;overflow-y:auto;padding:16px;background:var(--soft);display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}\n.sbc-m{max-width:88%;padding:10px 14px;border-radius:16px;font-size:.9688rem;line-height:1.45}\n.sbc-m.bot{background:#fff;border:1px solid var(--line);border-bottom-left-radius:5px;align-self:flex-start}\n.sbc-m.user{background:var(--accent,#2b59ff);color:#fff;border-bottom-right-radius:5px;align-self:flex-end}\n.sbc-link{display:block;margin-top:6px;font-weight:600;font-size:.9rem}\n.sbc-chips{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px;border-top:1px solid var(--line);background:#fff;max-height:116px;overflow-y:auto}\n.sbc-chips:empty{display:none}\n.sbc-chips button{min-height:36px;padding:6px 14px;border:1px solid #c9cfd9;border-radius:999px;background:#fff;color:var(--ink,#0a0f1c);font:500 .875rem/1.2 var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);cursor:pointer;transition:border-color .2s,color .2s}\n.sbc-chips button:hover{border-color:var(--accent,#2b59ff);color:var(--accent-d)}\n.sbc-in{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line);background:#fff}\n.sbc-in input{flex:1;min-width:0;min-height:44px;padding:0 14px;border:1px solid #c9cfd9;border-radius:999px;font:400 1rem var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);color:var(--ink,#0a0f1c)}\n.sbc-in button{min-height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--accent,#2b59ff);color:#fff;font:600 .9375rem var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);cursor:pointer}\n.sbc-in button:hover{background:var(--accent-d)}\n.sbc-hf{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:.9rem}\n.sbc-hf label{display:flex;flex-direction:column;gap:4px;font-weight:600;font-size:.8125rem;color:var(--mute)}\n.sbc-hf input,.sbc-hf textarea{padding:9px 12px;border:1px solid #c9cfd9;border-radius:12px;font:400 1rem var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);color:var(--ink,#0a0f1c);resize:vertical}\n.sbc-row{display:flex;gap:8px;flex-wrap:wrap}\n.sbc-go{min-height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--accent,#2b59ff);color:#fff;font:600 .9375rem var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);cursor:pointer}\n.sbc-go:disabled{opacity:.6;cursor:default}\n.sbc-cancel{min-height:44px;padding:0 16px;border:1px solid #c9cfd9;border-radius:999px;background:#fff;color:var(--ink,#0a0f1c);font:500 .9375rem var(--font,system-ui,-apple-system,\"Segoe UI\",sans-serif);cursor:pointer}\n.sbc-note{font-size:.78rem;color:var(--mute);line-height:1.4}\n.sbc-status{font-size:.85rem;color:var(--ink,#0a0f1c);min-height:0}\n.site-footer{padding-bottom:88px}\n@media (max-width:480px){\n  .sbc{right:12px;bottom:12px}\n  .sbc.is-open{left:0;right:0;bottom:0;top:0}\n  .sbc-panel{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;border:0;border-radius:0}\n  .sbc-launch span{display:none}.sbc-launch{padding:0;width:54px;justify-content:center}\n}\n@media (prefers-reduced-motion:reduce){.sbc-launch{transition:none}}\n.sbc-chips{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;max-height:none;scrollbar-width:thin}\n.sbc-chips button{flex:none;white-space:nowrap}\n.sbc-panel:has(.sbc-hf) .sbc-chips{display:none}";(d.head||d.documentElement).appendChild(st);})();
  function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
  var root=el("div","sbc");root.id="sbchat";
  var btn=el("button","sbc-launch");btn.type="button";btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","sbc-panel");
  btn.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/></svg>';
  var bl=el("span",null,T.open);btn.appendChild(bl);

  var panel=el("section","sbc-panel");panel.id="sbc-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label",T.name);panel.hidden=true;
  var head=el("div","sbc-head");
  var hm=el("div","sbc-title");hm.appendChild(el("b",null,T.name));hm.appendChild(el("span","sbc-badge",T.badge));
  var x=el("button","sbc-x");x.type="button";x.setAttribute("aria-label",T.close);x.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  head.appendChild(hm);head.appendChild(x);
  var log=el("div","sbc-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");
  var chips=el("div","sbc-chips");
  var form=el("form","sbc-in");form.setAttribute("autocomplete","off");
  var inp=el("input");inp.type="text";inp.placeholder=T.ph;inp.setAttribute("aria-label",T.ph);inp.maxLength=300;
  var sb=el("button",null,T.send);sb.type="submit";
  form.appendChild(inp);form.appendChild(sb);
  panel.appendChild(head);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(form);
  root.appendChild(panel);root.appendChild(btn);

  function scroll(){log.scrollTop=log.scrollHeight;}
  function say(txt,who,link){
    var m=el("div","sbc-m "+who);m.appendChild(d.createTextNode(txt));
    if(link){var a=el("a","sbc-link",T.more_link+" \u2192");a.href=P[L][link]||P[L].home;m.appendChild(a);}
    log.appendChild(m);scroll();return m;
  }
  function setChips(list){
    chips.textContent="";
    list.forEach(function(c){var b=el("button",null,c[0]);b.type="button";b.addEventListener("click",function(){ask(c[0],c[1]);});chips.appendChild(b);});
  }
  var lastQ="",handForm=null,started=false;
  function answer(id){
    for(var i=0;i<I.length;i++)if(I[i].id===id)return I[i];
    return null;
  }
  function ask(q,forceId){
    if(handForm){closeForm();}
    var it;
    if(forceId&&forceId!=="human"){it=answer(forceId);}
    else if(forceId==="human"){it=answer("human");}
    else{
      if(sensitive(q)){say(T.guard,"bot");return;}
      it=match(q);
    }
    say(q,"user");
    if(!forceId)lastQ=q;
    setTimeout(function(){
      if(it){say(it.a,"bot",it.l);if(it.human)offerHuman(false);else setChips(T.chips);}
      else{say(T.fallback,"bot");report(q);offerHuman(true);}
    },260);
  }
  var sent=0;
  function report(q){
    if(!q||sent>=3)return;sent++;
    var clean=String(q).replace(/[^\s@]+@[^\s@]+/g,"[e-mail]").replace(/\+?\d[\d\s.\/-]{6,}\d/g,"[nummer]").slice(0,300);
    try{var fd=new FormData();fd.append("access_key",KEY);fd.append("subject","Byte: vraag zonder antwoord ("+L+")");fd.append("from_name","Byte chat (anoniem)");
      fd.append("message","Vraag: "+clean+"\nPagina: "+location.pathname);fd.append("botcheck","");
      fetch(ENDPOINT,{method:"POST",body:fd,headers:{Accept:"application/json"}}).catch(function(){});}catch(e){}
  }
  function offerHuman(fromFallback){
    if(!fromFallback){setChips(T.chips);}
    openForm();
  }
  function openForm(){
    if(handForm)return;
    var f=el("form","sbc-hf");f.setAttribute("aria-label",T.hf_intro);
    f.appendChild(el("p",null,T.hf_intro));
    function field(lbl,type,name,ac){var l=el("label");l.appendChild(d.createTextNode(lbl));var i=type==="ta"?el("textarea"):el("input");if(type!=="ta")i.type=type;else i.rows=3;i.name=name;i.required=true;if(ac)i.autocomplete=ac;l.appendChild(i);f.appendChild(l);return i;}
    var n=field(T.hf_name,"text","name","name"),m=field(T.hf_mail,"email","email","email"),q=field(T.hf_msg,"ta","message");
    q.value=lastQ||"";
    var hp=el("input");hp.type="checkbox";hp.name="botcheck";hp.tabIndex=-1;hp.setAttribute("aria-hidden","true");hp.style.display="none";f.appendChild(hp);
    var row=el("div","sbc-row");
    var s=el("button","sbc-go",T.hf_send);s.type="submit";
    var c=el("button","sbc-cancel",T.hf_cancel);c.type="button";c.addEventListener("click",closeForm);
    row.appendChild(s);row.appendChild(c);f.appendChild(row);
    var note=el("p","sbc-note");note.appendChild(d.createTextNode(T.hf_note+" "));
    var pa=el("a",null,T.hf_pl);pa.href=P[L].privacy;pa.target="_blank";pa.rel="noopener";note.appendChild(pa);note.appendChild(d.createTextNode("."));
    f.appendChild(note);
    var st=el("p","sbc-status");st.setAttribute("role","status");f.appendChild(st);
    f.addEventListener("submit",function(e){
      e.preventDefault();s.disabled=true;st.textContent=T.sending;
      var fd=new FormData();
      fd.append("access_key",KEY);fd.append("subject","Nieuwe vraag via silverbyte chat ("+L+")");fd.append("from_name","SilverByte website chat");
      fd.append("name",n.value);fd.append("email",m.value);fd.append("message",q.value);
      if(hp.checked)fd.append("botcheck","on");
      w.fetch(ENDPOINT,{method:"POST",headers:{Accept:"application/json"},body:fd})
        .then(function(r){return r.json();})
        .then(function(j){if(!j||!j.success)throw 0;closeForm();say(T.ok,"bot");setChips(T.chips);})
        .catch(function(){s.disabled=false;st.textContent=T.fail;});
    });
    handForm=f;log.appendChild(f);scroll();n.focus({preventScroll:true});
  }
  function closeForm(){if(handForm&&handForm.parentNode)handForm.parentNode.removeChild(handForm);handForm=null;inp.focus();}

  function open(){
    panel.hidden=false;btn.setAttribute("aria-expanded","true");root.classList.add("is-open");
    if(!started){started=true;say(T.hello,"bot");var an=el("p","sbc-anon",T.anon);an.style.cssText="margin:2px 4px 0;font-size:.75rem;line-height:1.35;color:#5b6475";log.appendChild(an);setChips(T.chips);}
    setTimeout(function(){inp.focus();},50);
  }
  function close(){panel.hidden=true;btn.setAttribute("aria-expanded","false");root.classList.remove("is-open");btn.focus();}
  btn.addEventListener("click",function(){panel.hidden?open():close();});
  x.addEventListener("click",close);
  panel.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();close();}});
  form.addEventListener("submit",function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value="";ask(v);});

  d.body.appendChild(root);
  w.__sbchat={ask:ask,match:match,open:open,close:close,log:log,lang:L};
})();
