// M3-R5 Chapter-wise Question Bank (From Book Exercises) (Bilingual: Hindi + English)
window.M3_CHAPTERS = [
    {
        id: "m3_ch1",
        name: "Ch 1: Intro to Programming & Flowchart",
        timeMin: 15,
        questions: [
            { q: "1. कंप्यूटर सिस्टम का मस्तिष्क (Brain of Computer) किसे कहा जाता है?\n(What is called the Brain of a Computer System?)", opts: ["RAM", "CPU", "ROM", "Control Unit"], ans: 1 },
            { q: "2. निम्न में से कौन CPU का भाग नहीं है?\n(Which of the following is NOT a part of CPU?)", opts: ["CU", "ALU", "CD", "None of these - इनमें से कोई नहीं"], ans: 2 },
            { q: "3. ALU का अर्थ क्या है?\n(What does ALU stand for?)", opts: ["Algebraic Logic Unit", "Arithmetic Logic Unit", "Algebraic Logarithmic Unit", "Arithmetic Logarithmic Unit"], ans: 1 },
            { q: "4. HLL (High Level Language) को मशीनी भाषा में बदलने की प्रक्रिया क्या कहलाती है?\n(What is the process of converting HLL into machine language called?)", opts: ["Diagnosis", "Compilation", "Debugging", "None of these - इनमें से कोई नहीं"], ans: 1 },
            { q: "5. प्रोग्राम से Error हटाने की प्रक्रिया को क्या कहते हैं?\n(What is the process of removing errors from a program called?)", opts: ["Recording", "Reporting", "Debugging", "Sorting"], ans: 2 },
            { q: "6. असेंबली भाषा को मशीनी भाषा में बदलने के लिए किस अनुवादक का उपयोग होता है?\n(Which translator is used to convert Assembly language into machine language?)", opts: ["Compiler", "Interpreter", "Assembler", "None of these - इनमें से कोई नहीं"], ans: 2 },
            { q: "7. फ्लोचार्ट में Start और Stop को दर्शाने के लिए किस सिंबल का उपयोग होता है?\n(Which symbol is used to represent Start and Stop in a flowchart?)", opts: ["Oval (अंडाकार)", "Rectangle (आयत)", "Arrow (तीर)", "Diamond (डायमंड)"], ans: 0 },
            { q: "8. फ्लोचार्ट में कंडीशन (Decision) टेस्ट करने के लिए किस बॉक्स का प्रयोग होता है?\n(Which box is used to test a condition (Decision) in a flowchart?)", opts: ["Terminal", "Process", "Input/Output", "Diamond / Decision"], ans: 3 },
            { q: "9. फ्लोचार्ट में Input/Output ऑपरेशन के लिए किस आकार का बॉक्स उपयोग होता है?\n(Which shaped box is used for Input/Output operations in a flowchart?)", opts: ["Rectangle", "Parallelogram (समांतर चतुर्भुज)", "Circle", "Diamond"], ans: 1 },
            { q: "10. एक विस्तृत फ्लोचार्ट (Detailed Flowchart) को क्या कहा जाता है?\n(What is a detailed flowchart called?)", opts: ["Micro", "Union", "Macro", "Stack"], ans: 0 },
            { q: "11. फ्लोचार्ट में दो ब्लॉकों को जोड़ने के लिए कनेक्टर (Connector) का आकार क्या होता है?\n(What is the shape of a connector used to join two blocks in a flowchart?)", opts: ["Circle (सर्किल)", "Parallelogram", "Diamond", "Rectangle"], ans: 0 },
            { q: "12. किसी समस्या को चरणबद्ध तरीके से हल करने का तरीका क्या कहलाता है?\n(What is the step-by-step method of solving a problem called?)", opts: ["Design", "Planning", "Algorithm", "Execution"], ans: 2 }
        ]
    },
    {
        id: "m3_ch2",
        name: "Ch 2: Python Fundamentals & Operators",
        timeMin: 15,
        questions: [
            { q: "13. Python भाषा को किसने विकसित किया था?\n(Who developed the Python language?)", opts: ["Bill Gates", "Guido van Rossum", "Dennis Ritchie", "James Gosling"], ans: 1 },
            { q: "14. Python प्रोग्राम फाइल का सही एक्सटेंशन क्या है?\n(What is the correct file extension of a Python program file?)", opts: [".pym", ".pyth", ".py", ".python"], ans: 2 },
            { q: "15. Python किस भाषा में लिखा गया है?\n(In which language is Python written?)", opts: ["Java", "C", "PHP", "All of the above - उपरोक्त सभी"], ans: 1 },
            { q: "16. Python में सिंगल लाइन कमेंट के लिए किस सिंबल का उपयोग होता है?\n(Which symbol is used for a single-line comment in Python?)", opts: ["//", "#", "/*", "--"], ans: 1 },
            { q: "17. Python में कोड के ब्लॉक को परिभाषित करने के लिए किसका उपयोग होता है?\n(What is used to define a block of code in Python?)", opts: ["try", "Brackets {}", "Indentation", "Catch"], ans: 2 },
            { q: "18. निम्न में से कौन Python का कीवर्ड नहीं है?\n(Which of the following is NOT a Python keyword?)", opts: ["eval", "nonlocal", "assert", "finally"], ans: 0 },
            { q: "19. निम्न में से कौन वैलिड आइडेंटिफायर (Identifier) नहीं है?\n(Which of the following is NOT a valid identifier?)", opts: ["student", "s12", "123", "_123"], ans: 2 },
            { q: "20. 'print(36 / 4)' का आउटपुट क्या होगा?\n(What will be the output of 'print(36 / 4)'?)", opts: ["9", "4", "9.0", "4.0"], ans: 2 },
            { q: "21. 'print(7 // 2)' और 'print(-7 // 2)' का आउटपुट क्या होगा?\n(What will be the output of 'print(7 // 2)' and 'print(-7 // 2)'?)", opts: ["3, -3", "4, -4", "3, -4", "3, 3"], ans: 2 },
            { q: "22. 'print(5 * (2 // 3))' का आउटपुट क्या होगा?\n(What will be the output of 'print(5 * (2 // 3))'?)", opts: ["3", "3.3", "0", "Error"], ans: 2 },
            { q: "23. k की पॉवर l करने के लिए कौन-सा ऑपरेटर सही है?\n(Which operator is correct for k raised to the power l?)", opts: ["k ^ l", "k ** l", "k ^^ l", "k ^* l"], ans: 1 },
            { q: "24. x = 4 के लिए 'print(x << 2)' का आउटपुट क्या होगा?\n(For x = 4, what will be the output of 'print(x << 2)'?)", opts: ["4", "16", "6", "2"], ans: 1 }
        ]
    },
    {
        id: "m3_ch3",
        name: "Ch 3: Control Statements (If-Else & Loops)",
        timeMin: 15,
        questions: [
            { q: "25. Python में 'pass' स्टेटमेंट का उपयोग कब होता है?\n(When is the 'pass' statement used in Python?)", opts: ["लूप रोकने के लिए - To stop a loop", "जब कोड निष्पादित न करना हो (Empty Block) - When no code is to be executed", "लूप स्किप करने के लिए - To skip a loop", "इनमें से कोई नहीं - None of these"], ans: 1 },
            { q: "26. करेंट लूप को तुरंत समाप्त करने (Terminate) के लिए कौन-सा स्टेटमेंट है?\n(Which statement is used to immediately terminate the current loop?)", opts: ["break", "pass", "continue", "stop"], ans: 0 },
            { q: "27. 'range(4)' का आउटपुट प्रिंट करने पर क्या दिखता है?\n(What is displayed when printing the output of 'range(4)'?)", opts: ["0,1,2,3", "[0,1,2,3]", "range(0, 4)", "(0,1,2,3)"], ans: 2 },
            { q: "28. 'if a < b:' के बाद कंडीशन खत्म होने पर कौन-सा चिह्न लगता है?\n(Which symbol is placed after the condition ends in 'if a < b:'?)", opts: [";", ":", ",", "."], ans: 1 },
            { q: "29. निम्नलिखित कोड का आउटपुट क्या होगा?\n(What will be the output of the following code?)\nn = 5\nwhile n > 0:\n  n -= 1\n  if n == 2: continue\n  print(n)", opts: ["5 4 3 1 0", "4 3 1 0", "4 3 2", "None"], ans: 1 },
            { q: "30. निम्नलिखित कोड का आउटपुट क्या होगा?\n(What will be the output of the following code?)\nfor i in range(1, 6):\n  print(i, end='')\n  if i == 3: break", opts: ["12", "123", "1234", "12345"], ans: 1 },
            { q: "31. निम्नलिखित कोड का आउटपुट क्या होगा?\n(What will be the output of the following code?)\nx = 123\nfor i in x:\n  print(i)", opts: ["1 2 3", "123", "Error", "None of these - इनमें से कोई नहीं"], ans: 2 },
            { q: "32. 'a = 10; b = 20; a, b = b, a' के बाद 'a' का मान क्या होगा?\n(What will be the value of 'a' after 'a = 10; b = 20; a, b = b, a'?)", opts: ["20", "10", "30", "0"], ans: 0 }
        ]
    },
    {
        id: "m3_ch4",
        name: "Ch 4: List, Tuple, Dictionary & Set",
        timeMin: 15,
        questions: [
            { q: "33. Python में निम्न में से कौन-सा डेटा टाइप Immutable (अपरिवर्तनीय) है?\n(Which of the following data types is Immutable in Python?)", opts: ["List", "Set", "Tuple", "Dict"], ans: 2 },
            { q: "34. किस डेटा टाइप में डुप्लिकेट आइटम की अनुमति नहीं है?\n(Which data type does NOT allow duplicate items?)", opts: ["List", "Dictionary", "Set", "None"], ans: 2 },
            { q: "35. खाली लिस्ट (Empty List) बनाने का सही तरीका क्या है?\n(What is the correct way to create an empty list?)", opts: ["list = ()", "list.null", "null.list", "list = []"], ans: 3 },
            { q: "36. list1 में एक एलिमेंट 5 जोड़ने के लिए कौन-सा फंक्शन उपयोग होता है?\n(Which function is used to add an element 5 to list1?)", opts: ["list1.sum(5)", "list1.add(5)", "list1.append(5)", "list1.addelement(5)"], ans: 2 },
            { q: "37. मान लीजिए q = [3, 4, 5, 20, 5], तो q.pop(1) के बाद q क्या होगा?\n(Suppose q = [3, 4, 5, 20, 5], what will q be after q.pop(1)?)", opts: ["[3, 4, 5, 20, 5]", "[3, 5, 20, 5]", "[4, 5, 20, 5]", "Error"], ans: 1 },
            { q: "38. 'list1 = [1, 3]; list2 = list1; list1[0] = 4; print(list2)' का आउटपुट?\n(What is the output of 'list1 = [1, 3]; list2 = list1; list1[0] = 4; print(list2)'?)", opts: ["[1, 4]", "[1, 3, 4]", "[4, 3]", "[1, 3]"], ans: 2 },
            { q: "39. 'tuple1 = (5,1,7,6,2); tuple1.pop(2)' का आउटपुट क्या होगा?\n(What will be the output of 'tuple1 = (5,1,7,6,2); tuple1.pop(2)'?)", opts: ["(5,1,6,2)", "(5,1,7,6)", "(5,1,7,6,2)", "Error"], ans: 3 },
            { q: "40. 'd1 = {\"abc\":5, \"def\":6}; print(d1[0])' का आउटपुट क्या होगा?\n(What will be the output of 'd1 = {\"abc\":5, \"def\":6}; print(d1[0])'?)", opts: ["abc", "5", "{\"abc\":5}", "Error"], ans: 3 },
            { q: "41. डिक्शनरी में key='tiger' को हटाने का सही सिंटैक्स क्या है?\n(What is the correct syntax to delete key='tiger' from a dictionary?)", opts: ["del dic[\"tiger\"]", "dic[\"tiger\"].delete()", "delete(dic[\"tiger\"])", "del(dic.[\"tiger\"])"], ans: 0 },
            { q: "42. 'a = set(\"abc\"); b = set(\"cdef\"); print(a & b)' का आउटपुट क्या होगा?\n(What will be the output of 'a = set(\"abc\"); b = set(\"cdef\"); print(a & b)'?)", opts: ["{'c'}", "{'a','b','c','d','e','f'}", "{c}", "None"], ans: 0 },
            { q: "43. 'print(max([1,2,3,4], [4,5,6], [7]))' का आउटपुट क्या होगा?\n(What will be the output of 'print(max([1,2,3,4], [4,5,6], [7]))'?)", opts: ["[4, 5, 6]", "[7]", "[1, 2, 3, 4]", "7"], ans: 1 },
            { q: "44. 'len([\"hello\", 2, 4, 6])' का आउटपुट क्या होगा?\n(What will be the output of 'len([\"hello\", 2, 4, 6])'?)", opts: ["Error", "6", "4", "3"], ans: 2 }
        ]
    },
    {
        id: "m3_ch5",
        name: "Ch 5: Functions, Scope & Modules",
        timeMin: 15,
        questions: [
            { q: "45. Python में फंक्शन बनाने के लिए किस कीवर्ड का उपयोग होता है?\n(Which keyword is used to define a function in Python?)", opts: ["func", "def", "function", "declare"], ans: 1 },
            { q: "46. एक फंक्शन जो स्वयं को कॉल करता है, क्या कहलाता है?\n(What is a function that calls itself called?)", opts: ["Lambda Function", "Recursive Function", "Built-in Function", "None"], ans: 1 },
            { q: "47. रनटाइम पर अनाम (Anonymous) फंक्शन बनाने के लिए किसका उपयोग होता है?\n(Which keyword is used to create an anonymous function at runtime?)", opts: ["pi", "anonymous", "lambda", "def"], ans: 2 },
            { q: "48. किसी फंक्शन के बाहर परिभाषित वेरिएबल को क्या कहते हैं?\n(What is a variable defined outside any function called?)", opts: ["Static Variable", "Global Variable", "Local Variable", "Automatic Variable"], ans: 1 },
            { q: "49. randint() फंक्शन का उपयोग करने के लिए कौन-सा मॉड्यूल इम्पोर्ट किया जाता है?\n(Which module is imported to use the randint() function?)", opts: ["random", "randrange", "math", "rand"], ans: 0 },
            { q: "50. पैकेज से सभी मॉड्यूल इम्पोर्ट करने के लिए सही स्टेटमेंट क्या है?\n(What is the correct statement to import all modules from a package?)", opts: ["from package import all", "from package import *", "from package include all", "from package include *"], ans: 1 },
            { q: "51. Python में 'LEGB' नियम में 'E' का अर्थ क्या है?\n(What does 'E' stand for in Python's 'LEGB' rule?)", opts: ["Enclosing", "Extended", "External", "Extension"], ans: 0 },
            { q: "52. निम्न में से कौन Python का बिल्ट-इन फंक्शन है?\n(Which of the following is a built-in function of Python?)", opts: ["factorial()", "print()", "seed()", "sqrt()"], ans: 1 },
            { q: "53. 'def func1(): return \"mnp\", 22' का रिटर्न टाइप क्या होगा?\n(What will be the return type of 'def func1(): return \"mnp\", 22'?)", opts: ["List", "Dictionary", "String", "Tuple"], ans: 3 },
            { q: "54. 'from math import pow; print(math.pow(2,3))' का आउटपुट?\n(What is the output of 'from math import pow; print(math.pow(2,3))'?)", opts: ["Nothing", "8", "Error (pow not found)", "Error, use print(pow(2,3))"], ans: 3 }
        ]
    },
    {
        id: "m3_ch6",
        name: "Ch 6: File Handling & Pickle Module",
        timeMin: 15,
        questions: [
            { q: "55. डेटा को स्थायी रूप से (Permanently) किसमें संग्रहित किया जाता है?\n(Where is data stored permanently?)", opts: ["Variable", "File", "RAM", "Register"], ans: 1 },
            { q: "56. 'f = open(\"Data.txt\", \"r\")' में 'f' क्या है?\n(What is 'f' in 'f = open(\"Data.txt\", \"r\")'?)", opts: ["File Name", "File Handle", "File Mode", "None"], ans: 1 },
            { q: "57. readlines() मेथड क्या रिटर्न करता है?\n(What does the readlines() method return?)", opts: ["Dictionary", "String", "Tuple", "List"], ans: 3 },
            { q: "58. कौन-सा फंक्शन फाइल पॉइंटर की वर्तमान स्थिति (Current Position) बताता है?\n(Which function returns the current position of the file pointer?)", opts: ["get()", "tell()", "seek()", "cur()"], ans: 1 },
            { q: "59. फाइल पॉइंटर को वर्तमान स्थिति से 10 बाइट पीछे ले जाने का सही स्टेटमेंट?\n(Which is the correct statement to move the file pointer 10 bytes backward from the current position?)", opts: ["f.seek(-10, 0)", "f.seek(10, 0)", "f.seek(-10, 1)", "None"], ans: 2 },
            { q: "60. बाइनरी मोड में डेटा राइट करने के लिए किस फंक्शन का उपयोग होता है?\n(Which function is used to write data in binary mode?)", opts: ["write()", "writelines()", "dump()", "pickle()"], ans: 2 },
            { q: "61. f.read(5) फाइल से क्या पढ़ेगा?\n(What will f.read(5) read from a file?)", opts: ["5 Characters", "5 Words", "5 Lines", "None"], ans: 0 },
            { q: "62. यदि फाइल मौजूद नहीं है, तो कौन-सा मोड नई फाइल बनाता है?\n(If the file does not exist, which mode creates a new file?)", opts: ["Write Mode ('w')", "Read Mode ('r')", "Append Mode ('a')", "Both (A) and (C) - (A) और (C) दोनों"], ans: 3 },
            { q: "63. 'f = open(\"test.txt\", \"w\"); f.write(345)' कौन-सा एरर देगा?\n(Which error will 'f = open(\"test.txt\", \"w\"); f.write(345)' raise?)", opts: ["Syntax Error", "Type Error", "String Error", "Run Time Error"], ans: 1 },
            { q: "64. निम्न में से कौन-सा एक अमान्य (Invalid) फाइल मोड है?\n(Which of the following is an invalid file mode?)", opts: ["a", "ar+", "r+", "w"], ans: 1 }
        ]
    },
    {
        id: "m3_ch7",
        name: "Ch 7: NumPy Basics & Arrays",
        timeMin: 15,
        questions: [
            { q: "65. NumPy का पूर्ण रूप क्या है?\n(What is the full form of NumPy?)", opts: ["Numbering Python", "Number in Python", "Numerical Python", "Number for Python"], ans: 2 },
            { q: "66. NumPy में zeros() फंक्शन का उद्देश्य क्या है?\n(What is the purpose of the zeros() function in NumPy?)", opts: ["सभी एलिमेंट 0 के साथ मैट्रिक्स बनाना - Create a matrix with all elements as 0", "डायगोनल एलिमेंट 0 करना - Make diagonal elements 0", "पहली रो 0 करना - Make first row 0", "इनमें से कोई नहीं - None of these"], ans: 0 },
            { q: "67. 'a = np.array([[1,2,3], [0,1,4], [11,22,33]]); print(a.size)' का आउटपुट?\n(What is the output of 'a = np.array([[1,2,3], [0,1,4], [11,22,33]]); print(a.size)'?)", opts: ["1", "3", "9", "4"], ans: 2 },
            { q: "68. 'a = np.array([[1,2,3], [4,5,6]]); print(a.shape)' का आउटपुट?\n(What is the output of 'a = np.array([[1,2,3], [4,5,6]]); print(a.shape)'?)", opts: ["(2, 3)", "(3, 2)", "(1, 1)", "None"], ans: 0 },
            { q: "69. 'y = np.array([[11,12,13,14], [32,33,34,35]]); print(y.ndim)' का आउटपुट?\n(What is the output of 'y = np.array([[11,12,13,14], [32,33,34,35]]); print(y.ndim)'?)", opts: ["1", "2", "3", "0"], ans: 1 },
            { q: "70. 'a = np.array([1,2,3,4]); x = a.tolist()' में x का डेटा टाइप क्या है?\n(What is the data type of x in 'a = np.array([1,2,3,4]); x = a.tolist()'?)", opts: ["int", "array", "tuple", "list"], ans: 3 },
            { q: "71. 'a = np.array([2,3,4,5]); print(a.dtype)' का आउटपुट क्या होगा?\n(What will be the output of 'a = np.array([2,3,4,5]); print(a.dtype)'?)", opts: ["int32", "int", "float", "None"], ans: 0 },
            { q: "72. 'print(np.maximum([2,3,4], [1,5,2]))' का आउटपुट क्या होगा?\n(What will be the output of 'print(np.maximum([2,3,4], [1,5,2]))'?)", opts: ["[1 5 2]", "[1 5 4]", "[2 3 4]", "[2 5 4]"], ans: 3 },
            { q: "73. 'a = np.array([1,2,3,5,8]); a = a + 1; print(a[1])' का आउटपुट?\n(What is the output of 'a = np.array([1,2,3,5,8]); a = a + 1; print(a[1])'?)", opts: ["0", "1", "2", "3"], ans: 3 },
            { q: "74. 'a = np.array([1,2,3,5,8]); b = np.array([0,3,4,2,1]); c = a+b; c = c*a; print(c[2])'?\n(What is the output of 'a = np.array([1,2,3,5,8]); b = np.array([0,3,4,2,1]); c = a+b; c = c*a; print(c[2])'?)", opts: ["10", "21", "12", "28"], ans: 1 }
        ]
    }
];
