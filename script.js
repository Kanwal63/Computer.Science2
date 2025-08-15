document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 2: Number Systems - 100 Questions
        {"question": "What does ASCII stand for?", "urdu_question": "ASCII کا کیا مطلب ہے؟", "options": ["American Standard Code for Information Interchange", "Advanced Standard Code for Information Interchange", "American Standard Communication for Information Interchange", "Advanced Standard Communication for Information Interchange"], "answer": "American Standard Code for Information Interchange"},
        {"question": "Which of the following numbers is a valid binary number?", "urdu_question": "درج ذیل میں سے کون سا نمبر ایک درست بائنری نمبر ہے؟", "options": ["1101102", "11011", "110.11", "1101A"], "answer": "11011"},
        {"question": "How many bits are used in the standard ASCII encoding?", "urdu_question": "معیاری ASCII انکوڈنگ میں کتنے بٹس استعمال ہوتے ہیں؟", "options": ["7 bits", "8 bits", "16 bits", "32 bits"], "answer": "7 bits"},
        {"question": "Which of the following is a key advantage of Unicode over ASCII?", "urdu_question": "یونیکوڈ کا ASCII پر کلیدی فائدہ کیا ہے؟", "options": ["It uses fewer bits per character", "It can represent characters from many different languages", "It is backward compatible with binary", "It is specific to the English language"], "answer": "It can represent characters from many different languages"},
        {"question": "How many bytes are used to store a typical integer?", "urdu_question": "ایک عام انٹیجر کو ذخیرہ کرنے کے لیے کتنے بائٹس استعمال ہوتے ہیں؟", "options": ["1 byte", "2 bytes", "4 bytes", "8 bytes"], "answer": "4 bytes"},
        {"question": "What is the primary difference between signed and unsigned integers?", "urdu_question": "سائنڈ اور اَن سائنڈ انٹیجرز میں بنیادی فرق کیا ہے؟", "options": ["Unsigned integers cannot be negative", "Signed integers have a larger range", "Unsigned integers are stored in floating-point format", "Signed integers are only used for positive numbers"], "answer": "Unsigned integers cannot be negative"},
        {"question": "In single precision floating-point format, how many bits are used for the exponent?", "urdu_question": "سنگل پریسیژن فلوٹنگ پوائنٹ فارمیٹ میں ایکسپوننٹ کے لیے کتنے بٹس استعمال ہوتے ہیں؟", "options": ["23 bits", "8 bits", "11 bits", "52 bits"], "answer": "8 bits"},
        {"question": "What are the tiny dots that make up an image called?", "urdu_question": "ایک تصویر بنانے والے چھوٹے نقطوں کو کیا کہتے ہیں؟", "options": ["Pixels", "Bits", "Bytes", "Nodes"], "answer": "Pixels"},
        {"question": "In an RGB color model, what does RGB stand for?", "urdu_question": "RGB کلر ماڈل میں RGB کا کیا مطلب ہے؟", "options": ["Red, Green, Blue", "Red, Gray, Black", "Right, Green, Blue", "Red, Green, Brown"], "answer": "Red, Green, Blue"},
        {"question": "The decimal number system is also known as a base-__ system.", "urdu_question": "ڈیسیمل نمبر سسٹم کو بیس-__ سسٹم بھی کہا جاتا ہے۔", "options": ["2", "8", "10", "16"], "answer": "10"},
        {"question": "What is the decimal equivalent of the binary number 1011?", "urdu_question": "بائنری نمبر 1011 کا ڈیسیمل مساوی کیا ہے؟", "options": ["9", "10", "11", "13"], "answer": "11"},
        {"question": "To convert a decimal number to binary, you repeatedly divide the decimal number by what?", "urdu_question": "ڈیسیمل نمبر کو بائنری میں تبدیل کرنے کے لیے، آپ ڈیسیمل نمبر کو بار بار کس سے تقسیم کرتے ہیں؟", "options": ["10", "8", "16", "2"], "answer": "2"},
        {"question": "The octal number system has a base of:", "urdu_question": "آکٹل نمبر سسٹم کا بیس کیا ہے؟", "options": ["2", "8", "10", "16"], "answer": "8"},
        {"question": "Each octal digit can be represented by how many binary digits (bits)?", "urdu_question": "ہر آکٹل ہندسے کو کتنے بائنری ہندسوں (بٹس) سے ظاہر کیا جا سکتا ہے؟", "options": ["2", "3", "4", "8"], "answer": "3"},
        {"question": "The hexadecimal number system uses digits 0-9 and letters __ to __.", "urdu_question": "ہیکسا ڈیسیمل نمبر سسٹم 0-9 کے ہندسے اور __ سے __ تک کے حروف استعمال کرتا ہے۔", "options": ["A to F", "A to G", "A to Z", "A to E"], "answer": "A to F"},
        {"question": "What is the decimal value of the hexadecimal letter 'C'?", "urdu_question": "ہیکسا ڈیسیمل حرف 'C' کی ڈیسیمل قیمت کیا ہے؟", "options": ["10", "11", "12", "13"], "answer": "12"},
        {"question": "How many bits are in one byte?", "urdu_question": "ایک بائٹ میں کتنے بٹس ہوتے ہیں؟", "options": ["4", "8", "16", "32"], "answer": "8"},
        {"question": "What is the maximum value for a 1-byte unsigned integer (whole number)?", "urdu_question": "1-بائٹ اَن سائنڈ انٹیجر (مکمل نمبر) کی زیادہ سے زیادہ قیمت کیا ہے؟", "options": ["127", "128", "255", "256"], "answer": "255"},
        {"question": "In a signed integer, what does the most significant bit (MSB) represent?", "urdu_question": "ایک سائنڈ انٹیجر میں، سب سے اہم بٹ (MSB) کیا ظاہر کرتا ہے؟", "options": ["The value", "The sign (positive/negative)", "An error", "The exponent"], "answer": "The sign (positive/negative)"},
        {"question": "Which method is commonly used by computers to store negative numbers?", "urdu_question": "کمپیوٹر عام طور پر منفی نمبروں کو ذخیرہ کرنے کے لیے کون سا طریقہ استعمال کرتے ہیں؟", "options": ["Sign-magnitude", "One's complement", "Two's complement", "Floating point"], "answer": "Two's complement"},
        {"question": "What are real values, which represent numbers with fractions, also known as?", "urdu_question": "حقیقی قدریں، جو کسر والے نمبروں کی نمائندگی کرتی ہیں، کو اور کیا کہا جاتا ہے؟", "options": ["Integers", "Whole numbers", "Floating-point numbers", "Binary numbers"], "answer": "Floating-point numbers"},
        {"question": "In binary addition, what is 1 + 1?", "urdu_question": "بائنری جمع میں، 1 + 1 کیا ہوتا ہے؟", "options": ["1", "2", "10 (0 with a carry of 1)", "11"], "answer": "10 (0 with a carry of 1)"},
        {"question": "Binary subtraction can be performed by adding the minuend to the __ of the subtrahend.", "urdu_question": "بائنری تفریق، منیوئنڈ کو سبٹرہینڈ کے __ میں جمع کرکے کی جا سکتی ہے۔", "options": ["One's complement", "Binary value", "Two's complement", "Absolute value"], "answer": "Two's complement"},
        {"question": "UTF-8 is a variable-length encoding scheme. This means it can use:", "urdu_question": "UTF-8 ایک متغیر لمبائی کی انکوڈنگ اسکیم ہے۔ اس کا مطلب ہے کہ یہ استعمال کر سکتی ہے:", "options": ["Only 1 byte per character", "A different number of bytes for different characters", "Only 4 bytes per character", "The same number of bytes for all characters"], "answer": "A different number of bytes for different characters"},
        {"question": "What does a pixel in a color image represent?", "urdu_question": "ایک رنگین تصویر میں ایک پکسل کیا نمائندگی کرتا ہے؟", "options": ["A single color", "A letter", "A number", "A sound wave"], "answer": "A single color"},
        {"question": "Recording a sound wave at regular intervals is called:", "urdu_question": "مقررہ وقفوں پر آواز کی لہر کو ریکارڈ کرنا کیا کہلاتا ہے؟", "options": ["Quantization", "Sampling", "Encoding", "Compression"], "answer": "Sampling"},
        {"question": "Which audio file format is known for being uncompressed and maintaining high quality?", "urdu_question": "کون سا آڈیو فائل فارمیٹ غیر کمپریسڈ اور اعلیٰ معیار کو برقرار رکھنے کے لیے جانا جاتا ہے؟", "options": ["MP3", "AAC", "WAV", "JPEG"], "answer": "WAV"},
        {"question": "The number of frames shown per second in a video is called the:", "urdu_question": "ایک ویڈیو میں فی سیکنڈ دکھائے جانے والے فریموں کی تعداد کو کیا کہتے ہیں؟", "options": ["Frame rate (FPS)", "Sampling rate", "Bitrate", "Resolution"], "answer": "Frame rate (FPS)"},
        {"question": "A Solid State Drive (SSD) uses what to store data?", "urdu_question": "ایک سالڈ اسٹیٹ ڈرائیو (SSD) ڈیٹا ذخیرہ کرنے کے لیے کیا استعمال کرتی ہے؟", "options": ["Spinning disks", "Magnetic tape", "Flash memory", "Optical discs"], "answer": "Flash memory"},
        {"question": "1 Kilobyte (KB) is equal to how many Bytes?", "urdu_question": "1 کلو بائٹ (KB) کتنے بائٹس کے برابر ہے؟", "options": ["1000", "1024", "8", "100"], "answer": "1024"},
        {"question": "What is the binary representation of the decimal number 10?", "urdu_question": "ڈیسیمل نمبر 10 کی بائنری نمائندگی کیا ہے؟", "options": ["1000", "1010", "1100", "1110"], "answer": "1010"},
        {"question": "The binary number 110101 is equal to what in decimal?", "urdu_question": "بائنری نمبر 110101 ڈیسیمل میں کس کے برابر ہے؟", "options": ["45", "53", "55", "61"], "answer": "53"},
        {"question": "What is the octal equivalent of the binary number 110101011?", "urdu_question": "بائنری نمبر 110101011 کا آکٹل مساوی کیا ہے؟", "options": ["653", "553", "651", "643"], "answer": "653"},
        {"question": "What is the hexadecimal equivalent of the decimal number 255?", "urdu_question": "ڈیسیمل نمبر 255 کا ہیکسا ڈیسیمل مساوی کیا ہے؟", "options": ["EE", "F0", "FF", "FE"], "answer": "FF"},
        {"question": "To find the 8-bit two's complement of a number, you first invert the bits and then:", "urdu_question": "ایک نمبر کا 8-بٹ ٹو'ز کمپلیمینٹ معلوم کرنے کے لیے، آپ پہلے بٹس کو الٹتے ہیں اور پھر:", "options": ["Subtract 1", "Add 1", "Invert again", "Do nothing"], "answer": "Add 1"},
        {"question": "In the IEEE 754 single-precision format, how many bits are for the mantissa?", "urdu_question": "IEEE 754 سنگل پریسیژن فارمیٹ میں، مینٹیسا کے لیے کتنے بٹس ہوتے ہیں؟", "options": ["8", "11", "23", "32"], "answer": "23"},
        {"question": "Which encoding scheme is backward compatible with ASCII?", "urdu_question": "کون سی انکوڈنگ اسکیم ASCII کے ساتھ بیک ورڈ مطابقت رکھتی ہے؟", "options": ["UTF-16", "UTF-32", "UTF-8", "EBCDIC"], "answer": "UTF-8"},
        {"question": "Which image format supports transparency and maintains high quality without data loss?", "urdu_question": "کون سا امیج فارمیٹ شفافیت کو سپورٹ کرتا ہے اور ڈیٹا کے نقصان کے بغیر اعلیٰ معیار کو برقرار رکھتا ہے؟", "options": ["JPEG", "GIF", "PNG", "BMP"], "answer": "PNG"},
        {"question": "In binary multiplication, 101 x 11 equals:", "urdu_question": "بائنری ضرب میں، 101 x 11 کس کے برابر ہے؟", "options": ["1011", "1111", "1001", "1101"], "answer": "1111"},
        {"question": "Cloud Storage stores files on:", "urdu_question": "کلاؤڈ اسٹوریج فائلوں کو کہاں ذخیرہ کرتی ہے؟", "options": ["Your local computer", "An external hard drive", "Remote servers", "A USB flash drive"], "answer": "Remote servers"},
        {"question": "What is the base of the binary system?", "urdu_question": "بائنری سسٹم کا بیس کیا ہے؟", "options": ["10", "2", "8", "16"], "answer": "2"},
        {"question": "The hexadecimal number '1A' is equivalent to what decimal number?", "urdu_question": "ہیکسا ڈیسیمل نمبر '1A' کس ڈیسیمل نمبر کے برابر ہے؟", "options": ["26", "10", "16", "36"], "answer": "26"},
        {"question": "What is the first step in converting a decimal number to octal?", "urdu_question": "ڈیسیمل نمبر کو آکٹل میں تبدیل کرنے کا پہلا قدم کیا ہے؟", "options": ["Divide by 2", "Divide by 10", "Divide by 8", "Multiply by 8"], "answer": "Divide by 8"},
        {"question": "The range of values for an unsigned 2-byte integer is 0 to:", "urdu_question": "ایک اَن سائنڈ 2-بائٹ انٹیجر کی قدروں کی حد 0 سے __ تک ہے:", "options": ["255", "32767", "65535", "1024"], "answer": "65535"},
        {"question": "If the sign bit of a signed integer is 1, the number is:", "urdu_question": "اگر ایک سائنڈ انٹیجر کا سائن بٹ 1 ہو، تو نمبر کیا ہوگا؟", "options": ["Positive", "Negative", "Zero", "Invalid"], "answer": "Negative"},
        {"question": "Binary division is similar to decimal division but only involves two digits:", "urdu_question": "بائنری تقسیم ڈیسیمل تقسیم کی طرح ہے لیکن اس میں صرف دو ہندسے شامل ہیں:", "options": ["0 and 1", "1 and 2", "0 and 2", "1 and 10"], "answer": "0 and 1"},
        {"question": "The ASCII code for the uppercase letter 'A' is:", "urdu_question": "بڑے حرف 'A' کا ASCII کوڈ کیا ہے؟", "options": ["97", "48", "65", "32"], "answer": "65"},
        {"question": "Which of these is NOT a common text encoding scheme?", "urdu_question": "ان میں سے کون سی ایک عام ٹیکسٹ انکوڈنگ اسکیم نہیں ہے؟", "options": ["ASCII", "Unicode", "RGB", "UTF-8"], "answer": "RGB"},
        {"question": "Converting each audio sample into a number is called:", "urdu_question": "ہر آڈیو نمونے کو ایک نمبر میں تبدیل کرنا کیا کہلاتا ہے؟", "options": ["Sampling", "Quantization", "Framing", "Encoding"], "answer": "Quantization"},
        {"question": "Which video file format is widely used for efficiently compressing video while maintaining quality?", "urdu_question": "کون سا ویڈیو فائل فارمیٹ معیار کو برقرار رکھتے ہوئے ویڈیو کو موثر طریقے سے کمپریس کرنے کے لیے وسیع پیمانے پر استعمال ہوتا ہے؟", "options": ["AVI", "MKV", "MP4", "WAV"], "answer": "MP4"},
        {"question": "What does a Hard Disk Drive (HDD) use to read/write data?", "urdu_question": "ایک ہارڈ ڈسک ڈرائیو (HDD) ڈیٹا کو پڑھنے/لکھنے کے لیے کیا استعمال کرتی ہے؟", "options": ["Flash memory", "Lasers", "Spinning disks", "Magnetic tape"], "answer": "Spinning disks"},
        {"question": "What is the decimal number 523 in expanded form using powers of 10?", "urdu_question": "10 کی طاقتوں کا استعمال کرتے ہوئے، ڈیسیمل نمبر 523 کی توسیعی شکل کیا ہے؟", "options": ["5x10^2 + 2x10^1 + 3x10^0", "5x10^3 + 2x10^2 + 3x10^1", "5+2+3", "500+200+30"], "answer": "5x10^2 + 2x10^1 + 3x10^0"},
        {"question": "Why do computers find the binary system easy to work with?", "urdu_question": "کمپیوٹر بائنری سسٹم کے ساتھ کام کرنا آسان کیوں سمجھتے ہیں؟", "options": ["It uses more digits", "It fits well with the on/off states of electronic circuits", "It is easy for humans to read", "It is a base-10 system"], "answer": "It fits well with the on/off states of electronic circuits"},
        {"question": "When converting from binary to octal, you group the binary digits in sets of:", "urdu_question": "بائنری سے آکٹل میں تبدیل کرتے وقت، آپ بائنری ہندسوں کو کتنے کے سیٹ میں گروپ کرتے ہیں؟", "options": ["2", "3", "4", "8"], "answer": "3"},
        {"question": "When converting from binary to hexadecimal, you group the binary digits in sets of:", "urdu_question": "بائنری سے ہیکسا ڈیسیمل میں تبدیل کرتے وقت، آپ بائنری ہندسوں کو کتنے کے سیٹ میں گروپ کرتے ہیں؟", "options": ["2", "3", "4", "16"], "answer": "4"},
        {"question": "The hexadecimal number system is a base-__ system.", "urdu_question": "ہیکسا ڈیسیمل نمبر سسٹم ایک بیس-__ سسٹم ہے۔", "options": ["2", "8", "10", "16"], "answer": "16"},
        {"question": "Which of these represents a set of non-negative integers including zero?", "urdu_question": "ان میں سے کون صفر سمیت غیر منفی انٹیجرز کے سیٹ کی نمائندگی کرتا ہے؟", "options": ["Integers (Z)", "Whole Numbers (W)", "Real Numbers (R)", "Rational Numbers (Q)"], "answer": "Whole Numbers (W)"},
        {"question": "In single precision format, what is the total number of bits used?", "urdu_question": "سنگل پریسیژن فارمیٹ میں، کل کتنے بٹس استعمال ہوتے ہیں؟", "options": ["8", "16", "32", "64"], "answer": "32"},
        {"question": "In binary addition, 1101 + 1011 equals:", "urdu_question": "بائنری جمع میں، 1101 + 1011 کس کے برابر ہے؟", "options": ["11000", "10100", "11100", "10000"], "answer": "11000"},
        {"question": "What is the decimal ASCII code for a space character?", "urdu_question": "اسپیس کریکٹر کا ڈیسیمل ASCII کوڈ کیا ہے؟", "options": ["0", "65", "97", "32"], "answer": "32"},
        {"question": "Which Unicode Transformation Format uses a fixed length of 4 bytes for all characters?", "urdu_question": "کون سا یونیکوڈ ٹرانسفارمیشن فارمیٹ تمام کریکٹرز کے لیے 4 بائٹس کی ایک مقررہ لمبائی استعمال کرتا ہے؟", "options": ["UTF-8", "UTF-16", "UTF-32", "ASCII"], "answer": "UTF-32"},
        {"question": "Which term refers to converting each sound sample into a number?", "urdu_question": "کون سی اصطلاح ہر صوتی نمونے کو ایک عدد میں تبدیل کرنے سے مراد ہے؟", "options": ["Sampling rate", "Quantization", "Frame rate", "Bit depth"], "answer": "Quantization"},
        {"question": "What is the primary characteristic of discrete data?", "urdu_question": "ڈسکریٹ ڈیٹا کی بنیادی خصوصیت کیا ہے؟", "options": ["It can take any value in a range", "It consists of distinct, countable values", "It represents categories", "It has a meaningful order"], "answer": "It consists of distinct, countable values"},
        {"question": "Which of these is an example of continuous data?", "urdu_question": "ان میں سے کون سی کنٹینیوس ڈیٹا کی مثال ہے؟", "options": ["Number of students in a class", "A person's height in centimeters", "Number of cars in a parking lot", "Shirt sizes (S, M, L)"], "answer": "A person's height in centimeters"},
        {"question": "What is the decimal equivalent of the octal number 157?", "urdu_question": "آکٹل نمبر 157 کا ڈیسیمل مساوی کیا ہے؟", "options": ["101", "111", "121", "157"], "answer": "111"},
        {"question": "Which system provides a more compact representation for large binary numbers than octal?", "urdu_question": "کون سا نظام آکٹل کے مقابلے میں بڑے بائنری نمبروں کے لیے زیادہ کمپیکٹ نمائندگی فراہم کرتا ہے؟", "options": ["Decimal", "Binary", "Hexadecimal", "Roman"], "answer": "Hexadecimal"},
        {"question": "How many unique values can be represented with 4 bits?", "urdu_question": "4 بٹس کے ساتھ کتنی منفرد قدریں ظاہر کی جا سکتی ہیں؟", "options": ["4", "8", "16", "32"], "answer": "16"},
        {"question": "What is the result of 1 - 1 in binary subtraction?", "urdu_question": "بائنری تفریق میں 1 - 1 کا نتیجہ کیا ہے؟", "options": ["0", "1", "10", "-1"], "answer": "0"},
        {"question": "Which of these is a variable-length character encoding standard?", "urdu_question": "ان میں سے کون سا ایک متغیر لمبائی کا کریکٹر انکوڈنگ معیار ہے؟", "options": ["ASCII", "EBCDIC", "UTF-8", "UTF-32"], "answer": "UTF-8"},
        {"question": "What is the main purpose of compressing an image file (e.g., JPEG)?", "urdu_question": "ایک امیج فائل (جیسے JPEG) کو کمپریس کرنے کا بنیادی مقصد کیا ہے؟", "options": ["To increase its quality", "To save storage space", "To make it transparent", "To change its color"], "answer": "To save storage space"},
        {"question": "What does FPS stand for in video technology?", "urdu_question": "ویڈیو ٹیکنالوجی میں FPS کا کیا مطلب ہے؟", "options": ["Frames Per Sample", "Files Per Second", "Frames Per Second", "Format Per System"], "answer": "Frames Per Second"},
        {"question": "What is the smallest unit of data in computing?", "urdu_question": "کمپیوٹنگ میں ڈیٹا کی سب سے چھوٹی اکائی کیا ہے؟", "options": ["Byte", "Bit", "Kilobyte", "Nibble"], "answer": "Bit"},
        {"question": "How many different digits are used in the Octal number system?", "urdu_question": "آکٹل نمبر سسٹم میں کتنے مختلف ہندسے استعمال ہوتے ہیں؟", "options": ["2", "7", "8", "10"], "answer": "8"},
        {"question": "The hexadecimal number 'FF' is what in binary?", "urdu_question": "ہیکسا ڈیسیمل نمبر 'FF' بائنری میں کیا ہے؟", "options": ["11111111", "10101010", "00000000", "11110000"], "answer": "11111111"},
        {"question": "What is the maximum positive value for a 1-byte signed integer?", "urdu_question": "1-بائٹ سائنڈ انٹیجر کی زیادہ سے زیادہ مثبت قیمت کیا ہے؟", "options": ["255", "128", "127", "256"], "answer": "127"},
        {"question": "A higher sampling rate in audio recording results in:", "urdu_question": "آڈیو ریکارڈنگ میں زیادہ سیمپلنگ ریٹ کا نتیجہ ہوتا ہے:", "options": ["Smaller file size", "Lower quality", "Better quality", "Louder sound"], "answer": "Better quality"},
        {"question": "The number 101102 is invalid as a binary number because:", "urdu_question": "نمبر 101102 بائنری نمبر کے طور پر غلط ہے کیونکہ:", "options": ["It contains the digit 2", "It is too long", "It is an odd number", "It starts with 1"], "answer": "It contains the digit 2"},
        {"question": "The process of converting a decimal number into another base is often done by repeated:", "urdu_question": "ڈیسیمل نمبر کو دوسرے بیس میں تبدیل کرنے کا عمل اکثر بار بار __ کے ذریعے کیا جاتا ہے:", "options": ["Addition", "Multiplication", "Division", "Subtraction"], "answer": "Division"},
        {"question": "In the hexadecimal system, the letter 'F' represents the decimal value:", "urdu_question": "ہیکسا ڈیسیمل سسٹم میں، حرف 'F' کس ڈیسیمل قدر کی نمائندگی کرتا ہے؟", "options": ["10", "12", "14", "15"], "answer": "15"},
        {"question": "What is the minimum integer value for a 1-byte signed integer using two's complement?", "urdu_question": "ٹو'ز کمپلیمینٹ کا استعمال کرتے ہوئے 1-بائٹ سائنڈ انٹیجر کی کم سے کم انٹیجر قدر کیا ہے؟", "options": ["-256", "-128", "-127", "0"], "answer": "-128"},
        {"question": "In the floating point representation `sign x mantissa x 2^exponent`, what does the mantissa represent?", "urdu_question": "فلوٹنگ پوائنٹ نمائندگی `sign x mantissa x 2^exponent` میں، مینٹیسا کیا نمائندگی کرتا ہے؟", "options": ["The sign of the number", "The fractional part of the number", "The magnitude or significant digits", "The position of the decimal point"], "answer": "The magnitude or significant digits"},
        {"question": "Which of these is a common text encoding for Urdu characters?", "urdu_question": "ان میں سے کون سی اردو حروف کے لیے ایک عام ٹیکسٹ انکوڈنگ ہے؟", "options": ["ASCII", "Unicode (UTF-8)", "EBCDIC", "ISO-8859-1"], "answer": "Unicode (UTF-8)"},
        {"question": "The combination of red, green, and blue light is used in which color model?", "urdu_question": "سرخ، سبز اور نیلی روشنی کا امتزاج کس کلر ماڈل میں استعمال ہوتا ہے؟", "options": ["CMYK", "HSV", "RGB", "Grayscale"], "answer": "RGB"},
        {"question": "What does a file extension like '.mp3' or '.jpg' signify?", "urdu_question": "ایک فائل ایکسٹینشن جیسے '.mp3' یا '.jpg' کیا ظاہر کرتی ہے؟", "options": ["The size of the file", "The name of the file", "The type of data in the file", "The creation date of the file"], "answer": "The type of data in the file"},
        {"question": "Which format is used for simple animations and images with few colors?", "urdu_question": "سادہ اینیمیشنز اور چند رنگوں والی تصاویر کے لیے کون سا فارمیٹ استعمال ہوتا ہے؟", "options": ["JPEG", "PNG", "GIF", "TIFF"], "answer": "GIF"},
        {"question": "1 Megabyte (MB) is equal to:", "urdu_question": "1 میگا بائٹ (MB) کس کے برابر ہے؟", "options": ["1024 Bytes", "1000 Kilobytes", "1024 Kilobytes", "1 Million Bytes"], "answer": "1024 Kilobytes"},
        {"question": "The number system we use in everyday life is:", "urdu_question": "ہم روزمرہ کی زندگی میں جو نمبر سسٹم استعمال کرتے ہیں وہ ہے:", "options": ["Binary", "Octal", "Decimal", "Hexadecimal"], "answer": "Decimal"},
        {"question": "Which of these systems does NOT use positional value?", "urdu_question": "ان میں سے کون سا نظام پوزیشنل ویلیو استعمال نہیں کرتا؟", "options": ["Binary", "Roman Numerals", "Decimal", "Hexadecimal"], "answer": "Roman Numerals"},
        {"question": "When you type a letter on a keyboard, the computer translates it into a:", "urdu_question": "جب آپ کی بورڈ پر ایک حرف ٹائپ کرتے ہیں، تو کمپیوٹر اسے کس میں ترجمہ کرتا ہے؟", "options": ["Decimal code", "Binary code", "Hexadecimal code", "Image"], "answer": "Binary code"},
        {"question": "The binary number 111 represents which decimal number?", "urdu_question": "بائنری نمبر 111 کس ڈیسیمل نمبر کی نمائندگی کرتا ہے؟", "options": ["3", "5", "6", "7"], "answer": "7"},
        {"question": "Which number system was used in early computing systems like the PDP-8 because it was easy to convert to and from binary?", "urdu_question": "کون سا نمبر سسٹم ابتدائی کمپیوٹنگ سسٹمز جیسے PDP-8 میں استعمال ہوتا تھا کیونکہ اسے بائنری میں اور بائنری سے تبدیل کرنا آسان تھا؟", "options": ["Decimal", "Octal", "Hexadecimal", "Metric"], "answer": "Octal"},
        {"question": "Double precision floating-point numbers use how many total bits?", "urdu_question": "ڈبل پریسیژن فلوٹنگ پوائنٹ نمبرز کل کتنے بٹس استعمال کرتے ہیں؟", "options": ["16", "32", "64", "128"], "answer": "64"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 2 titles
        document.querySelector('.subtitle').textContent = 'Chapter 2: Number Systems';
        document.querySelector('.quiz-title').textContent = 'Chapter 2 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 2 title
        document.querySelector('.subtitle').textContent = 'Chapter 2: Number Systems';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 2 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 2: Number Systems\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch2_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});