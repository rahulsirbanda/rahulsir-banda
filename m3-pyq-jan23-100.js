window.M3_PYQ_JAN23_100 = {
  name: "M3-R5 PYQ Jan 2023 (1-100 MCQs)",
  timeMin: 90,
  questions: [
    {
      q: "1. readlines() मेथड क्या रिटर्न करता है ?\n(What does readlines() method return ?)",
      opts: ["शब्दकोश (Dictionary)", "स्ट्रिंग (String)", "टपल (Tuple)", "लिस्ट (List)"],
      ans: 3,
      exp: "readlines() फ़ाइल की सभी पंक्तियों को पढ़कर एक List के रूप में रिटर्न करता है।"
    },
    {
      q: "2. f.read(5) एक फ़ाइल (file object is ‘f’) से __________ पढ़ेगा ?\n(f.read(5) will read __________ from a file (file object ‘f’).)",
      opts: ["5 वर्ण (5 characters)", "5 शब्द (5 words)", "5 पंक्तियाँ (5 lines)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 0,
      exp: "f.read(5) फ़ाइल से 5 characters/bytes पढ़ता है।"
    },
    {
      q: "3. पायथन __________ में लिखा गया है।\n(Python is written in __________.)",
      opts: ["जावा (Java)", "C", "PHP", "उपरोक्त सभी (All of the above)"],
      ans: 1,
      exp: "मानक Python (CPython) C भाषा में लिखा गया है।"
    },
    {
      q: "4. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nexample = “helle”\nexample.rfind(“e”)\n(What will be the output of the following Python code ?)",
      opts: ["1", "2", "4", "5"],
      ans: 2,
      exp: "rfind() दाईं ओर से (reverse) पहला मिलान खोजता है; 'helle' में अंतिम 'e' का इंडेक्स 4 है।"
    },
    {
      q: "5. निम्नलिखित पायथन कोड का वैल्यू क्या है ?\n>>>print(36 / 4)\n(What is the value of the following Python code ?)",
      opts: ["9", "4", "9.0", "4.0"],
      ans: 2,
      exp: "Python 3 में '/' (true division) हमेशा float रिटर्न करता है, इसलिए 9.0 आएगा।"
    },
    {
      q: "6. अन्य मॉड्यूल में किसी मॉड्यूल का उपयोग करने के लिए, आपको उस __________ स्टेटमेंट का उपयोग करके इम्पोर्ट करना होगा।\n(To use a module in another module, you must import it using an __________ statement.)",
      opts: ["import", "include", "(A) और (B) दोनों (both (A) and (B))", "उपरोक्त में से कोई नहीं (none of the above)"],
      ans: 0,
      exp: "Python में मॉड्यूल जोड़ने के लिए import स्टेटमेंट का उपयोग होता है।"
    },
    {
      q: "7. फ्लोचार्ट में दो संख्याओं का योग करने के लिए निम्नलिखित में से किस प्रतीक का प्रयोग किया जाता है ?\n(For performing the addition of two numbers, which of the following symbol in a flow chart are used ?)",
      opts: ["कण्ट्रोल फ्लो (Control flow)", "टर्मिनल (Terminal)", "प्रोसेसिंग (Processing)", "डिसिजन (Decision)"],
      ans: 2,
      exp: "गणितीय गणना/योग के लिए Processing (आयत) प्रतीक का उपयोग होता है।"
    },
    {
      q: "8. कंप्यूटर सिस्टम का मस्तिष्क __________ है।\n(The brain of computer system is __________.)",
      opts: ["रैम (RAM)", "सीपीयू (CPU)", "रोम (ROM)", "कण्ट्रोल यूनिट (Control Unit)"],
      ans: 1,
      exp: "CPU को कंप्यूटर सिस्टम का मस्तिष्क कहा जाता है।"
    },
    {
      q: "9. निम्न में से कौन फ़ाइल (file object ‘f’) की संपूर्ण सामग्री को पढ़ेगा ?\n(Which of the following will read entire content of file (file object ‘f’) ?)",
      opts: ["f.reads( )", "f.read( )", "f.read(all)", "f.read( * )"],
      ans: 1,
      exp: "बिना आर्ग्यूमेंट के f.read() पूरी फ़ाइल की सामग्री पढ़ता है।"
    },
    {
      q: "10. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef func(a, b=5, c=10):\n    print(‘a is’, a, ‘and b is’, b, ‘and c is’, c)\nfunc(13, 17)\nfunc(a=2, c=4)\nfunc(5,7,9)\n(What will be the output of the following Python code ?)",
      opts: [
        "a is 13 and b is 15 and c is 10\na is 2 and b is 5 and c is 4\na is 5 and b is 7 and c is 9",
        "a is 13 and b is 17 and c is 10\na is 2 and b is 4 and c is 4\na is 5 and b is 9 and c is 7",
        "a is 13 and b is 17 and c is 10\na is 2 and b is 5 and c is 4\na is 5 and b is 7 and c is 9",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 2,
      exp: "तीनों कॉल्स के मान क्रमशः (13,17,10), (2,5,4) और (5,7,9) होंगे।"
    },
    {
      q: "11. पायथन लैंग्वेज में, k को पॉवर l तक बढ़ाने के लिए निम्नलिखित में से कौन सा ऑपरेटर सही विकल्प है ?\n(In python language, which of the following operators is the correct option for raising k to the power l ?)",
      opts: ["k ^ l", "k**l", "k ^^ l", "k ^ *l"],
      ans: 1,
      exp: "Python में exponentiation (घात) के लिए ** ऑपरेटर का उपयोग होता है।"
    },
    {
      q: "12. एक __________ स्टेटमेंट का उपयोग तब किया जाता है जब कोई स्टेटमेंट वाक्यात्मक रूप में आवश्यक होता है लेकिन आप नहीं चाहते कि कोई कोड निष्पादित हो।\n(A __________ statement is used when a statement is required syntactically but you do not want any code to execute.)",
      opts: ["break", "pass", "continue", "इनमें से कोई नहीं (none of these)"],
      ans: 1,
      exp: "pass एक null/placeholder स्टेटमेंट है जो सिंटैक्स पूरा रखता है।"
    },
    {
      q: "13. सॉफ़्टवेयर के विकास के किस चरण में सॉफ़्टवेयर की गुणवत्ता का प्रलेखन किया जाता है ?\n(In which software development phase quality of software is documented ?)",
      opts: ["टेस्टिंग (Testing)", "डेलीवरी (Delivery)", "आइडिया (Idea)", "विकास (Development)"],
      ans: 0,
      exp: "Testing चरण में गुणवत्ता सत्यापन और उससे जुड़े रिकॉर्ड तैयार किए जाते हैं।"
    },
    {
      q: "14. पायथन में Numpy ऐरे में zeros() फ़ंक्शन का क्या उपयोग है ?\n(What is the use of the zeros() function in Numpy array in python ?)",
      opts: [
        "सभी एलिमेंट के साथ एक मैट्रिक्स 0 बनाने के लिए (To make a Matrix with all element 0)",
        "सभी डायगोनल एलिमेंट के साथ एक मैट्रिक्स 0 बनाने के लिए (To make a Matrix with all diagonal element 0)",
        "पहली पंक्ति के साथ एक मैट्रिक्स 0 बनाने के लिए (To make a Matrix with first row 0)",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "np.zeros() सभी तत्वों को 0 रखकर array/matrix बनाता है।"
    },
    {
      q: "15. निम्नलिखित कोड का आउटपुट क्या है ?\ndef s(n1):\n    print(n1)\n    n1 = n1 +2\nn2=4\ns(n2)\nprint(n2)\n(What is the output of the following code ?)",
      opts: ["6 4", "4 6", "4 4", "6 6"],
      ans: 2,
      exp: "फ़ंक्शन के अंदर 4 प्रिंट होता है, local n1 बदलने से बाहर n2 पर असर नहीं पड़ता, इसलिए 4 4।"
    },
    {
      q: "16. a=5, b=8 c=6 के लिए निम्नलिखित एल्गोरिथम का आउटपुट क्या होगा ?\nStep 1 : Start\nStep 2 : Declare variables a, b and c.\nStep 3 : Read variables a, b and c.\nStep 4 : If a < b\n    If a < c\n      Display a is the smallest number.\n    Else\n      Display c is the smallest number.\n  Else\n    If b < c\n      Display b is the smallest number.\n    Else\n      Display c is the smallest number.\nStep 5 : Stop\n(What will be the output of the following algorithm for a=5, b=8, c=6 ?)",
      opts: ["a सबसे छोटी संख्या है (a is the smallest number)", "b सबसे छोटी संख्या है (b is the smallest number)", "c सबसे छोटी संख्या है (c is the smallest number)", "stop"],
      ans: 0,
      exp: "5 < 8 और 5 < 6 दोनों सत्य हैं, इसलिए 'a is the smallest number' प्रिंट होगा।"
    },
    {
      q: "17. निम्नलिखित का आउटपुट क्या होगा ?\nprint(sum(1,2,3))\n(What will be the output of the following ?)",
      opts: ["Error", "6", "1", "3"],
      ans: 0,
      exp: "sum() पहला आर्ग्यूमेंट iterable लेता है; तीन अलग numbers देने पर TypeError आता है।"
    },
    {
      q: "18. निम्नलिखित में से किसमें डेटा स्थायी रूप से संग्रहित किया जाता है ?\n(In which of the following, data is stored permanently ?)",
      opts: ["वेरिएबल (Variable)", "फ़ाइल (File)", "उपरोक्त दोनों (Both of the above)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "Files सेकेंडरी स्टोरेज में डेटा को स्थायी रूप से रखती हैं।"
    },
    {
      q: "19. फ़्लो चार्ट के लिए कनेक्टर प्रतीक __________ है।\n(The connector symbol for flow chart is __________.)",
      opts: ["सर्किल (Circle)", "समान्तरचतुर्भुज (Parallelogram)", "डायमंड (Diamond)", "उपरोक्त सभी (All the above)"],
      ans: 0,
      exp: "Flowchart में On-page connector के लिए Circle का उपयोग होता है।"
    },
    {
      q: "20. फ़्लोचार्ट में दो ब्लॉकों को जोड़ने के लिए फ्लोलाइन के रूप में किस प्रतीक का उपयोग किया जाता है ?\n(Which symbol is used as a flowline to connect two blocks in a flow chart ?)",
      opts: ["एरो (arrow)", "सर्किल (circle)", "बॉक्स (box)", "समान्तरचतुर्भुज (parallelogram)"],
      ans: 0,
      exp: "दिशा व प्रवाह दिखाने के लिए Arrow (तीर) का प्रयोग होता है।"
    },
    {
      q: "21. निम्नलिखित कोड का आउटपुट क्या है ?\nimport numpy as np\na = np.array([1,2,3,5,8])\nb = np.array([0,3,4,2,1])\nc = a + b\nc = c*a\nprint (c[2])\n(What is the output of the following code ?)",
      opts: ["10", "21", "12", "28"],
      ans: 1,
      exp: "c[2] = (3 + 4) * 3 = 7 * 3 = 21।"
    },
    {
      q: "22. निम्नलिखित में से कौन सा मॉड्यूल का उपयोग करने का लाभ नहीं है ?\n(Which of the following is not an advantage of using modules ?)",
      opts: [
        "प्रोग्राम कोड के पुनः उपयोग का एक साधन प्रदान करता है (Provides a means of reuse of program code)",
        "कार्यों को विभाजित करने का एक साधन प्रदान करता है (Provides a means of dividing up tasks)",
        "प्रोग्राम के आकार को कम करने का एक साधन प्रदान करता है (Provides a means of reducing the size of the program)",
        "प्रोग्राम के अलग-अलग हिस्सों के परीक्षण का एक साधन प्रदान करता है (Provides a means of testing individual parts of the program)"
      ],
      ans: 2,
      exp: "Modules संरचना और reuse सुधारते हैं, लेकिन कुल कोड का आकार घटाना मुख्य उद्देश्य नहीं है।"
    },
    {
      q: "23. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ntuple1=(5,1,7,6,2)\ntuple1.pop(2)\nprint(tuple1)\n(What will be the output of the following Python code ?)",
      opts: ["(5,1,6,2)", "(5,1,7,6)", "(5,1,7,6,2)", "Error"],
      ans: 3,
      exp: "Tuple immutable है और उसमें pop() मेथड नहीं होता, इसलिए AttributeError आता है।"
    },
    {
      q: "24. NumPY का पूर्ण रूप है ?\n(NumPY stands for :)",
      opts: ["नंबरिंग पायथन (Numbering Python)", "नंबर इन पायथन (Number In Python)", "नुमेरिकल पायथन (Numerical Python)", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 2,
      exp: "NumPy का अर्थ Numerical Python है।"
    },
    {
      q: "25. __________ फ़ंक्शन फ़ाइल पॉइंटर की वर्तमान स्थिति प्रस्तुत करता है।\n(__________ function returns the current position of file pointer.)",
      opts: ["get()", "tell()", "seek()", "cur()"],
      ans: 1,
      exp: "f.tell() फ़ाइल पॉइंटर की वर्तमान बाइट स्थिति लौटाता है।"
    },
    {
      q: "26. रिकर्सिव फ़ंक्शन __________ है।\n(Recursive function is __________.)",
      opts: [
        "एक फ़ंक्शन जो स्वयं को कॉल करता है (A function that calls itself)",
        "एक फ़ंक्शन जो अन्य कार्यों को कॉल करता है (A function that calls other functions)",
        "(A) और (B) दोनों (Both (A) and (B))",
        "उपरोक्त में से कोई नहीं (None of the above)"
      ],
      ans: 0,
      exp: "जो फ़ंक्शन अपने ही भीतर स्वयं को कॉल करे, वह recursive function कहलाता है।"
    },
    {
      q: "27. निम्नलिखित में से कौन सी डिक्लेरेशन गलत है ?\n(Which of the following declarations is incorrect ?)",
      opts: ["_x = 2", "x = 3", "__xyz__ = 5", "इनमें से कोई नहीं (None of these)"],
      ans: 3,
      exp: "तीनों वैध variable assignments हैं।"
    },
    {
      q: "28. निम्नलिखित कोड स्निपेट का आउटपुट क्या होगा ?\nprint([i.lower() for i in “HELLO”])\n(What is the output of the following code snippet ?)",
      opts: ["hello", "[‘h’, ‘e’, ‘l’, ‘l’, ‘o’]", "hel", "HELLO"],
      ans: 1,
      exp: "List comprehension प्रत्येक अक्षर को lowercase करके ['h', 'e', 'l', 'l', 'o'] लौटाता है।"
    },
    {
      q: "29. निम्नलिखित का आउटपुट क्या है ?\nn=5\nwhile n>0:\n    n-=1\n    if n==2:\n        continue\n    print(n)\n(What is the output of the following ?)",
      opts: ["5 4 3 1 0", "4 3 1 0", "4 3 2", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "n घटकर 4, 3, 2, 1, 0 होता है; 2 पर continue होने से 4 3 1 0 प्रिंट होता है।"
    },
    {
      q: "30. यदि फ़ाइल मौजूद नहीं है तो कौन सा मोड एक नई फ़ाइल बनाता है ?\n(Which mode creates a new file if the file does not exist ?)",
      opts: ["राइट मोड (write mode)", "रीड मोड (read mode)", "अपेण्ड मोड (append mode)", "(A) और (C) दोनों (Both (A) and (C))"],
      ans: 3,
      exp: "Write ('w') और Append ('a') दोनों मोड फ़ाइल न होने पर नई फ़ाइल बनाते हैं।"
    },
    {
      q: "31. निम्नलिखित कोड का आउटपुट क्या है ?\na = np.array([[1,2,3],[4,5,6]])\nprint(a.shape)\n(What is the output of the following code ?)",
      opts: ["(2, 3)", "(3, 2)", "(1, 1)", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "2 पंक्तियों और 3 स्तंभों वाले array का shape (2, 3) होता है।"
    },
    {
      q: "32. निम्नलिखित पायथन कोड का आउटपुट क्या है ?\n>>>print(5*(2//3))\n(What is the output of following Python code ?)",
      opts: ["3", "3.3", "0", "error"],
      ans: 2,
      exp: "2 // 3 = 0 होता है, इसलिए 5 * 0 = 0।"
    },
    {
      q: "33. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nd1={“abc”:5,”def”:6,”ghi”:7}\n    print(d1[0])\n(What will be the output of the following Python code ?)",
      opts: ["abc", "5", "{“abc”:5}", "Error"],
      ans: 3,
      exp: "Dictionary में 0 नाम की key नहीं है, इसलिए KeyError आता है।"
    },
    {
      q: "34. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\nary = np.array([1,2,3,5,8])\nary = ary + 1\nprint (ary[1])\n(What will be output for the following code ?)",
      opts: ["0", "1", "2", "3"],
      ans: 3,
      exp: "ary + 1 के बाद ary[1] का मान 2 + 1 = 3 हो जाता है।"
    },
    {
      q: "35. निम्नलिखित में से कौन शब्दकोश में key=tiger के लिए की-वैल्यू पेयर को डिलीट करेगा ?\ndic={“lion”:”wild”,”tiger”:”wild”,”cat”:”domestic”,”dog”.”domestic”}\n(Which of the following will delete key-value pair for key=\"tiger\" in dictionary ?)",
      opts: ["del dic[\"tiger\"]", "dic[\"tiger\"].delete()", "delete(dic[\"tiger\"])", "del(dic[\"tiger\"])"],
      ans: 0,
      exp: "Dictionary से key हटाने के लिए del dic[\"tiger\"] का उपयोग होता है।"
    },
    {
      q: "36. निम्नलिखित कोड स्निपेट का आउटपुट क्या होगा ?\nd = {3, 4, 5}\nfor k in d:\n    print(k)\n(What will be the output of the following code snippet ?)",
      opts: ["{3, 4, 5} {3, 4, 5} {3, 4, 5}", "3 4 5", "Syntax Error", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "Set पर लूप चलाने से उसके तत्व 3, 4, 5 प्रिंट होते हैं।"
    },
    {
      q: "37. x का डेटाटाइप क्या है ?\nimport numpy as np\na=np.array([1,2,3,4])\nx= a.tolist()\n(What is the datatype of x ?)",
      opts: ["int", "array", "tuple", "list"],
      ans: 3,
      exp: "tolist() NumPy array को Python list में बदलता है।"
    },
    {
      q: "38. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef display(b, n):\n    while n>0:\n        print(b, end=“”)\n        n=n-1\n    display(‘z’, 3)\n(What will be the output of the following Python code ?)",
      opts: ["zzz", "zz", "Infinite loop", "An exception is thrown"],
      ans: 0,
      exp: "display('z', 3) कॉल होने पर 'z' तीन बार (zzz) प्रिंट होगा।"
    },
    {
      q: "39. निम्नलिखित स्टेटमेंट में ‘f’ क्या है ?\nf=open(“Data.txt”, “r”)\n(What is ‘f’ in the following statement ?)",
      opts: ["फाइल का नाम (File Name)", "फाइल हैंडल (File Handle)", "फाइल का मोड (Mode of file)", "फाइल हैंडलिंग (File Handling)"],
      ans: 1,
      exp: "open() द्वारा लौटाया गया ऑब्जेक्ट file handle / file object होता है।"
    },
    {
      q: "40. लिस्ट 1 में एक एलिमेंट (5) जोड़ने के लिए फ़ंक्शन का उपयोग किया जाता है ?\n(Which function is used to add an element (5) in the list1 ?)",
      opts: ["list1.sum(5)", "list1.add(5)", "list1.append(5)", "list1.addelement(5)"],
      ans: 2,
      exp: "List के अंत में नया तत्व जोड़ने के लिए append() का उपयोग होता है।"
    },
    {
      q: "41. आउटपुट क्या होगा ?\nY=[2,5J,6]\nY.sort()\n(What will be the output of following ?)",
      opts: ["[2,6,5J]", "[5J,2,6]", "Error", "[6,5J,2]"],
      ans: 2,
      exp: "Complex number (5J) और int की सीधी तुलना पर sort() में TypeError आता है।"
    },
    {
      q: "42. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nlen([“hello”,2, 4, 6])\n(What will be the output of the following Python code ?)",
      opts: ["Error", "6", "4", "3"],
      ans: 2,
      exp: "लिस्ट में कुल 4 तत्व हैं, इसलिए len() 4 लौटाएगा।"
    },
    {
      q: "43. लूप के अंदर की सामग्री को __________ द्वारा अलग किया जाता है।\n(The contents inside the “for loop” are separated by :)",
      opts: ["कोलन (colon)", "कॉमा (comma)", "सेमीकोलन (semicolon)", "हाईपन (hyphen)"],
      ans: 0,
      exp: "for header के अंत में colon (:) लगाया जाता है।"
    },
    {
      q: "44. फ्लो चार्ट में पतंग/ डायमंड प्रतीक का उपयोग __________ के लिए किया जाता है\n(Kite/diamond symbol in flow chart is used for __________.)",
      opts: ["निष्पादन (Execution)", "डिसिजन (Decision)", "स्टेटमेंट (Statement)", "उपरोक्त सभी (All of the above)"],
      ans: 1,
      exp: "Diamond प्रतीक निर्णय (if/else condition) को दर्शाता है।"
    },
    {
      q: "45. फ़्लोचार्ट और एल्गोरिथम का उपयोग __________ के लिए किया जाता है।\n(Flow charts and Algorithms are used for __________.)",
      opts: ["बेहतर प्रोग्रामिंग (Better Programming)", "अनुकूलित कोडिंग (Optimized Coding)", "व्यवस्थित परीक्षण (Systematic testing)", "उपरोक्त सभी (All the above)"],
      ans: 3,
      exp: "ये लॉजिक स्पष्टता, कोडिंग और परीक्षण तीनों में सहायक हैं।"
    },
    {
      q: "46. पायथन के सन्दर्भ में सही विकल्प का चयन कीजिए।\n(Choose the correct option with respect to Python.)",
      opts: [
        "टुपल्स और लिस्ट्स दोनों अपरिवर्तनीय हैं (Both tuples and lists are immutable)",
        "टुपल्स अपरिवर्तनीय हैं जबकि लिस्ट्स परिवर्तनशील हैं (Tuples are immutable while lists are mutable)",
        "टुपल्स और लिस्ट्स दोनों परिवर्तनशील हैं (Both tuples and lists are mutable)",
        "टुपल्स परिवर्तनशील होते हैं जबकि लिस्ट्स अपरिवर्तनीय होती हैं (Tuples are mutable while lists are immutable)"
      ],
      ans: 1,
      exp: "Tuple immutable और List mutable होती है।"
    },
    {
      q: "47. किस प्रकार का डेटा है: arr = [(1, 1), (2, 2), (3, 3)] ?\n(What type of data is : arr = [(1, 1), (2, 2), (3, 3)] ?)",
      opts: ["टुपल्स की सूची (List of tuples)", "सूचियों के टुपल्स (Tuples of lists)", "टुपल्स की सरणी (Array of tuples)", "अमान्य प्रकार (Invalid type)"],
      ans: 0,
      exp: "यह tuples की एक Python list है।"
    },
    {
      q: "48. निम्नलिखित में से कौन एक नियंत्रण संरचना नहीं है ?\n(Which of the following is not a control structure ?)",
      opts: ["लूप (Loop)", "प्रोसेस (Process)", "डिसिजन (Decision)", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "Sequence, Selection/Decision और Iteration/Loop नियंत्रण संरचनाएं हैं।"
    },
    {
      q: "49. एक __________ सूचना को मानव पठनीय अर्थात ASCII या यूनिकोड वर्णों की एक स्ट्रीम के रूप में संग्रहित करती है।\n(A __________ stores information in the form of a stream of ASCII or unicode characters i.e. human readable.)",
      opts: ["टेक्स्ट फाइल (Text file)", "बाइनरी फाइल (Binary file)", "(A) और (B) दोनों (Both (A) and (B))", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "Text file मानव-पठनीय वर्णों के रूप में डेटा रखती है।"
    },
    {
      q: "50. पैकेज से सभी मॉड्यूल इम्पोर्ट करने के लिए कौन सा स्टेटमेंट सही है ?\n(Which statement is correct to import all modules from the package ?)",
      opts: ["from package import all", "from package import *", "from package include all", "from package include *"],
      ans: 1,
      exp: "पैकेज से सभी मॉड्यूल इम्पोर्ट करने के लिए 'from package import *' का उपयोग होता है।"
    },
    {
      q: "51. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([[1,2,3],[0,1,4]])\nprint (a.size)\n(What will be output for the following code ?)",
      opts: ["1", "5", "6", "4"],
      ans: 2,
      exp: "2×3 array में कुल 6 एलिमेंट्स हैं, इसलिए a.size = 6।"
    },
    {
      q: "52. निम्नलिखित स्टेटमेंट का आउटपुट क्या होगा ?\n>>>\"m\"+\"nl\"\n(What will be the output of following statement ?)",
      opts: ["‘m+nl’", "‘mnl’", "‘m nl’", "‘m’"],
      ans: 1,
      exp: "+ ऑपरेटर दो strings को जोड़कर 'mnl' बनाता है।"
    },
    {
      q: "53. फ्लोचार्ट में आउटपुट को निरूपित करने के लिए निम्नलिखित में से किस चिन्ह का प्रयोग किया जाता है ?\n(Which of the following symbols is used to represent output in a flow chart ?)",
      opts: ["वर्ग (Square)", "सर्किल (Circle)", "समान्तरचतुर्भुज (Parallelogram)", "त्रिकोण (Triangle)"],
      ans: 2,
      exp: "Flowchart में Input/Output को Parallelogram से दर्शाया जाता है।"
    },
    {
      q: "54. निम्नलिखित एक्सप्रेशन का आउटपुट क्या होगा ?\nx = 14\nprint(x>>2)\n(What will be the output of the following expression ?)",
      opts: ["14", "1", "3", "2"],
      ans: 2,
      exp: "14 (1110) को 2 बिट दाएं शिफ्ट करने पर 3 (11) प्राप्त होता है।"
    },
    {
      q: "55. निम्नलिखित में से कौन सा शब्द पायथन लैंग्वेज का कीवर्ड नहीं है ?\n(Which of the following words is not a keyword of python language ?)",
      opts: ["val", "raise", "try", "with"],
      ans: 0,
      exp: "raise, try और with Python keywords हैं; val कीवर्ड नहीं है।"
    },
    {
      q: "56. निम्नलिखित कोड का आउटपुट क्या है ?\nimport numpy as np\na = np.array([1,2,3])\nprint(a.ndim)\n(What is the output of the following code ?)",
      opts: ["1", "2", "3", "0"],
      ans: 0,
      exp: "1D array का ndim मान 1 होता है।"
    },
    {
      q: "57. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\n>>>list1 = [1, 3]\n>>>list2 = list1\n>>>list1[0] = 4\n>>>print(list2)\n(What will be the output of the following Python code ?)",
      opts: ["[1, 4]", "[1, 3, 4]", "[4, 3]", "[1, 3]"],
      ans: 2,
      exp: "list2 उसी लिस्ट का संदर्भ है, इसलिए list1[0]=4 करने पर list2 भी [4, 3] दिखेगा।"
    },
    {
      q: "58. कौन सा स्टेटमेंट फाइल पॉइंटर को वर्तमान स्थिति से 10 बाइट पीछे ले जाएगा।\n(Which statement will move file pointer 10 bytes backward from current position ?)",
      opts: ["f.seek(-10, 0)", "f.seek(10, 0)", "f.seek(-10, 1)", "उपरोक्त में से कोई नहीं (none of the above)"],
      ans: 2,
      exp: "whence=1 वर्तमान स्थिति से सापेक्ष मूवमेंट दर्शाता है।"
    },
    {
      q: "59. कौन सा स्टेटमेंट फ़ाइल (file object is ‘f’) से एक पंक्ति प्रस्तुत करेगा ?\n(Which statement will return one line from a file (file object is ‘f’) ?)",
      opts: ["f.readlines( )", "f.readline( )", "f.read( )", "f.line( )"],
      ans: 1,
      exp: "f.readline() फ़ाइल से एक पंक्ति पढ़ता है।"
    },
    {
      q: "60. निम्नलिखित में से कौन पायथन में एक मान्य अंकगणितीय ऑपरेटर है ?\n(Which of the following is a valid arithmetic operator in Python ?)",
      opts: ["//", "?", "<", "and"],
      ans: 0,
      exp: "// (floor division) अंकगणितीय ऑपरेटर है।"
    },
    {
      q: "61. निम्नलिखित कोड का आउटपुट क्या है ?\na = set(‘abc’)\nb = set(‘cdef’)\nprint(a&b)\n(What is the output of the following code ?)",
      opts: ["{‘c’}", "{‘a’,’b’,’c’,’d’,’e’,’f’}", "{c}", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "Intersection (&) दोनों सेट्स का उभयनिष्ठ तत्व {'c'} देता है।"
    },
    {
      q: "62. निम्नलिखित कोड सेगमेंट क्या प्रिंट करेगा ?\nif True or True:\n    if False and True or False:\n        print(‘A’)\n    elif False and False or True and True:\n        print(‘B’)\n    else:\n        print(‘C’)\nelse:\n    print(‘D’)\n(What will following code segment print ?)",
      opts: ["A", "B", "C", "D"],
      ans: 1,
      exp: "elif की शर्त सत्य होती है, इसलिए B प्रिंट होगा।"
    },
    {
      q: "63. निम्नलिखित का आउटपुट क्या है ?\nprint(max([1, 2, 3, 4], [4, 5, 6], [7]))\n(What is the output of the following ?)",
      opts: ["[4, 5, 6]", "[7]", "[1, 2, 3, 4]", "7"],
      ans: 1,
      exp: "तुलना में [7] अधिकतम है।"
    },
    {
      q: "64. बाइनरी फ़ाइल में सूचना किस प्रारूप में होती है ?\n(In which format Binary file contains information ?)",
      opts: [
        "क्विक रिस्पांस कोड (Quick response code)",
        "उसी प्रारूप में जिसमें डेटा को मेमोरी में रखा जाता है (Same format in which the data is held in memory)",
        "एएससीआईआई प्रारूप (ASCII format)",
        "यूनिकोड प्रारूप (Unicode format)"
      ],
      ans: 1,
      exp: "Binary file में डेटा मेमोरी के बाइनरी/ऑब्जेक्ट प्रारूप में रहता है।"
    },
    {
      q: "65. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nfrom math import *\nfloor(11.7)\n(What will be the output of the following Python code ?)",
      opts: ["12", "11", "11.0", "इनमें से कोई नहीं (None of these)"],
      ans: 1,
      exp: "floor(11.7) नीचे का पूर्णांक 11 देता है।"
    },
    {
      q: "66. __________ के समय सीक्वेंस लॉजिक का उपयोग नहीं किया जाएगा।\n(The sequence logic will not be used while __________.)",
      opts: [
        "दो संख्याओं को घटाने (Subtracting two numbers)",
        "दो डेटा मानों की तुलना करने (Comparing two data values)",
        "उपयोगकर्ता को आउटपुट प्रदान करने (Providing output to the user)",
        "दो नंबर जोड़ने (Adding two numbers)"
      ],
      ans: 1,
      exp: "तुलना के लिए decision/selection लॉजिक का उपयोग होता है।"
    },
    {
      q: "67. बाइनरी मोड में डेटा लिखने के लिए किस फ़ंक्शन का उपयोग किया जाता है ?\n(Which function is used to write data in binary mode ?)",
      opts: ["write", "writelines", "dump", "pickle"],
      ans: 2,
      exp: "pickle.dump() बाइनरी फ़ाइल में ऑब्जेक्ट लिखता है।"
    },
    {
      q: "68. जब हम किसी ऐसी फाइल को राइट मोड में खोलने की कोशिश करते हैं, जो मौजूद नहीं है, तो निम्न में से कौन सी एरर दिखाई देती है ?\n(Which of the following error is returned when we try to open a file in write mode which does not exist ?)",
      opts: ["File Found Error", "File Not Exist Error", "File Not Found Error", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 3,
      exp: "Write ('w') मोड फ़ाइल न होने पर नई फ़ाइल बना देता है।"
    },
    {
      q: "69. निम्नलिखित स्यूडोकोड का आउटपुट क्या होगा ?\nInteger a, b\n    Set a = 10, b = 5\n    a = a mod (a - 6)\n    b = b mod (b - 2)\n    Print a - b\n(What will be the output of the following pseudo code ?)",
      opts: ["4", "0", "1", "8"],
      ans: 1,
      exp: "a = 10 % 4 = 2 और b = 5 % 3 = 2, अतः a - b = 0।"
    },
    {
      q: "70. निम्नलिखित स्यूडोकोड का आउटपुट क्या होगा, जहाँ ANd ऑपरेशन का प्रतिनिधित्व करता है ?\nInteger a, b, c\nSet b = 5, a = 1\nc = a & b\nPrint c\n(What will be the output of the following pseudo code, where & represent ANd operation ?)",
      opts: ["1", "3", "5", "7"],
      ans: 0,
      exp: "1 (001) & 5 (101) = 1 (001)।"
    },
    {
      q: "71. निम्नलिखित का आउटपुट क्या है ?\nx=123\nfor i in x:\n    print(i)\n(What is the output of the following ?)",
      opts: ["1 2 3", "123", "Error", "इनमें से कोई नहीं (None of these)"],
      ans: 2,
      exp: "int iterable नहीं है, इसलिए TypeError आता है।"
    },
    {
      q: "72. निम्नलिखित में से कौन सा फंक्शन पाइथन में बिल्ट-इन फंक्शन है ?\n(Which of the following functions is a built-in function in python ?)",
      opts: ["factorial()", "print()", "seed()", "sqrt()"],
      ans: 1,
      exp: "print() built-in फ़ंक्शन है।"
    },
    {
      q: "73. निम्नलिखित कोड स्निपेट का आउटपुट क्या होगा ?\nnumbers = (4, 7, 19, 2, 89, 45, 72, 22)\nsorted_numbers = sorted(numbers)\nodd_numbers = [x for x in sorted_numbers if x % 2 != 0]\nprint(odd_numbers)\n(What will be the output of the following code snippet ?)",
      opts: [
        "[7, 19, 45, 89]",
        "[2, 4, 22, 72]",
        "[4, 7, 19, 2, 89, 45, 72, 22]",
        "[2, 4, 7, 19, 22, 45, 72, 89]"
      ],
      ans: 0,
      exp: "Sorted odd संख्याएं [7, 19, 45, 89] हैं।"
    },
    {
      q: "74. एक से अधिक डेवलपर को असाइन करने के लिए संरचित प्रोग्राम को __________ में खंडित किया जा सकता है।\n(Structured program can be broken into __________ to assign to more than one developer.)",
      opts: ["सेगमेंट्स (Segments)", "मॉड्यूल्स (Modules)", "यूनिट्स (Units)", "उपरोक्त सभी (All the above)"],
      ans: 1,
      exp: "संरचित प्रोग्राम को Modules में बाँटा जाता है।"
    },
    {
      q: "75. हार्डवेयर को चलाने के लिए निम्न में से कौन सा सॉफ़्टवेयर आवश्यक है ?\n(Which of the following software is required to run the hardware ?)",
      opts: ["टास्क मैनेजर (Task Manager)", "टास्क बार (Task Bar)", "प्रोग्राम मैनेजर (Program Manager)", "डिवाइस ड्राईवर (Device Driver)"],
      ans: 3,
      exp: "हार्डवेयर को चलाने के लिए Device Driver आवश्यक है।"
    },
    {
      q: "76. पायथन __________ नामक एक कंस्ट्रक्ट का उपयोग करते हुए, रनटाइम पर अनाम कार्यों के निर्माण को सपोर्ट करता है।\n(Python supports the creation of anonymous functions at runtime, using a construct called __________.)",
      opts: ["pi", "अनाम (anonymous)", "lambda", "उपरोक्त में से कोई नहीं (none of the above)"],
      ans: 2,
      exp: "Anonymous functions के लिए lambda का प्रयोग होता है।"
    },
    {
      q: "77. किसी फंक्शन के बाहर परिभाषित वेरिएबल को क्या कहते हैं ?\n(What is a variable defined outside a function referred to as ?)",
      opts: [
        "एक स्थिर वेरिएबल (A static variable)",
        "एक वैश्विक वेरिएबल (A global variable)",
        "एक स्थानीय वेरिएबल (A local variable)",
        "एक स्वचालित वेरिएबल (An automatic variable)"
      ],
      ans: 1,
      exp: "फ़ंक्शन के बाहर परिभाषित वेरिएबल global variable होता है।"
    },
    {
      q: "78. जब हम एपेंड मोड में फाइल खोलते हैं तो फाइल पॉइंटर फाइल के __________ पर होता है।\n(When we open file in append mode the file pointer is at the __________ of the file.)",
      opts: [
        "फ़ाइल के बीच में कहीं भी (anywhere in between the file)",
        "अंत (end)",
        "आरम्भ में (beginning)",
        "फ़ाइल की दूसरी पंक्ति (second line of the file)"
      ],
      ans: 1,
      exp: "Append ('a') मोड में पॉइंटर अंत (end) में रहता है।"
    },
    {
      q: "79. निम्नलिखित कोड का आउटपुट क्या है ?\nM=[‘b’ * x for x in range(4)]\nprint(M)\n(What is the output of the following code ?)",
      opts: ["[‘’, ‘b’, ‘bb’, ‘bbb’]", "[‘b’, ‘bb’, ‘bbb’, ‘bbbb’]", "[ ‘b’, ‘bb’, ‘bbb’]", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "x=0,1,2,3 के लिए ['', 'b', 'bb', 'bbb'] बनता है।"
    },
    {
      q: "80. निम्नलिखित कोड स्निपेट का आउटपुट क्या होगा ?\nfrom math import *\na = 2.19\nb = 3.999999\nc = -3.30\nprint(int(a), floor(b), ceil(c), fabs(c))\n(What will be the output of the following code snippet ?)",
      opts: ["2 3 -3 3.3", "3 4 -3 3", "2 3 -3 3", "2 3 -3 -3.3"],
      ans: 0,
      exp: "int(2.19)=2, floor(3.999999)=3, ceil(-3.30)=-3, fabs(-3.30)=3.3।"
    },
    {
      q: "81. पायथन लैंग्वेज में, निम्नलिखित में से किसे वेरिएबल के रूप में परिभाषित नहीं किया जा सकता है ?\n(In python language, which of the following cannot be defined as variable ?)",
      opts: ["_val", "val", "try", "_try_"],
      ans: 2,
      exp: "try आरक्षित कीवर्ड है, इसलिए वेरिएबल नाम नहीं हो सकता।"
    },
    {
      q: "82. fun1() की सही फ़ंक्शन डिक्लेरेशन चुनें ताकि हम निम्नलिखित दो फ़ंक्शन कॉल को सफलतापूर्वक निष्पादित कर सकें।\nfun1(25, 75, 55)\nfun1(10, 20)\n(Choose the correct function declaration of fun1() so that we can execute the following two function calls successfully.)",
      opts: ["def fun1(**kwargs)", "def fun1(args*)", "No, it is not possible in Python", "def fun1(*data)"],
      ans: 3,
      exp: "वेरिएबल संख्या में positional arguments के लिए *args/*data का उपयोग होता है।"
    },
    {
      q: "83. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nx = ‘abcd’\nfor i in x:\n    print(i.upper())\n(What will be the output of the following Python code ?)",
      opts: ["a B C D", "a b c d", "error", "A B C D"],
      ans: 3,
      exp: "A, B, C, D प्रिंट होगा।"
    },
    {
      q: "84. सूडो-कोड में पदानुक्रम को __________ द्वारा दिखाया जा सकता है।\n(Hierarchy in a pseudo-code can be shown by :)",
      opts: ["कर्ली ब्रेसेस (Curly Braces)", "राउंड ब्रैकेट (Round Brackets)", "आईडेंटेशन (Indentation)", "सेमीकोलन (Semicolon)"],
      ans: 2,
      exp: "Indentation से ब्लॉक व पदानुक्रम दिखता है।"
    },
    {
      q: "85. निम्नलिखित का आउटपुट क्या है ?\ny = ‘klmn’\nfor i in range(len(y)):\n    print(y)\n(What is the output of the following ?)",
      opts: ["klmn klmn klmn klmn", "k", "k k k k", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "'klmn' चार बार प्रिंट होगा।"
    },
    {
      q: "86. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\nfrom math import factorial\nprint(math.factorial(5))\n(What will be the output of the following Python code ?)",
      opts: [
        "120",
        "कुछ भी प्रिंट नहीं होगा (Nothing is printed)",
        "एरर, मेथड फ़ैक्टोरियल मैथ मोड्यूल मे एक्ससिस्ट नहीं करता (Error, method factorial doesn’t exist in math module)",
        "एरर, स्टेटमेंट होनी चाहिए: print(factorial(5)) (Error, the statement should be : print(factorial(5)))"
      ],
      ans: 3,
      exp: "math स्कोप में नहीं है, इसलिए NameError आएगा।"
    },
    {
      q: "87. एक विस्तृत फ़्लोचार्ट को __________ कहा जाता है।\n(A detailed flow chart is called as __________.)",
      opts: ["स्टैक (stack)", "मैक्रो (macro)", "माइक्रो (micro)", "यूनियन (union)"],
      ans: 2,
      exp: "विस्तृत फ़्लोचार्ट को Micro flowchart कहते हैं।"
    },
    {
      q: "88. एक स्ट्रिंग x=”hello” को देखते हुए x.count(‘l’) का आउटपुट क्या है ?\n(Given a string x=”hello” What is the output of x.count(‘l’) ?)",
      opts: ["2", "1", "0", "कोई नहीं (none)"],
      ans: 0,
      exp: "'hello' में 'l' दो बार आता है।"
    },
    {
      q: "89. निम्नलिखित पायथन कोड का आउटपुट क्या होगा ?\ndef power(x, y=2):\n    r=1\n    for i in range(y):\n        r=r*x\n    return r\nprint (power(3))\nprint (power(3,3))\n(What will be the output of the following Python code ?)",
      opts: ["212\n32", "9\n27", "567\n98", "उपरोक्त में से कोई नहीं (None of the above)"],
      ans: 1,
      exp: "power(3)=9 और power(3,3)=27।"
    },
    {
      q: "90. पायथन फाइल का सही एक्सटेंशन __________ है।\n(The correct extension of the Python file is __________.)",
      opts: [".py", ".pyth", ".python", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "Python फ़ाइलों का एक्सटेंशन .py है।"
    },
    {
      q: "91. एक एल्गोरिथम के सचित्र निरूपण को __________ कहा जाता है।\n(Pictorial representation of an algorithm is called as __________.)",
      opts: ["स्टेटमेंट (Statement)", "प्रोग्राम (Program)", "फ़्लोचार्ट (Flow chart)", "उपरोक्त सभी (All the above)"],
      ans: 2,
      exp: "एल्गोरिथम का सचित्र रूप Flowchart है।"
    },
    {
      q: "92. निम्नलिखित कोड के लिए आउटपुट क्या होगा ?\nimport numpy as np\na = np.array([1,2,3,5,8])\nprint (a.ndim)\n(What will be output for the following code ?)",
      opts: ["0", "1", "2", "3"],
      ans: 1,
      exp: "1D array का ndim 1 होता है।"
    },
    {
      q: "93. डिबगिंग सॉफ़्टवेयर में __________ को ठीक करने की प्रक्रिया है।\n(Debugging is the process of fixing a __________ in the software.)",
      opts: ["प्रक्रिया (procedure)", "कार्य (function)", "बग (bug)", "इनमें से कोई नहीं (None of these)"],
      ans: 2,
      exp: "Debugging से bugs ठीक किए जाते हैं।"
    },
    {
      q: "94. निम्नलिखित का आउटपुट क्या है ?\nm = 0\nwhile m < 5:\n    print(m)\n    m += 1\n    if m == 3:\n        break\n    else:\n        print(0)\nprint(0)\n(What is the output of the following ?)",
      opts: ["0 1 2 0", "0 1 2", "0 0 1 0 2", "error"],
      ans: 0,
      exp: "लूप और अंतिम print(0) से 0 1 2 0 क्रम मिलता है।"
    },
    {
      q: "95. निम्नलिखित कोड का आउटपुट क्या है ?\nimport numpy as np\na = np.array( [2, 3, 4, 5] )\nprint(a.dtype)\n(What will be output for the following code ?)",
      opts: ["int 32", "int", "float", "इनमें से कोई नहीं (None of these)"],
      ans: 0,
      exp: "Integer array का सामान्य dtype int32/int64 होता है।"
    },
    {
      q: "96. असेंबली भाषा को मशीनी भाषा में बदलने के लिए किस अनुवादक का उपयोग किया जाता है ?\n(Which translator is used to convert assembly language into machine language ?)",
      opts: ["कम्पाइलर (Compiler)", "इंटरप्रेटर (Interpreter)", "असेम्बलर (Assembler)", "इनमें से कोई नहीं (None of these)"],
      ans: 2,
      exp: "Assembly से machine code के लिए Assembler का प्रयोग होता है।"
    },
    {
      q: "97. निम्नलिखित में से कौन-सा एक अपरिवर्तनीय डेटा प्रकार है ?\n(Which one of the following is immutable data type ?)",
      opts: ["लिस्ट (list)", "सेट (set)", "tuple", "dict"],
      ans: 2,
      exp: "Tuple immutable डेटा प्रकार है।"
    },
    {
      q: "98. निम्नलिखित में से कौन सा एरर दिए गए कोड द्वारा प्रस्तुत किया जाता है:\n>>> f = open(“test.txt”,”w”)\n>>> f.write(345)\n(Which of the following error is returned by the given code ?)",
      opts: ["सिंटेक्स एरर (Syntax Error)", "टाइप एरर (Type Error)", "स्ट्रिंग एरर (String Error)", "रन टाइम एरर (Run Time Error)"],
      ans: 1,
      exp: "f.write() को str चाहिए, int (345) देने पर TypeError आता है।"
    },
    {
      q: "99. निम्नलिखित में से कौन से पायथन में मान्य स्ट्रिंग मैनिपुलेशन फ़ंक्शन हैं ?\n(Which of the following are valid string manipulation functions in Python ?)",
      opts: ["count()", "upper()", "strip()", "उपरोक्त सभी (All of the above)"],
      ans: 3,
      exp: "count(), upper() और strip() तीनों मान्य string methods हैं।"
    },
    {
      q: "100. पायथन लैंग्वेज में कोड के ब्लॉक को परिभाषित करने के लिए निम्नलिखित में से किसका उपयोग किया जाता है ?\n(Which of the following is used to define a block of code in Python language ?)",
      opts: ["try", "ब्रैकेट्स (Brackets)", "इंडेंटेशन (Indentation)", "कैच (Catch)"],
      ans: 2,
      exp: "Python में code blocks Indentation से परिभाषित होते हैं।"
    }
  ]
};
