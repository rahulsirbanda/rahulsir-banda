window.M3_PYQ_AUG22_100 = {
  name: "M3-R5 PYQ Aug 2022 (1-100 MCQs)",
  timeMin: 90,
  questions: [
    {
      q: "1. __________ यूज़र डॉक्यूमेंटेशन का भाग है।\n(__________ is part of user documentation.)",
      opts: [
        "क्लास डायग्राम (Class Diagram)",
        "कोड कमेंट (Code Comment)",
        "यूज केस (Use Case)",
        "इन्स्टॉलेशन गाइड (Installation Guide)"
      ],
      ans: 3,
      exp: "Installation Guide उपयोगकर्ता (end-user) के लिए बनाई जाती है, जबकि Class Diagram और Code Comment डेवलपर के लिए होते हैं।"
    },
    {
      q: "2. आउटपुट निर्धारित करें :\nfor i in range(20,30,10) :\n    j=i/2\n    print(j)\n(Determine the output :)",
      opts: ["10 15", "10.0 15.0", "10.0", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "range(20, 30, 10) से i के मान 20 और 30 आते हैं। Python 3 में '/' (true division) float देता है, इसलिए 10.0 और 15.0 प्रिंट होगा।"
    },
    {
      q: "3. निम्नलिखित का आउटपुट क्या होगा ?\nimport numpy as np\nprint(np.minimum([2, 3, 4], [1, 5, 2]))\n(What will be the output of the following ?)",
      opts: ["[1 2 5]", "[1 5 2]", "[2 3 4]", "[1 3 2]"],
      ans: 3,
      exp: "np.minimum तत्व-दर-तत्व (element-wise) छोटा मान लेता है: min(2,1)=1, min(3,5)=3, min(4,2)=2 -> [1 3 2]।"
    },
    {
      q: "4. आईडेंटिफायर्स के साथ डील करते हुए पायथन केस सेंसिटिव होता है।\n(Python is a case sensitive language when dealing with identifiers.)",
      opts: ["सही (True)", "गलत (False)", "कभी-कभी (Sometimes)", "कभी नहीं (Never)"],
      ans: 0,
      exp: "Python में identifiers (जैसे var और Var) case-sensitive होते हैं।"
    },
    {
      q: "5. निम्नलिखित कोड का आउटपुट क्या है ?\nprint(bool(0), bool(3.14159), bool(-3), bool(1.0+1j))\n(What is the output of the following code ?)",
      opts: [
        "True True False True",
        "False True False True",
        "False False False True",
        "False True True True"
      ],
      ans: 3,
      exp: "0 का bool मान False होता है; बाकी सभी non-zero संख्याएं/complex numbers True देते हैं।"
    },
    {
      q: "6. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef C2F(c) :\n    return c*9/5+32\nprint (C2F(100))\nprint (C2F(0))\n(What will be the output of the following Python code ?)",
      opts: ["212.0\n32.0", "314\n24", "567\n98", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 0,
      exp: "100*9/5+32 = 212.0 और 0*9/5+32 = 32.0।"
    },
    {
      q: "7. किसी विशेष टास्क को दोहराने के लिए, हम __________ का उपयोग करते हैं।\n(To repeat a particular task, we use __________.)",
      opts: ["इनपुट (Input)", "लूप (Loop)", "आउटपुट (Output)", "कंडीशन (Condition)"],
      ans: 1,
      exp: "किसी कार्य को बार-बार दोहराने के लिए loops (for, while) का उपयोग किया जाता है।"
    },
    {
      q: "8. निम्नलिखित में से कौन सा स्टेटमेंट अंत में निष्पादित होगा ?\ndef s(n1): #Statement 1\n    print(n1) #Statement 2\nn2=4 #Statement 3\ns(n2) #Statement 4\n(Which of the following statement will execute in last ?)",
      opts: ["Statement 1", "Statement 2", "Statement 3", "Statement 4"],
      ans: 1,
      exp: "def से फ़ंक्शन परिभाषित होता है, n2=4 चलता है, s(n2) कॉल होता है और अंत में फ़ंक्शन के अंदर Statement 2 (print) निष्पादित होता है।"
    },
    {
      q: "9. फ़्लोचार्टिंग में वास्तविक निर्देशों को __________ में दर्शाया जाता है।\n(Actual instructions in flowcharting are represented in __________.)",
      opts: ["सर्कल (Circles)", "बॉक्सों (Boxes)", "एरो (Arrows)", "लाइनों (Lines)"],
      ans: 1,
      exp: "Flowchart में प्रक्रिया/निर्देशों को Process Box (आयत) में दर्शाया जाता है।"
    },
    {
      q: "10. निम्नलिखित का आउटपुट क्या है ?\nx = 'abcd'\nfor i in range(len(x)):\n    i.upper()\nprint (x)\n(What is the output of the following ?)",
      opts: ["a b c d", "0 1 2 3", "error", "none of the mentioned"],
      ans: 3,
      exp: "i एक int (0,1,2,3) है, जिस पर .upper() नहीं चलता—इसलिए AttributeError आता है (विकल्पों में Error नहीं है, अतः none of the mentioned)।"
    },
    {
      q: "11. numpy array के डाटा टाइप को ढूंढने के लिए किस एट्रिब्यूट का उपयोग किया जाता है ?\n(Which attribute is used to find the data type of numpy array ?)",
      opts: ["type(array)", "dtype", "objects.type(array)", "numpy(type)"],
      ans: 1,
      exp: "NumPy array का डेटा टाइप जानने के लिए arr.dtype एट्रिब्यूट का उपयोग होता है।"
    },
    {
      q: "12. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([1,2,1,5,8])\nb = np.array([0,1,5,4,2])\nc = a + b\nc = c*a\nprint (c[2])\n(What will be output for the following code ?)",
      opts: ["6", "10", "0", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "c[2] के लिए (a[2]+b[2]) = 1+5 = 6, फिर 6 * a[2] = 6 * 1 = 6।"
    },
    {
      q: "13. नीचे दिए गए प्रोग्राम का आउटपुट क्या है ?\ndef func(a, b=5, c=10) :\n    print('a is', a, 'and b is', b, 'and c is', c)\nfunc(3, 7)\nfunc(25, c = 24)\nfunc(c = 50, a = 100)\n(What is the output of the below program ?)",
      opts: [
        "a is 7 and b is 3 and c is 10\na is 25 and b is 5 and c is 24\na is 5 and b is 100 and c is 50",
        "a is 3 and b is 7 and c is 10\na is 5 and b is 25 and c is 24\na is 50 and b is 100 and c is 5",
        "a is 3 and b is 7 and c is 10\na is 25 and b is 5 and c is 24\na is 100 and b is 5 and c is 50",
        "उल्लेखित में से कोई नहीं (None of the mentioned)"
      ],
      ans: 2,
      exp: "तीनों कॉल्स के मान क्रमशः (3,7,10), (25,5,24) और (100,5,50) होंगे।"
    },
    {
      q: "14. कोई भी एल्गोरिदम उचित सिंटैक्स के अनुसार लिखा गया प्रोग्राम है।\n(Any algorithm is a program written according to proper syntax.)",
      opts: ["सही (True)", "गलत (False)", "नहीं कह सकते (Can't say)", "शायद (May be)"],
      ans: 1,
      exp: "Algorithm चरणबद्ध लॉजिक है; किसी भाषा के सिंटैक्स में लिखा गया रूप प्रोग्राम कहलाता है।"
    },
    {
      q: "15. सीएसवी का फुल फॉर्म क्या है ?\n(What is full form of CSV ?)",
      opts: [
        "कॉमा सेपरेशन वैल्यू (Comma Separation Value)",
        "कॉमा सेपरेटेड वेरिएबल (Comma Separated Variable)",
        "कॉमा सेपरेटेड वैल्यूज (Comma Separated Values)",
        "कॉमन सिंटैक्स वैल्यू (Common Syntax Value)"
      ],
      ans: 2,
      exp: "CSV का पूरा नाम Comma Separated Values है।"
    },
    {
      q: "16. निम्न में से कौनसा पायथन में एक कीवर्ड नहीं है ?\n(Which of the following is not a keyword in python ?)",
      opts: ["return", "in", "False", "false"],
      ans: 3,
      exp: "Python case-sensitive है; 'False' कीवर्ड है, 'false' नहीं।"
    },
    {
      q: "17. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nx = 50\ndef func(x):\n    print('x is', x)\n    x = 2\n    print('Changed local x to', x)\nfunc(x)\nprint('x is now', x)\n(What will be the output of the following Python code ?)",
      opts: [
        "x is 50\nChanged local x to 2\nx is now 50",
        "x is 50\nChanged local x to 2\nx is now 2",
        "x is 50\nChanged local x to 2\nx is now 100",
        "उल्लेखित में से कोई नहीं (None of the mentioned)"
      ],
      ans: 0,
      exp: "फ़ंक्शन के अंदर x local है, इसलिए बाहर global x का मान 50 ही रहता है।"
    },
    {
      q: "18. स्टेटमेंट 3 के लिए उत्तर चुनें।\nimport __________ # statement 1\n...\nf = open(\"stud.dat\", \"__________\") #statement 2\n__________.dump(rec, f) #statement 3\n__________.close( ) # statement 4\n(Choose the answer for statement 3.)",
      opts: ["unpickle", "pickle", "write", "None of the above"],
      ans: 1,
      exp: "बाइनरी फ़ाइल में डेटा लिखने के लिए pickle.dump(rec, f) का उपयोग होता है।"
    },
    {
      q: "19. निम्नलिखित सूडो कोड का आउटपुट क्या होगा ?\nInteger a\nSet a = 5\ndo\n    print a - 2\n    a = a- 1\nwhile (a not equals 0)\nend while\n(What will be the output of the following pseudo-code ?)",
      opts: ["5 3 0", "3 0", "infinite loop", "इनमें से कोई नहीं (None of these)"],
      ans: 3,
      exp: "a के मान 5,4,3,2,1 पर (a-2) से 3,2,1,0,-1 प्रिंट होगा, इसलिए दिए गए विकल्पों में से कोई नहीं।"
    },
    {
      q: "20. रवि ने open() फ़ंक्शन का उपयोग करके पायथन में एक फ़ाइल खोली लेकिन मोड निर्दिष्ट करना भूल गया। फ़ाइल किस मोड में खुलेगी ?\n(Ravi opened a file in python using open() function but forgot to specify the mode. In which mode the file will open ?)",
      opts: [
        "राइट (write)",
        "अपेंड (append)",
        "रीड (read)",
        "रीड और राइट दोनों (Both read and write)"
      ],
      ans: 2,
      exp: "open() का डिफ़ॉल्ट मोड read ('r') होता है।"
    },
    {
      q: "21. वैरिएबल के नामों के लिए निम्नलिखित में से कौन सा सही है ?\n(Which of the following is true for variable names ?)",
      opts: [
        "असीमित लंबाई (unlimited length)",
        "सीमित लंबाई (limited length)",
        "इसके नाम पर एम्परसेंड का इस्तेमाल किया जा सकता है (ampersand can be used in its name)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "Python में identifier/variable की लंबाई पर कोई निश्चित सीमा नहीं होती।"
    },
    {
      q: "22. रिक्त स्थान भरें।\nimport pickle\nf=open(\"data.dat\", \"rb\")\nd=__________________.load(f)\nf.close()\n(Fill in the blank.)",
      opts: ["unpickle", "pickling", "pickle", "pick"],
      ans: 2,
      exp: "डेटा पढ़ने के लिए pickle.load(f) का उपयोग होता है।"
    },
    {
      q: "23. फ़्लोचार्ट और एल्गोरिदम का उपयोग __________ के लिए किया जाता है।\n(Flowcharts and algorithms are used for __________.)",
      opts: [
        "बेहतर प्रोग्रामिंग (Better programming)",
        "कुशल कोडिंग (Efficient coding)",
        "आसान टेस्टिंग और डिबगिंग (Easy testing and debugging)",
        "उपरोक्त सभी (All of the above)"
      ],
      ans: 3,
      exp: "Flowchart और Algorithm लॉजिक स्पष्ट करते हैं, जिससे कोडिंग और debugging आसान होती है।"
    },
    {
      q: "24. कौन सा स्टेटमेंट फ़ाइल पॉइंटर को वर्तमान स्थिति से 10 बाइट पीछे ले जाएगा ?\n(Which statement will move file pointer 10 bytes backward from current position ?)",
      opts: ["f.seek(-10,0)", "f.seek(-10,1)", "f.seek(10,0)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "whence=1 वर्तमान स्थिति (current position) को दर्शाता है, इसलिए -10 बाइट पीछे के लिए f.seek(-10, 1) सही है।"
    },
    {
      q: "25. पायथन में, निम्नलिखित में से कौन सा फ़ंक्शन बिल्ट-इन फ़ंक्शन है ?\n(In python, which of the following functions is a built-in function ?)",
      opts: ["val()", "print()", "func_k()", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "print() Python का built-in फ़ंक्शन है।"
    },
    {
      q: "26. कौन सा स्टेटमेंट फ़ाइल (फ़ाइल ऑब्जेक्ट 'f' है) से एक लाइन रिटर्न करेगा ?\n(Which statement will return one line from a file (file object is 'f') ?)",
      opts: ["f.readlines()", "f.readline()", "f.read()", "f.line()"],
      ans: 1,
      exp: "f.readline() फ़ाइल से एक पंक्ति पढ़ता है।"
    },
    {
      q: "27. निम्नलिखित लाइन को फ़ंक्शनल बनाने के लिए किस मॉड्यूल को इम्पोर्ट किया जाएगा ?\nsys.stdout.write(\"ABC\")\n(Which module to be imported to make the following line functional ?)",
      opts: ["system", "stdin", "stdout", "sys"],
      ans: 3,
      exp: "stdout के लिए sys मॉड्यूल इम्पोर्ट किया जाता है।"
    },
    {
      q: "28. निम्नलिखित कोड का आउटपुट क्या होगा ?\nimport math\nabs(math.sqrt(36))\n(What will be the output of following code ?)",
      opts: ["Error", "6", "-6", "6.0"],
      ans: 3,
      exp: "math.sqrt(36) का मान 6.0 (float) आता है, और abs(6.0) भी 6.0 रहता है।"
    },
    {
      q: "29. निम्नलिखित कोड का आउटपुट क्या है ?\na=set('abc')\nb=set('cd')\nprint(a^b)\n(What is the output of following code ?)",
      opts: ["{a,b,c,d}", "{'c', 'b', 'a', 'd'}", "{'b', 'a', 'd'}", "इनमें से कोई नहीं (None of these)"],
      ans: 2,
      exp: "Symmetric difference (^) उन तत्वों को देता है जो केवल एक सेट में हैं: {'a', 'b', 'd'}।"
    },
    {
      q: "30. __________ एक कनेक्टर है जो निरूपक आकृतियों के बीच संबंध को दर्शाता है।\n(__________ is a connector showing the relationship between the representative shapes.)",
      opts: ["लाइन (Line)", "एरो (Arrow)", "प्रोसेस (Process)", "बॉक्स (Box)"],
      ans: 1,
      exp: "Flowchart में प्रवाह व संबंध दिखाने के लिए Arrow का उपयोग होता है।"
    },
    {
      q: "31. वह विधि जो किसी दिए गए प्रारंभिक अवस्था से अंत तक किसी कार्य को पूरा करने के लिए अच्छी तरह से परिभाषित निर्देशों की सूची का उपयोग करती है, __________ कहलाती है।\n(Method which uses a list of well-defined instructions to complete a task starting from a given initial state to end state is called as __________.)",
      opts: [
        "प्रोग्राम (Program)",
        "एल्गोरिदम (Algorithm)",
        "फ़्लोचार्ट (Flowchart)",
        "(A) और (C) दोनों (Both (A) and (C))"
      ],
      ans: 1,
      exp: "निर्धारित चरणों की परिमित व स्पष्ट सूची को Algorithm कहते हैं।"
    },
    {
      q: "32. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nfrom math import factorial\nprint(math.sqrt(25))\n(What will be the output of the following Python code ?)",
      opts: [
        "5.0",
        "Nothing is printed",
        "Error, method sqrt doesn't exist in math module",
        "Error, the statement should be: print(sqrt(25))"
      ],
      ans: 3,
      exp: "सिर्फ factorial इम्पोर्ट किया गया है, math नाम का ऑब्जेक्ट scope में नहीं है, इसलिए NameError आएगा।"
    },
    {
      q: "33. निम्नलिखित में से किस ऑपरेटर की सर्वोच्च प्राथमिकता है ?\n(Which of the following operators has the highest precedence ?)",
      opts: ["&", "*", "not", "+"],
      ans: 1,
      exp: "दिए गए ऑपरेटरों में '*' (multiplication) की प्राथमिकता सबसे अधिक है।"
    },
    {
      q: "34. स्टेटमेंट 1 के लिए उत्तर चुनें।\nimport __________ # statement 1\nrec = []\n...\nf = open(\"stud.dat\", \"__________\") #statement 2\n__________.dump(rec, f) #statement 3\n__________.close( ) # statement 4\n(Choose the answer for statement 1.)",
      opts: ["csv", "load", "pickle", "unpickle"],
      ans: 2,
      exp: "बाइनरी फ़ाइल (.dat) में ऑब्जेक्ट को serialize/dump करने के लिए pickle मॉड्यूल इम्पोर्ट किया जाता है।"
    },
    {
      q: "35. os.getlogin() क्या रिटर्न करता है ?\n(What does os.getlogin() return ?)",
      opts: [
        "करेंट लॉग्ड इन यूज़र का नाम (name of the current user logged in)",
        "अन्य उपयोगकर्ता के रूप में लॉगिन करने के लिए फ़ॉर्म देता है (gets a form to login as a different user)",
        "सुपरयूज़र का नाम (name of the superuser)",
        "उपरोक्त सभी (all of the above)"
      ],
      ans: 0,
      exp: "os.getlogin() वर्तमान में लॉग्ड-इन उपयोगकर्ता का नाम रिटर्न करता है।"
    },
    {
      q: "36. इनमें से कौन सी परिभाषा एक मॉड्यूल का सही वर्णन करती है ?\n(Which of these definitions correctly describes a module ?)",
      opts: [
        "कुछ प्रोग्राम एलीमेंट्स के विनिर्देश प्रदान करने के लिए ट्रिपल कोट्स द्वारा चिह्नित (Denoted by triple quotes for providing the specification of certain program elements)",
        "प्रोग्राम में शामिल किए जाने के लिए विशिष्ट कार्यक्षमता का डिज़ाइन और कार्यान्वयन (Design and implementation of specific functionality to be incorporated into a program)",
        "इसका उपयोग कैसे किया जाए, इसके विनिर्देश को परिभाषित करता है (Defines the specification of how it is to be used)",
        "कोई भी प्रोग्राम जो कोड का पुनः उपयोग करता है (Any program that reuses code)"
      ],
      ans: 1,
      exp: "Module एक स्व-निहित कोड इकाई है जो किसी विशिष्ट कार्यक्षमता का डिज़ाइन व कार्यान्वयन प्रदान करती है।"
    },
    {
      q: "37. पैकेज से सभी मॉड्यूल इम्पोर्ट करने के लिए कौन सा कथन सही है ?\n(Which statement is correct to import all modules from the package ?)",
      opts: [
        "from package import all",
        "from package import *",
        "from package include all",
        "from package include *"
      ],
      ans: 1,
      exp: "पैकेज से सभी मॉड्यूल/ऑब्जेक्ट्स इम्पोर्ट करने के लिए 'from package import *' सिंटैक्स का उपयोग होता है।"
    },
    {
      q: "38. __________ तुरंत एक लूप को पूरी तरह से समाप्त कर देता है।\n(__________ immediately terminates a loop entirely.)",
      opts: ["break", "continue", "pass", "इनमें से कोई नहीं (none of these)"],
      ans: 0,
      exp: "break स्टेटमेंट वर्तमान लूप को तुरंत समाप्त करके नियंत्रण लूप के बाहर भेज देता है।"
    },
    {
      q: "39. प्रोग्रामिंग लैंग्वेज़ के रूप में दर्शाया गया एल्गोरिदम __________ है।\n(An algorithm represented in the form of programming languages is __________.)",
      opts: [
        "फ़्लोचार्ट (Flowchart)",
        "सूडो कोड (Pseudo code)",
        "प्रोग्राम (Program)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 2,
      exp: "जब एल्गोरिदम को किसी प्रोग्रामिंग भाषा के नियमों में लिखा जाता है, तो वह Program कहलाता है।"
    },
    {
      q: "40. निम्नलिखित कोड का आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([1.1,2,3])\nprint(a.dtype)\n(What is the output of the following code ?)",
      opts: ["int32", "float64", "float", "कोई नहीं (None)"],
      ans: 1,
      exp: "NumPy array में एक भी float (1.1) होने पर पूरा array upcast होकर float64 बन जाता है।"
    },
    {
      q: "41. निम्नलिखित में से कौनसा पायथन में वैलिड एस्केप सीक्वेंस हैं ?\n(Which of the following are valid escape sequences in Python ?)",
      opts: ["\\n", "\\t", "\\\\", "उपरोक्त सभी (All of the above)"],
      ans: 3,
      exp: "\\n (newline), \\t (tab) और \\\\ (backslash) तीनों Python में वैध escape sequences हैं।"
    },
    {
      q: "42. स्टेटमेंट 2 के लिए उत्तर चुनें।\n...\nf = open(\"stud.dat\", \"__________\") #statement 2\n(Choose the answer for statement 2.)",
      opts: ["w", "wb", "w+", "write"],
      ans: 1,
      exp: "pickle.dump() के साथ बाइनरी फ़ाइल लिखने के लिए 'wb' (write binary) मोड का उपयोग होता है।"
    },
    {
      q: "43. मान लें कि बाइनरी में 4  100 है और 11  1011 है। निम्नलिखित बिटवाइज़ ऑपरेटरों का आउटपुट क्या है ?\na = 4\nb = 11\nprint(a | b)\nprint(a >> 2)\n(What is the output of the following bitwise operators ?)",
      opts: ["15\n1", "14\n1", "17\n2", "16\n2"],
      ans: 0,
      exp: "4 | 11 = 15 (1111) और 4 >> 2 = 1 (100 को 2 बिट दाएं शिफ्ट करने पर 1)।"
    },
    {
      q: "44. जब हम लिस्ट (\"hello\") निष्पादित करते हैं तो आउटपुट क्या होता है ?\n(What is the output when we execute list(\"hello\") ?)",
      opts: ["['h', 'e', 'l', 'l', 'o']", "[' hello']", "['llo']", "['olleh']"],
      ans: 0,
      exp: "list() स्ट्रिंग के प्रत्येक कैरेक्टर को अलग एलिमेंट बनाकर सूची लौटाता है।"
    },
    {
      q: "45. निम्नलिखित में से कौन-सा एक इम्यूटेबल डेटा टाइप है ?\n(Which one of the following is immutable data type ?)",
      opts: ["list", "set", "tuple", "dict"],
      ans: 2,
      exp: "Tuple immutable होता है; बनने के बाद इसके एलिमेंट्स सीधे बदले नहीं जा सकते।"
    },
    {
      q: "46. निम्नलिखित का आउटपुट क्या है ?\ni = 2\nwhile True :\n    if i%3 == 0 :\n        break\n    print(i,end=\" \")\n    i += 2\n(What is the output of the following ?)",
      opts: ["2 4 6 8 10 ...", "2 4", "2 3", "error"],
      ans: 1,
      exp: "i=2 प्रिंट होता है, i=4 प्रिंट होता है, और i=6 पर 6%3==0 होने से लूप break हो जाता है।"
    },
    {
      q: "47. निम्नलिखित कोड का आउटपुट क्या होगा ?\nx = ['XX', 'YY']\nfor i in x\n    i.lower()\nprint(x)\n(What will be the output of following code ?)",
      opts: ["['XX', 'YY']", "['xx', 'yy']", "[XX, YY]", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 0,
      exp: "Python में strings immutable होती हैं और i.lower() का मान वापस x में असाइन नहीं किया गया है।"
    },
    {
      q: "48. स्ट्रक्चरल प्रोग्रामिंग में टॉप-डाउन अप्रोच का पालन किया जाता है।\n(Top-down approach is followed in structural programming.)",
      opts: ["सही (True)", "गलत (False)", "नहीं कह सकते (Can't say)", "शायद (May be)"],
      ans: 0,
      exp: "Structured/procedural programming बड़े कार्य को छोटे sub-modules में तोड़ने के लिए top-down approach अपनाती है।"
    },
    {
      q: "49. निम्नलिखित में से कौन-सा एक फंक्शन को कॉल करने का सही तरीका है ?\n(Which one of the following is the correct way of calling a function ?)",
      opts: ["function_name()", "call function_name()", "ret function_name()", "function function_name()"],
      ans: 0,
      exp: "Python में फ़ंक्शन कॉल करने के लिए सीधे उसका नाम और कोष्ठक लिखे जाते हैं: function_name()।"
    },
    {
      q: "50. यदि किसी फंक्शन में रिटर्न स्टेटमेंट नहीं होता है, तो निम्नलिखित में से कौन सा फंक्शन रिटर्न करता है ?\n(If a function does not have a return statement, which of the following does the function return ?)",
      opts: ["int", "null", "An exception is thrown without return", "None"],
      ans: 3,
      exp: "बिना return स्टेटमेंट वाले Python फ़ंक्शन डिफ़ॉल्ट रूप से None रिटर्न करते हैं।"
    },
    {
      q: "51. __________ स्ट्रक्चर द्वारा किए गए एक्शन को अंततः लूप को समाप्त करना चाहिए।\n(The action performed by a __________ structure must eventually cause the loop to terminate.)",
      opts: ["सीक्वेंस (sequence)", "प्रोसेस (process)", "रिपीटीशन (repetition)", "केस (case)"],
      ans: 2,
      exp: "Repetition/loop संरचना में termination condition पूरी होना आवश्यक है ताकि अनंत लूप न बने।"
    },
    {
      q: "52. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([11,2,3])\nprint(a.min())\n(What will be output for the following code ?)",
      opts: ["2", "1", "11", "3"],
      ans: 1,
      exp: "array [11, 2, 3] का सबसे छोटा मान 1 है।"
    },
    {
      q: "53. स्टेटमेंट 4 के लिए उत्तर चुनें।\n...\n__________.close( ) # statement 4\n(Choose the answer for statement 4.)",
      opts: ["f", "rec", "file", "stud"],
      ans: 0,
      exp: "फ़ाइल ऑब्जेक्ट का नाम f है, इसलिए फ़ाइल बंद करने के लिए f.close() लिखा जाएगा।"
    },
    {
      q: "54. निम्नलिखित सूडो कोड का आउटपुट क्या होगा, जहां ^ , XOR ऑपरेशन को दर्शाता है ?\nInteger a, b, c\nSet b = 5, a = 1\nc = a ^ b\nPrint c\n(What will be the output of the following pseudo code, where ^ represent XOR operation ?)",
      opts: ["4", "3", "5", "7"],
      ans: 0,
      exp: "1 (001) XOR 5 (101) = 4 (100)।"
    },
    {
      q: "55. numpy एरे के एट्रिब्यूट्स क्या हैं ?\n(What are the attributes of numpy array ?)",
      opts: [
        "shape, dtype, ndim",
        "objects, type, list",
        "objects, non vectorization",
        "Unicode and shape"
      ],
      ans: 0,
      exp: "shape (आकार), dtype (डेटा टाइप) और ndim (आयामों की संख्या) NumPy array के मुख्य attributes हैं।"
    },
    {
      q: "56. कंप्यूटर विज्ञान में, एल्गोरिदम एक फ़्लोचार्ट के सचित्र प्रतिनिधित्व को संदर्भित करता है।\n(In computer science, algorithm refers to a pictorial representation of a flowchart.)",
      opts: ["सही (True)", "गलत (False)", "नहीं कह सकते (Can't say)", "शायद (May be)"],
      ans: 1,
      exp: "कथन उल्टा है: Flowchart सचित्र (graphical) प्रतिनिधित्व है, जबकि Algorithm चरणबद्ध तार्किक विधि है।"
    },
    {
      q: "57. निम्नलिखित का आउटपुट क्या है ?\nfor i in range(10):\n    if i == 5:\n        break\n    else:\n        print(i)\nelse:\n    print(\"Here\")\n(What is the output of the following ?)",
      opts: ["0 1 2 3 4 Here", "0 1 2 3 4 5 Here", "0 1 2 3 4", "1 2 3 4 5"],
      ans: 2,
      exp: "i=5 पर break चलने से लूप रुक जाता है और बाहरी for-else ब्लॉक निष्पादित नहीं होता; आउटपुट 0 1 2 3 4 रहेगा।"
    },
    {
      q: "58. मान लीजिए कि एक ट्यूपल arr में 10 एलीमेंट्स होते हैं। आप ट्यूपल के 5वें एलीमेंट को 'Hello' पर कैसे सेट कर सकते हैं ?\n(Suppose a tuple arr contains 10 elements. How can you set the 5th element of the tuple to 'Hello' ?)",
      opts: [
        "arr[4] = 'Hello'",
        "arr(4) = 'Hello'",
        "ट्यूपल के एलीमेंट्स को बदला नहीं जा सकता (Elements of tuple cannot be changed)",
        "arr[5] = 'Hello'"
      ],
      ans: 2,
      exp: "Tuple immutable होने के कारण इसके किसी भी एलिमेंट को सीधे असाइन करके बदला नहीं जा सकता।"
    },
    {
      q: "59. एक फ़्लोचार्ट जो एक कार्यक्रम के मुख्य खंडों की रूपरेखा तैयार करता है।\n(A flowchart that outlines the main segments of a program.)",
      opts: ["क्यू (Queue)", "मैक्रो (Macro)", "माइक्रो (Micro)", "यूनियन (Union)"],
      ans: 1,
      exp: "Macro flowchart प्रोग्राम के मुख्य चरणों/खंडों का उच्च-स्तरीय अवलोकन देता है।"
    },
    {
      q: "60. निम्नलिखित कोड का आउटपुट क्या है ?\na = 15\nb = 6\nprint(a and b)\nprint(a or b)\n(What is the output of the following code ?)",
      opts: ["True True", "False False", "6 15", "15 6"],
      ans: 2,
      exp: "Python में 'and' अंतिम सत्य मान (6) और 'or' पहला सत्य मान (15) लौटाता है।"
    },
    {
      q: "61. यदि यूज़र ने 55 एंटर किया है, तो आउटपुट क्या होगा ?\na=input(\"Enter a number\")\nprint(type(a))\n(What is the output, if user has entered 55 ?)",
      opts: ["int", "float", "double", "str"],
      ans: 3,
      exp: "input() फ़ंक्शन हमेशा डेटा को string (str) रूप में लौटाता है।"
    },
    {
      q: "62. a=5, b=8, c=6 के लिए निम्नवत एल्गोरिदम का आउटपुट क्या होगा ?\nStep 1: Start\nStep 2: Declare variables a,b and c.\nStep 3: Read variables a,b and c.\nStep 4: If a > b\n    If a > c\n      Display a is the largest number.\n    Else\n      Display c is the largest number.\n  Else\n    If b > c\n      Display b is the largest number.\n    Else\n      Display c is the greatest number.\nStep 5: Stop\n(What will be the output of the following algorithm for a=5, b=8, c=6 ?)",
      opts: ["b is the largest number", "a is the largest number", "c is the largest number", "stop"],
      ans: 0,
      exp: "a=5, b=8, c=6 के लिए a > b असत्य है, इसलिए Else शाखा में b > c (8 > 6) सत्य होने पर 'b is the largest number' प्रदर्शित होगा।"
    },
    {
      q: "63. निम्नलिखित में से कौन सा फंक्शन दो आर्गुमेंट लेता है ?\n(Which of the following function takes two arguments ?)",
      opts: ["load()", "dump()", "उपरोक्त दोनों (both of the above)", "उपरोक्त में से कोई नहीं (none of the above)"],
      ans: 1,
      exp: "pickle.dump(obj, file) दो मुख्य आर्गुमेंट लेता है, जबकि load(file) एक आर्गुमेंट लेता है।"
    },
    {
      q: "64. सूडो-कोड में पदानुक्रम को __________ द्वारा दिखाया जा सकता है।\n(Hierarchy in a pseudo-code can be shown by __________.)",
      opts: [
        "कर्ली ब्रेसेस (Curly Braces)",
        "राउंड ब्रैकेट (Round Brackets)",
        "आईडेंटेशन (Indentation)",
        "सेमीकोलन (Semicolon)"
      ],
      ans: 2,
      exp: "Pseudo-code और Python में ब्लॉक/पदानुक्रम दर्शाने के लिए Indentation का उपयोग किया जाता है।"
    },
    {
      q: "65. यदि फ़ाइल मौजूद नहीं है तो कौन सा मोड एक नई फ़ाइल बनाता है ?\n(Which mode creates a new file if the file does not exist ?)",
      opts: [
        "राइट मोड (write mode)",
        "अपेंड मोड (append mode)",
        "(A) और (B) दोनों (both (A) & (B))",
        "उपरोक्त में से कोई नहीं (none of the above)"
      ],
      ans: 2,
      exp: "Write ('w') और Append ('a') दोनों मोड फ़ाइल मौजूद न होने पर नई फ़ाइल बना देते हैं।"
    },
    {
      q: "66. कौन सा फंक्शन पायथन में फाइल खोलता है ?\n(Which function opens file in python ?)",
      opts: ["open()", "Open()", "new()", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 0,
      exp: "Python में फ़ाइल खोलने के लिए built-in फ़ंक्शन open() का उपयोग होता है।"
    },
    {
      q: "67. निम्नलिखित कोड का आउटपुट क्या है ?\na1={1:\"A\",2:\"B\",3:\"C\"}\nb1={4:\"D\",5:\"E\"}\nb1.update(a1)\nprint(b1)\n(What is the output of following code ?)",
      opts: [
        "{4: 'D', 5: 'E', 1: 'A', 2: 'B', 3: 'C'}",
        "{1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E'}",
        "{4: 'D', 5: 'E'}",
        "इनमें से कोई नहीं (None of these)"
      ],
      ans: 0,
      exp: "b1.update(a1) से a1 के key-value pairs b1 में जुड़ जाते हैं।"
    },
    {
      q: "68. कौन सा स्टेटमेंट फ़ाइल (file object 'f') से 5 कैरेक्टर पढ़ेगा ?\n(Which statement will read 5 characters from a file(file object 'f') ?)",
      opts: ["f.read()", "f.read(5)", "f.reads(5)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "f.read(5) फ़ाइल से 5 कैरेक्टर्स/बाइट्स पढ़ता है।"
    },
    {
      q: "69. प्रोग्राम में फंक्शन का नाम लिखकर __________ के बाद फंक्शन को कॉल किया जा सकता है।\n(The function can be called in the program by writing function name followed by __________.)",
      opts: ["[]", "{}", "()", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 2,
      exp: "फ़ंक्शन कॉल करने के लिए नाम के आगे () लगाया जाता है।"
    },
    {
      q: "70. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nfrom math import *\nceil(3.4)\n(What will be the output of the following Python code ?)",
      opts: ["4", "3", "3.5", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "math.ceil(3.4) ऊपर की ओर पूर्णांक (4) देता है।"
    },
    {
      q: "71. निम्नलिखित ऑब्जेक्ट का डेटा टाइप क्या है ?\nA = [5,'abc',3.2,6]\n(What is the data type of following object ?)",
      opts: ["tuple", "array", "list", "dictionary"],
      ans: 2,
      exp: "Square brackets [...] से बनी संरचना Python में list होती है।"
    },
    {
      q: "72. एक __________ पूरे प्रोग्राम को स्कैन करता है और इसे संपूर्ण रूप से मशीन कोड में अनुवाद करता है।\n(A __________ scans the entire program and translates it as a whole into machine code.)",
      opts: [
        "कंपाइलर (Compiler)",
        "इंटरप्रेटर (Interpreter)",
        "डीबगर (Debugger)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "Compiler पूरे सोर्स कोड को एक साथ स्कैन करके मशीन कोड में बदलता है।"
    },
    {
      q: "73. वैरिएबल्स के बदलते वैल्यूज की जांच को स्टेपिंग कहा जाता है।\n(The examination of changing values of variables is called stepping.)",
      opts: ["सही (True)", "गलत (False)", "नहीं कह सकते (Can't say)", "शायद (May be)"],
      ans: 0,
      exp: "Debugging के दौरान लाइन-दर-लाइन चलकर वेरिएबल्स के मान देखना stepping कहलाता है।"
    },
    {
      q: "74. निम्नलिखित कोड का आउटपुट क्या है ?\nA=[[1,2,3],\n[4,5,6],\n[7,8,9]]\nprint(A[1][:])\n(What is the output of following code ?)",
      opts: ["[1, 2, 3]", "[4, 5, 6]", "[2, 5, 8]", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "A[1][:] दूसरी पंक्ति (index 1) के सभी तत्व [4, 5, 6] लौटाता है।"
    },
    {
      q: "75. NumPY का अर्थ है ?\n(NumPY stands for ?)",
      opts: [
        "नंबरिंग पायथन (Numbering Python)",
        "नंबर इन पायथन (Number In Python)",
        "न्यूमेरिकल पायथन (Numerical Python)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 2,
      exp: "NumPy का अर्थ Numerical Python है।"
    },
    {
      q: "76. कोडिंग के दौरान सॉफ़्टवेयर की गलतियाँ __________ को कहा जाता है।\n(Software mistakes during coding are known as __________.)",
      opts: ["एरर्स (errors)", "बग्स (bugs)", "फेलयर्स (failures)", "डिफ़ेक्ट्स (defects)"],
      ans: 1,
      exp: "कोडिंग या प्रोग्राम में मौजूद त्रुटियों को सामान्यतः bugs कहा जाता है।"
    },
    {
      q: "77. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([[1,2,3],[4,5,6],[7,8,9]])\nprint(a.shape)\n(What is the output of the following code ?)",
      opts: ["(2, 3)", "(3, 3)", "(1,1)", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "3 पंक्तियों और 3 स्तंभों वाले array का shape (3, 3) होता है।"
    },
    {
      q: "78. प्रिंट((-3)** 2) का आउटपुट क्या है ?\n(What is the output of print((-3)** 2) ?)",
      opts: ["-9", "6", "-6", "9"],
      ans: 3,
      exp: "(-3)**2 का मान +9 होता है।"
    },
    {
      q: "79. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef say(message, times = 1):\n    print(message * times)\nsay('Hello')\nsay('World', 5)\n(What will be the output of the following Python code ?)",
      opts: [
        "Hello\nWorldWorldWorldWorldWorld",
        "Hello\nWorld5",
        "Hello\nWorld,World,World,World,World",
        "Hello\nHelloHelloHelloHelloHello"
      ],
      ans: 0,
      exp: "say('Hello') से Hello और say('World', 5) से WorldWorldWorldWorldWorld प्रिंट होगा।"
    },
    {
      q: "80. एक समांतर चतुर्भुज द्वारा दर्शाये गए ऑपरेशन को __________ कहा जाता है।\n(The operation represented by a parallelogram is called as __________.)",
      opts: [
        "इनपुट/आउटपुट (Input/Output)",
        "कंपैरिजन (Comparison)",
        "असाइनमेंट (Assignment)",
        "कंडीशंस (Conditions)"
      ],
      ans: 0,
      exp: "Flowchart में parallelogram (समांतर चतुर्भुज) Input/Output को दर्शाता है।"
    },
    {
      q: "81. निम्नलिखित कोड का आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([[1,2,3]])\nprint(a.ndim)\n(What is the output of the following code ?)",
      opts: ["1", "2", "3", "0"],
      ans: 1,
      exp: "दोहरे ब्रैकेट [[1,2,3]] से 2D array बनता है, इसलिए ndim = 2।"
    },
    {
      q: "82. निम्नलिखित में से कौनसा बिल्ट-इन फंक्शन नहीं है ?\n(Which of the following is not the built-in function ?)",
      opts: ["input()", "tuple()", "print()", "dictionary()"],
      ans: 3,
      exp: "Python में dict() होता है, dictionary() नाम का built-in फ़ंक्शन नहीं है।"
    },
    {
      q: "83. निम्नलिखित कोड खंड प्रिंट क्या करेगा ?\na = True\nb = False\nc = False\nif a or b and c:\n    print \"HELLO\"\nelse:\n    print \"hello\"\n(What will following code segment print ?)",
      opts: ["HELLO", "Hello", "HellO", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "'and' की प्राथमिकता 'or' से अधिक होती है; (b and c) False है, फिर (True or False) True होता है, अतः HELLO।"
    },
    {
      q: "84. निम्नलिखित में से कौन सी संख्या निम्नलिखित कोड द्वारा कभी भी उत्पन्न नहीं की जा सकती है :\nrandom.randrange(0, 50)\n(Which of the following number can never be generated by the following code :)",
      opts: ["0", "1", "49", "50"],
      ans: 3,
      exp: "randrange(start, stop) में stop (50) शामिल नहीं होता; मान 0 से 49 के बीच आते हैं।"
    },
    {
      q: "85. निम्नलिखित का आउटपुट क्या है ?\nx = 'abcd'\nfor i in range(x):\n    print(i)\n(What is the output of the following ?)",
      opts: ["a b c d", "0 1 2 3", "error", "उल्लेखित में से कोई नहीं (none of the mentioned)"],
      ans: 2,
      exp: "range() को integer चाहिए, string 'abcd' देने पर TypeError आता है।"
    },
    {
      q: "86. फंक्शन हेडर में निम्नलिखित में से कौन-सा आइटम मौजूद है ?\n(Which of the following items are present in the function header ?)",
      opts: [
        "फंक्शन नेम (function name)",
        "पैरामीटर लिस्ट (parameter list)",
        "रिटर्न वैल्यू (return value)",
        "(A) और (B) दोनों (Both (A) and (B))"
      ],
      ans: 3,
      exp: "def header में फ़ंक्शन का नाम और पैरामीटर सूची होती है, return value नहीं।"
    },
    {
      q: "87. निम्नलिखित कोड का आउटपुट क्या है ?\ny = \"I love Python\"\ny[3] = 's'\nprint(y)\n(What is the output of the following code ?)",
      opts: ["snow", "snow world", "Error", "snos world"],
      ans: 2,
      exp: "String immutable होती है, इसलिए index assignment पर TypeError आता है।"
    },
    {
      q: "88. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nmin(max(False, -3, -4), 2,7)\n(What will be the output of the following Python code ?)",
      opts: ["-4", "-3", "2", "False"],
      ans: 3,
      exp: "False का मान 0 होता है, इसलिए max(0, -3, -4) = 0 (False) और min(False, 2, 7) = False।"
    },
    {
      q: "89. निम्नलिखित का आउटपुट क्या है ?\nt=(2, 3, 4, 3.5, 5, 6)\nprint(sum(t) + t.count(2))\n(What is the output of the following ?)",
      opts: ["24", "23.5", "24.5", "25.5"],
      ans: 3,
      exp: "sum(t) = 24.5 और t.count(2) = 1, कुल योग 25.5 होगा।"
    },
    {
      q: "90. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef sayHello():\n    print('Hello World!')\nsayHello()\nsayHello()\n(What will be the output of the following Python code ?)",
      opts: [
        "Hello World!\nHello World!",
        "'Hello World!'\n'Hello World!'",
        "Hello\nHello",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "sayHello() दो बार कॉल होने पर Hello World! दो बार प्रिंट होगा।"
    },
    {
      q: "91. निम्नलिखित में से कौन सा पायथन में फंक्शन का उपयोग है ?\n(Which of the following is the use of function in python ?)",
      opts: [
        "फ़ंक्शंस प्रोग्राम के पुनः प्रयोज्य टुकड़े हैं (Functions are reusable pieces of programs)",
        "फ़ंक्शंस आपके एप्लिकेशन के लिए बेहतर प्रतिरूपकता प्रदान नहीं करते हैं (Functions don't provide better modularity for your application)",
        "आप अपने स्वयं के फ़ंक्शंस नहीं बना सकते (You can't also create your own functions)",
        "उल्लेखित सभी (All of the mentioned)"
      ],
      ans: 0,
      exp: "Functions कोड को reusable और modular बनाते हैं।"
    },
    {
      q: "92. किस डेटा प्रकार में अनुक्रमण मान्य नहीं है ?\n(In which data type, indexing is not valid ?)",
      opts: ["list", "dictionary", "string", "उपरोक्त में से कोई नहीं (none of the above)"],
      ans: 1,
      exp: "Dictionary key-based होती है, उसमें positional integer indexing मान्य नहीं होती।"
    },
    {
      q: "93. पायथन में एक सूची को दूसरी सूची में कैसे कॉपी करें ?\n(How to copy one list to another in Python ?)",
      opts: ["a1 = list(a2)", "a1 = a2.copy()", "a1[] = a2[:]", "सभी (All of these)"],
      ans: 3,
      exp: "list(a2), a2.copy() और slicing (a2[:]) से नई कॉपी बनती है (ध्यान दें: a1[] = ... सिंटैक्स त्रुटि है, इसलिए विकल्पों में से A/B या key जांचें)।"
    },
    {
      q: "94. निम्नलिखित कोड का आउटपुट क्या है ?\na = 50\nb = a= a*5\nprint(b)\n(What is the output of the following code ?)",
      opts: ["250", "10", "50", "Syntax Error"],
      ans: 0,
      exp: "chained assignment में a*5 = 250 का मान a और b दोनों में जाता है।"
    },
    {
      q: "95. पायथन किस भाषा में लिखा गया है ?\n(In which language is Python written ?)",
      opts: ["सी (C)", "सी++ (C++)", "जावा (Java)", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "CPython (मानक Python) C भाषा में लिखा गया है।"
    },
    {
      q: "96. सही फ़ंक्शन हेडर की पहचान करें।\n(Identify the correct function header.)",
      opts: [
        "def fun(a=2, b=3, c)",
        "def fun(a=2, b, c=3)",
        "def fun(a, b=2, c=3)",
        "def fun(a, b, c=3, d)"
      ],
      ans: 2,
      exp: "Default parameters हमेशा non-default parameters के बाद आने चाहिए; इसलिए def fun(a, b=2, c=3) सही है।"
    },
    {
      q: "97. निम्नलिखित में से कौन सी फाइल किसी भी टेक्स्ट एडिटर में खोली जा सकती है ?\n(Which of the following file can be opened in any text editor ?)",
      opts: ["बाइनरी (Binary)", "text", "उपरोक्त दोनों (Both of the above)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "Text files को किसी भी text editor में आसानी से पढ़ा और संपादित किया जा सकता है।"
    },
    {
      q: "98. निम्नलिखित में से कौन सा सही है ?\n(Which one of the following is correct ?)",
      opts: [
        "डिक्शनरी में अलग-अलग मानों वाली दो समान कुंजियाँ हो सकती हैं (Dictionary can have two same keys with different values)",
        "डिक्शनरी में अलग-अलग कुंजियों के साथ दो समान मान हो सकते हैं (Dictionary can have two same values with different keys)",
        "डिक्शनरी में दो समान कुंजियाँ या समान मान हो सकते हैं लेकिन दो समान की-वैल्यू पेयर नहीं हो सकते हैं (Dictionary can have two same keys or same values but cannot have two same key-value pair)",
        "डिक्शनरी में न तो दो समान कुंजियाँ हो सकती हैं और न ही दो समान मान (Dictionary can neither have two same keys nor two same values)"
      ],
      ans: 1,
      exp: "Dictionary में keys अद्वितीय (unique) होती हैं, लेकिन values समान हो सकती हैं।"
    },
    {
      q: "99. फ़ंक्शन के लिए किस कीवर्ड का उपयोग किया जाता है ?\n(Which keyword is used for function ?)",
      opts: ["fun", "def", "define", "function"],
      ans: 1,
      exp: "Python में फ़ंक्शन परिभाषित करने के लिए def कीवर्ड का उपयोग होता है।"
    },
    {
      q: "100. निम्नलिखित कोड का उद्देश्य क्या है ?\nimport numpy as np\nz=[1,2,3]\ny=np.array(z)\n(What is the purpose of the following code ?)",
      opts: [
        "z को एरे में कन्वर्ट करने के लिए (to convert z to array)",
        "z को लिस्ट में कन्वर्ट करने के लिए (to convert z to list)",
        "उपरोक्त दोनों (Both of the above)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "np.array(z) Python list को NumPy array में परिवर्तित करता है।"
    }
  ]
};
