// M3-R5 Chapter-wise Question Bank (From Book Exercises)
window.M3_CHAPTERS = [
    {
        id: "m3_ch1",
        name: "Ch 1: Intro to Programming & Flowchart",
        timeMin: 15,
        questions: [
            { q: "1. कंप्यूटर सिस्टम का मस्तिष्क (Brain of Computer) किसे कहा जाता है?", opts: ["RAM", "CPU", "ROM", "Control Unit"], ans: 1 },
            { q: "2. निम्न में से कौन CPU का भाग नहीं है?", opts: ["CU", "ALU", "CD", "None of these"], ans: 2 },
            { q: "3. ALU का अर्थ क्या है?", opts: ["Algebraic Logic Unit", "Arithmetic Logic Unit", "Algebraic Logarithmic Unit", "Arithmetic Logarithmic Unit"], ans: 1 },
            { q: "4. HLL (High Level Language) को मशीनी भाषा में बदलने की प्रक्रिया क्या कहलाती है?", opts: ["Diagnosis", "Compilation", "Debugging", "None of these"], ans: 1 },
            { q: "5. प्रोग्राम से Error हटाने की प्रक्रिया को क्या कहते हैं?", opts: ["Recording", "Reporting", "Debugging", "Sorting"], ans: 2 },
            { q: "6. असेंबली भाषा को मशीनी भाषा में बदलने के लिए किस अनुवादक का उपयोग होता है?", opts: ["Compiler", "Interpreter", "Assembler", "None of these"], ans: 2 },
            { q: "7. फ्लोचार्ट में Start और Stop को दर्शाने के लिए किस सिंबल का उपयोग होता है?", opts: ["Oval (अंडाकार)", "Rectangle (आयत)", "Arrow (तीर)", "Diamond (डायमंड)"], ans: 0 },
            { q: "8. फ्लोचार्ट में कंडीशन (Decision) टेस्ट करने के लिए किस बॉक्स का प्रयोग होता है?", opts: ["Terminal", "Process", "Input/Output", "Diamond / Decision"], ans: 3 },
            { q: "9. फ्लोचार्ट में Input/Output ऑपरेशन के लिए किस आकार का बॉक्स उपयोग होता है?", opts: ["Rectangle", "Parallelogram (समांतर चतुर्भुज)", "Circle", "Diamond"], ans: 1 },
            { q: "10. एक विस्तृत फ्लोचार्ट (Detailed Flowchart) को क्या कहा जाता है?", opts: ["Micro", "Union", "Macro", "Stack"], ans: 0 },
            { q: "11. फ्लोचार्ट में दो ब्लॉकों को जोड़ने के लिए कनेक्टर (Connector) का आकार क्या होता है?", opts: ["Circle (सर्किल)", "Parallelogram", "Diamond", "Rectangle"], ans: 0 },
            { q: "12. किसी समस्या को चरणबद्ध तरीके से हल करने का तरीका क्या कहलाता है?", opts: ["Design", "Planning", "Algorithm", "Execution"], ans: 2 }
        ]
    },
    {
        id: "m3_ch2",
        name: "Ch 2: Python Fundamentals & Operators",
        timeMin: 15,
        questions: [
            { q: "1. Python भाषा को किसने विकसित किया था?", opts: ["Bill Gates", "Guido van Rossum", "Dennis Ritchie", "James Gosling"], ans: 1 },
            { q: "2. Python प्रोग्राम फाइल का सही एक्सटेंशन क्या है?", opts: [".pym", ".pyth", ".py", ".python"], ans: 2 },
            { q: "3. Python किस भाषा में लिखा गया है?", opts: ["Java", "C", "PHP", "All of the above"], ans: 1 },
            { q: "4. Python में सिंगल लाइन कमेंट के लिए किस सिंबल का उपयोग होता है?", opts: ["//", "#", "/*", "--"], ans: 1 },
            { q: "5. Python में कोड के ब्लॉक को परिभाषित करने के लिए किसका उपयोग होता है?", opts: ["try", "Brackets {}", "Indentation", "Catch"], ans: 2 },
            { q: "6. निम्न में से कौन Python का कीवर्ड नहीं है?", opts: ["eval", "nonlocal", "assert", "finally"], ans: 0 },
            { q: "7. निम्न में से कौन वैलिड आइडेंटिफायर (Identifier) नहीं है?", opts: ["student", "s12", "123", "_123"], ans: 2 },
            { q: "8. 'print(36 / 4)' का आउटपुट क्या होगा?", opts: ["9", "4", "9.0", "4.0"], ans: 2 },
            { q: "9. 'print(7 // 2)' और 'print(-7 // 2)' का आउटपुट क्या होगा?", opts: ["3, -3", "4, -4", "3, -4", "3, 3"], ans: 2 },
            { q: "10. 'print(5 * (2 // 3))' का आउटपुट क्या होगा?", opts: ["3", "3.3", "0", "Error"], ans: 2 },
            { q: "11. k की पॉवर l करने के लिए कौन-सा ऑपरेटर सही है?", opts: ["k ^ l", "k ** l", "k ^^ l", "k ^* l"], ans: 1 },
            { q: "12. x = 4 के लिए 'print(x << 2)' का आउटपुट क्या होगा?", opts: ["4", "16", "6", "2"], ans: 1 }
        ]
    },
    {
        id: "m3_ch3",
        name: "Ch 3: Control Statements (If-Else & Loops)",
        timeMin: 15,
        questions: [
            { q: "1. Python में 'pass' स्टेटमेंट का उपयोग कब होता है?", opts: ["लूप रोकने के लिए", "जब कोड निष्पादित न करना हो (Empty Block)", "लूप स्किप करने के लिए", "इनमें से कोई नहीं"], ans: 1 },
            { q: "2. करेंट लूप को तुरंत समाप्त करने (Terminate) के लिए कौन-सा स्टेटमेंट है?", opts: ["break", "pass", "continue", "stop"], ans: 0 },
            { q: "3. 'range(4)' का आउटपुट प्रिंट करने पर क्या दिखता है?", opts: ["0,1,2,3", "[0,1,2,3]", "range(0, 4)", "(0,1,2,3)"], ans: 2 },
            { q: "4. 'if a < b:' के बाद कंडीशन खत्म होने पर कौन-सा चिह्न लगता है?", opts: [";", ":", ",", "."], ans: 1 },
            { q: "5. निम्नलिखित कोड का आउटपुट क्या होगा?\nn = 5\nwhile n > 0:\n  n -= 1\n  if n == 2: continue\n  print(n)", opts: ["5 4 3 1 0", "4 3 1 0", "4 3 2", "None"], ans: 1 },
            { q: "6. निम्नलिखित कोड का आउटपुट क्या होगा?\nfor i in range(1, 6):\n  print(i, end='')\n  if i == 3: break", opts: ["12", "123", "1234", "12345"], ans: 1 },
            { q: "7. निम्नलिखित कोड का आउटपुट क्या होगा?\nx = 123\nfor i in x:\n  print(i)", opts: ["1 2 3", "123", "Error", "None of these"], ans: 2 },
            { q: "8. 'a = 10; b = 20; a, b = b, a' के बाद 'a' का मान क्या होगा?", opts: ["20", "10", "30", "0"], ans: 0 }
        ]
    },
    {
        id: "m3_ch4",
        name: "Ch 4: List, Tuple, Dictionary & Set",
        timeMin: 15,
        questions: [
            { q: "1. Python में निम्न में से कौन-सा डेटा टाइप Immutable (अपरिवर्तनीय) है?", opts: ["List", "Set", "Tuple", "Dict"], ans: 2 },
            { q: "2. किस डेटा टाइप में डुप्लिकेट आइटम की अनुमति नहीं है?", opts: ["List", "Dictionary", "Set", "None"], ans: 2 },
            { q: "3. खाली लिस्ट (Empty List) बनाने का सही तरीका क्या है?", opts: ["list = ()", "list.null", "null.list", "list = []"], ans: 3 },
            { q: "4. list1 में एक एलिमेंट 5 जोड़ने के लिए कौन-सा फंक्शन उपयोग होता है?", opts: ["list1.sum(5)", "list1.add(5)", "list1.append(5)", "list1.addelement(5)"], ans: 2 },
            { q: "5. मान लीजिए q = [3, 4, 5, 20, 5], तो q.pop(1) के बाद q क्या होगा?", opts: ["[3, 4, 5, 20, 5]", "[3, 5, 20, 5]", "[4, 5, 20, 5]", "Error"], ans: 1 },
            { q: "6. 'list1 = [1, 3]; list2 = list1; list1[0] = 4; print(list2)' का आउटपुट?", opts: ["[1, 4]", "[1, 3, 4]", "[4, 3]", "[1, 3]"], ans: 2 },
            { q: "7. 'tuple1 = (5,1,7,6,2); tuple1.pop(2)' का आउटपुट क्या होगा?", opts: ["(5,1,6,2)", "(5,1,7,6)", "(5,1,7,6,2)", "Error"], ans: 3 },
            { q: "8. 'd1 = {\"abc\":5, \"def\":6}; print(d1[0])' का आउटपुट क्या होगा?", opts: ["abc", "5", "{\"abc\":5}", "Error"], ans: 3 },
            { q: "9. डिक्शनरी में key='tiger' को हटाने का सही सिंटैक्स क्या है?", opts: ["del dic[\"tiger\"]", "dic[\"tiger\"].delete()", "delete(dic[\"tiger\"])", "del(dic.[\"tiger\"])"], ans: 0 },
            { q: "10. 'a = set(\"abc\"); b = set(\"cdef\"); print(a & b)' का आउटपुट क्या होगा?", opts: ["{'c'}", "{'a','b','c','d','e','f'}", "{c}", "None"], ans: 0 },
            { q: "11. 'print(max([1,2,3,4], [4,5,6], [7]))' का आउटपुट क्या होगा?", opts: ["[4, 5, 6]", "[7]", "[1, 2, 3, 4]", "7"], ans: 1 },
            { q: "12. 'len([\"hello\", 2, 4, 6])' का आउटपुट क्या होगा?", opts: ["Error", "6", "4", "3"], ans: 2 }
        ]
    },
    {
        id: "m3_ch5",
        name: "Ch 5: Functions, Scope & Modules",
        timeMin: 15,
        questions: [
            { q: "1. Python में फंक्शन बनाने के लिए किस कीवर्ड का उपयोग होता है?", opts: ["func", "def", "function", "declare"], ans: 1 },
            { q: "2. एक फंक्शन जो स्वयं को कॉल करता है, क्या कहलाता है?", opts: ["Lambda Function", "Recursive Function", "Built-in Function", "None"], ans: 1 },
            { q: "3. रनटाइम पर अनाम (Anonymous) फंक्शन बनाने के लिए किसका उपयोग होता है?", opts: ["pi", "anonymous", "lambda", "def"], ans: 2 },
            { q: "4. किसी फंक्शन के बाहर परिभाषित वेरिएबल को क्या कहते हैं?", opts: ["Static Variable", "Global Variable", "Local Variable", "Automatic Variable"], ans: 1 },
            { q: "5. randint() फंक्शन का उपयोग करने के लिए कौन-सा मॉड्यूल इम्पोर्ट किया जाता है?", opts: ["random", "randrange", "math", "rand"], ans: 0 },
            { q: "6. पैकेज से सभी मॉड्यूल इम्पोर्ट करने के लिए सही स्टेटमेंट क्या है?", opts: ["from package import all", "from package import *", "from package include all", "from package include *"], ans: 1 },
            { q: "7. Python में 'LEGB' नियम में 'E' का अर्थ क्या है?", opts: ["Enclosing", "Extended", "External", "Extension"], ans: 0 },
            { q: "8. निम्न में से कौन Python का बिल्ट-इन फंक्शन है?", opts: ["factorial()", "print()", "seed()", "sqrt()"], ans: 1 },
            { q: "9. 'def func1(): return \"mnp\", 22' का रिटर्न टाइप क्या होगा?", opts: ["List", "Dictionary", "String", "Tuple"], ans: 3 },
            { q: "10. 'from math import pow; print(math.pow(2,3))' का आउटपुट?", opts: ["Nothing", "8", "Error (pow not found)", "Error, use print(pow(2,3))"], ans: 3 }
        ]
    },
    {
        id: "m3_ch6",
        name: "Ch 6: File Handling & Pickle Module",
        timeMin: 15,
        questions: [
            { q: "1. डेटा को स्थायी रूप से (Permanently) किसमें संग्रहित किया जाता है?", opts: ["Variable", "File", "RAM", "Register"], ans: 1 },
            { q: "2. 'f = open(\"Data.txt\", \"r\")' में 'f' क्या है?", opts: ["File Name", "File Handle", "File Mode", "None"], ans: 1 },
            { q: "3. readlines() मेथड क्या रिटर्न करता है?", opts: ["Dictionary", "String", "Tuple", "List"], ans: 3 },
            { q: "4. कौन-सा फंक्शन फाइल पॉइंटर की वर्तमान स्थिति (Current Position) बताता है?", opts: ["get()", "tell()", "seek()", "cur()"], ans: 1 },
            { q: "5. फाइल पॉइंटर को वर्तमान स्थिति से 10 बाइट पीछे ले जाने का सही स्टेटमेंट?", opts: ["f.seek(-10, 0)", "f.seek(10, 0)", "f.seek(-10, 1)", "None"], ans: 2 },
            { q: "6. बाइनरी मोड में डेटा राइट करने के लिए किस फंक्शन का उपयोग होता है?", opts: ["write()", "writelines()", "dump()", "pickle()"], ans: 2 },
            { q: "7. f.read(5) फाइल से क्या पढ़ेगा?", opts: ["5 Characters", "5 Words", "5 Lines", "None"], ans: 0 },
            { q: "8. यदि फाइल मौजूद नहीं है, तो कौन-सा मोड नई फाइल बनाता है?", opts: ["Write Mode ('w')", "Read Mode ('r')", "Append Mode ('a')", "Both (A) and (C)"], ans: 3 },
            { q: "9. 'f = open(\"test.txt\", \"w\"); f.write(345)' कौन-सा एरर देगा?", opts: ["Syntax Error", "Type Error", "String Error", "Run Time Error"], ans: 1 },
            { q: "10. निम्न में से कौन-सा एक अमान्य (Invalid) फाइल मोड है?", opts: ["a", "ar+", "r+", "w"], ans: 1 }
        ]
    },
    {
        id: "m3_ch7",
        name: "Ch 7: NumPy Basics & Arrays",
        timeMin: 15,
        questions: [
            { q: "1. NumPy का पूर्ण रूप क्या है?", opts: ["Numbering Python", "Number in Python", "Numerical Python", "Number for Python"], ans: 2 },
            { q: "2. NumPy में zeros() फंक्शन का उद्देश्य क्या है?", opts: ["सभी एलिमेंट 0 के साथ मैट्रिक्स बनाना", "डायगोनल एलिमेंट 0 करना", "पहली रो 0 करना", "इनमें से कोई नहीं"], ans: 0 },
            { q: "3. 'a = np.array([[1,2,3], [0,1,4], [11,22,33]]); print(a.size)' का आउटपुट?", opts: ["1", "3", "9", "4"], ans: 2 },
            { q: "4. 'a = np.array([[1,2,3], [4,5,6]]); print(a.shape)' का आउटपुट?", opts: ["(2, 3)", "(3, 2)", "(1, 1)", "None"], ans: 0 },
            { q: "5. 'y = np.array([[11,12,13,14], [32,33,34,35]]); print(y.ndim)' का आउटपुट?", opts: ["1", "2", "3", "0"], ans: 1 },
            { q: "6. 'a = np.array([1,2,3,4]); x = a.tolist()' में x का डेटा टाइप क्या है?", opts: ["int", "array", "tuple", "list"], ans: 3 },
            { q: "7. 'a = np.array([2,3,4,5]); print(a.dtype)' का आउटपुट क्या होगा?", opts: ["int32", "int", "float", "None"], ans: 0 },
            { q: "8. 'print(np.maximum([2,3,4], [1,5,2]))' का आउटपुट क्या होगा?", opts: ["[1 5 2]", "[1 5 4]", "[2 3 4]", "[2 5 4]"], ans: 3 },
            { q: "9. 'a = np.array([1,2,3,5,8]); a = a + 1; print(a[1])' का आउटपुट?", opts: ["0", "1", "2", "3"], ans: 3 },
            { q: "10. 'a = np.array([1,2,3,5,8]); b = np.array([0,3,4,2,1]); c = a+b; c = c*a; print(c[2])'?", opts: ["10", "21", "12", "28"], ans: 1 }
        ]
    }
];
