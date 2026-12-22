"""Turns a caption from a lesson video into words a person would say.
say("Σx² = 36") -> "sum of x squared equals 36". Used by make_voice.py."""
import re

SUB = {c: str(i) for i, c in enumerate('₀₁₂₃₄₅₆₇₈₉')}
SUP = {c: str(i) for i, c in enumerate('⁰¹²³⁴⁵⁶⁷⁸⁹')}
GREEK = {'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'η': 'eta', 'λ': 'lambda', 'μ': 'mu', 'π': 'pi', 'ρ': 'rho',
         'σ': 'sigma', 'τ': 'tau', 'χ': 'kai'}
# Written one way, said another. Whole words only, case matters.
WORDS = {
    'e.g.': 'for example', 'i.e.': 'that is,', 'vs': 'versus', 'c.f.': 'cumulative frequency', 'd.f.': 'degrees of freedom',
    'df': 'degrees of freedom', 'SD': 'standard deviation', 'et al.': 'and others', 'Roll_No': 'roll number',
    'ROLL_NO': 'roll number', 'roll_no': 'roll number', 'STUD_NO': 'student number', 'EMP_ID': 'employee I D',
    'EMP_DEPT': 'employee department', 'STUD_NAME': 'student name', 'STUD_PHONE': 'student phone', 'STUD_STATE': 'student state',
    'Stu_ID': 'student I D', 'Emp_Id': 'employee I D', 'Emp_Name': 'employee name', 'DeptId': 'department I D',
    'DeptName': 'department name', 'E_NAME': 'E name', 'EMP': 'employee', 'DEPT': 'department',
    'write_TS': 'write timestamp', 'read_TS': 'read timestamp', 'CONCAT_WS': 'concat W S', 'CHAR_LENGTH': 'char length',
    'kWh': 'kilowatt hours', 'kHz': 'kilohertz', 'GHz': 'gigahertz', 'MHz': 'megahertz', 'Mbps': 'megabits per second',
    'Gbps': 'gigabits per second', 'ms': 'milliseconds', 'MW': 'megawatts', 'GB': 'gigabytes', 'mg': 'milligrams',
    'lb': 'pounds', 'km': 'kilometres', 'kT': 'kilotonnes', 'kg': 'kilograms', 'cm': 'centimetres', 'sq ft': 'square feet',
    'dx': 'd x', 'dy': 'd y', 'dxdy': 'd x d y', 'fd': 'f d', 'fx': 'f x', 'xy': 'x y', 'byx': 'b y x', 'bxy': 'b x y',
    'nC': 'n C', 'nD': 'n D', 'rI': 'r I', 'println': 'print line', 'int': 'int', 'args': 'args', 'arr': 'array', 'sb': 's b',
    'toString': 'to string', 'OptiPlex': 'Opti plex', 'CO2e': 'C O 2 equivalent', 'CxOs': 'C-level officers',
    'QoS': 'quality of service', 'PoE': 'power over ethernet', 'VoIP': 'voice over I P', 'IoE': 'internet of everything',
    'Wi-Fi': 'wifi', 'P-O-D': 'P O D', 'CSMA/CD': 'C S M A C D', 'CSMA/CA': 'C S M A C A', 'TCP/IP': 'TCP IP',
    'DCiE': 'D C I E', 'SeeTel': 'See Tel', 'AuPack': 'Aw Pack', 'RoHS': 'ross', 'eTOM': 'E tom', 'BlueJ': 'Blue J', 'macOS': 'mac O S',
    'CAT5e/CAT6': 'cat 5 E or cat 6', 'DoS': 'denial of service',
    'HTTP/HTTPS': 'HTTP or HTTPS', 'and/or': 'and or', 'thread-safe': 'thread safe', 'CAT5': 'cat 5', 'CAT6': 'cat 6',
    'RJ45': 'R J 45', 'RJ-45': 'R J 45', '5e/6': '5 e or 6', 'H₀': 'the null hypothesis',
}
# Fixed pronunciations in the model's own phonetic alphabet.
PHON = {'EPEAT': 'ˈipˌit', 'SaaS': 'sˈæs', 'NoSQL': 'nˌO sˈikwəl', 'SOAP': 'sˈOp', 'ALOHA': 'əlˈOhˌɑ', 'IDEs': 'ˌIdˌiˈiz',
        'TOGAF': 'tˈOɡæf', 'ITIL': 'ˈItᵊl', 'SWOT': 'swˈɑt', 'ISO': 'ˈIsO', 'SONET': 'sˈɑnət', 'IDEF': 'ˈIdˌɛf', 'COBIT': 'kˈObɪt',
        'CoBIT': 'kˈObɪt', 'ACID': 'ˈæsɪd', 'JAR': 'ʤˈɑɹ', 'CIDR': 'sˈIdəɹ', 'SLAAC': 'slˈæk', 'lakh': 'lˈɑk', 'lakhs': 'lˈɑks',
        'ASCII': 'ˈæski', 'ARPANET': 'ˈɑɹpənˌɛt', 'DARPA': 'dˈɑɹpə', 'CERN': 'sˈɜɹn', 'RAMs': 'ɹˈæmz', 'POP': 'pˈɑp', 'CRAC': 'kɹˈæk',
        'char': 'kˈɛɹ', 'tuple': 'tˈʌpᵊl', 'tuples': 'tˈʌpᵊlz', 'Amity': 'ˈæməti'}
# Capitals that are ordinary words (SQL keywords and emphasis), not letters to spell out.
SHOUT = set('''NULL NULLS JOIN DELETE WHERE AND INNER LEFT RIGHT FULL OUTER SELECT ALTER UPDATE DROP OR NOT CREATE RENAME TRUNCATE INSERT
SET GRID CHECK COMMENT AS KEY STUDENT IS LATER GRANT REVOKE DISTINCT ORDER BY SAME CODE WIDTH HEIGHT ALT NAME ALIGN CENTER CONNECT
SUM PIN OWNER LOAN CUSTOMER UPPER LOWER FORMAT PEST PACE CENSUS IDEA PATH WAITS TABLE UNIQUE PRIMARY FOREIGN DEFAULT BORROW DEPOSITOR
RESTART DATABASE SMART CAN BOOTCAMP REST BRANCH ON CASCADE ADD COLUMN MODIFY COUNTRY BOTH NO YES SOON NEVER APPLET CODEBASE CLASSPATH
COURSE HOBBY ENGINEERING MANAGER COMPANY PRODUCT SUPPLIER LOCATE SUBSTRING CONCAT PARAM'''.split())
ORD = {'1': 'first', '2': 'second', '3': 'third'}


def ident(w):
    """getParameter -> get parameter, STUDENT_COURSE -> student course"""
    w = re.sub(r'(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])', ' ', w.replace('_', ' '))
    return ' '.join(p if p.isupper() and p not in SHOUT and len(p) < 5 else p.lower() if len(p) > 1 else p for p in w.split())


def say(t, lesson=''):
    maths, dbms = lesson.startswith('stats'), lesson.startswith('dbms')
    t = ' ' + t.replace('\u00a0', ' ').replace('’', "'") + ' '
    # a few lines that are mostly symbols
    t = t.replace('2.0/3.0', '2.0 or 3.0').replace('GRID / wireless', 'grid or wireless').replace('Blocked / Waiting', 'Blocked, or waiting').replace('#define', 'define')
    t = t.replace('68.6 in', '68.6 inches').replace('try/catch', 'try-catch').replace('Hospital/staff/cse', 'Hospital, staff, cse').replace('Hospital/Staff/cse', 'Hospital, staff, cse')
    t = re.sub(r'(?<=\d) m\b(?=[;.,]| )(?! ?[+×])', ' metres', t) if lesson.startswith('net') else re.sub(r'\bcf\b', 'cumulative frequency', t)
    t = t.replace('Sigma (σ)', 'sigma').replace('sigma (σ)', 'sigma').replace('σ (sigma)', 'sigma').replace('× 1018', '× 10¹⁸').replace('24×7', '24 7').replace('24 × 7', '24 7')
    t = re.sub(r'\brs =', 'r s =', t).replace('(σ)', '').replace('(∪)', '').replace('(∩)', '').replace('(−)', '').replace('2008–09', '2008 to 2009')
    t = t.replace('μ(2)′ + μ(1)′', 'the second factorial moment plus the first').replace('3 : 2 : 1', '3 to 2 to 1').replace('±3 SD', '±3 standard deviations')
    t = re.sub(r'matches (\d+ right rows?) →', r'matches \1, giving', t)
    t = t.replace(' / ', ', ') if re.search(r'[a-z] / [a-z]', t) else t
    t = t.replace('(!x & y) = false & false = false; (x & !y) = true & true = true; false | true = true',
                  'not x and y: false and false gives false. x and not y: true and true gives true. False or true gives true')
    t = t.replace('SELECT * ', 'select star ').replace('import with *', 'import with a star').replace('System.*', 'System dot star')
    t = t.replace('(→→)', '').replace('→→', ' multi-determines ').replace('Thread[#1,main,5,main]', 'thread, number 1, main, 5, main')
    t = t.replace('EXEC (>)', 'exec').replace('EXEC (#)', 'exec').replace('Router>', 'the router prompt').replace(' (#)', '')
    t = t.replace('prints "[" + message', 'prints an opening bracket and the message').replace('prints "]"', 'prints the closing bracket')
    t = re.sub(r'\bdemofun\b', 'demo fun', t)
    t = t.replace('X.super.show()', 'X dot super dot show').replace('1.m bit', '1 point m bit').replace('⋈', '')
    t = re.sub(r'(\w)-(\w)-(\w)-(\w)(?:-(\w))?(?:-(\w))?\b', lambda m: ', '.join(g for g in m.groups() if g) if all(len(g) == 1 for g in m.groups() if g) else m[0], t)
    for k in sorted(WORDS, key=len, reverse=True):
        t = re.sub(r'(?<![\w.])' + re.escape(k) + (r'(?!\w)' if k[-1] != '.' else ''), WORDS[k], t)
    # lists that are cut short
    t = re.sub(r'(, \d+) … (?=\d)', r'\1, and so on to ', t)
    t = t.replace('1,062.5 … June', '1,062.5, and so on to June')
    t = re.sub(r'(?<=\d) … (?=[\d−])', ' to ', t)
    t = re.sub(r'(?<=\d),? ?…(?=[) :]|$)', ', and so on', t)
    # brackets that multiply
    if maths:
        t = re.sub(r'(?<![\w.])(\d+)\((?=[\d−(NnQ])', r'\1 times (', t)
        t = re.sub(r'\)\((?=[\d−kXY])', ') times (', t)
        t = re.sub(r'times \((\d+)\)\((\d+)\)', r'times \1 times \2', t)
    t = t.replace('US$ 20 billion', '20 billion US dollars').replace('AND the address with the mask', 'combine the address with the mask using AND')
    # money and grouped numbers
    t = re.sub(r'₹\s?([\d,.]+)k\b', r'\1 thousand rupees', t).replace('(₹000)', 'in thousand rupees').replace('(₹)', 'in rupees')
    t = re.sub(r'₹\s?([\d,]+(?:\.\d+)?)( (?:lakh|crore|million|billion))?', r'\1\2 rupees', t).replace('₹', 'rupees ')
    t = re.sub(r'\b(\d{1,2}),(\d\d),(\d{3})\b', lambda m: f"{m[1]} lakh" + (f" {int(m[2])} thousand" if int(m[2]) else '') + (f" {int(m[3])}" if int(m[3]) else ''), t)
    t = re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', t)
    t = re.sub(r'\b0,1,1,1\b', '0, 1, 1, 1', t)
    # addresses, dotted names, binary, section numbers
    t = re.sub(r'\b\d+(?:\.\d+){2,}\b', lambda m: ' dot '.join(m[0].split('.')), t)
    if lesson.startswith('net'):  # addresses are read digit by digit
        t = re.sub(r'\b[01]{4,}\b', lambda m: m[0] if m[0] in ('1000', '10000', '100000') else ' '.join(m[0]), t)
    t = re.sub(r'\bport (\d{3,5})\b', lambda m: 'port ' + ' '.join(m[1]), t)
    t = re.sub(r'/(\d\d)\b(?! ?\))', r'slash \1', t) if lesson.startswith('net') else t
    # scripts and bars
    t = re.sub(r'(\w)̄', r'\1 bar', t).replace('Ȳ', 'Y bar').replace('ȳ', 'y bar').replace('ŷ', 'y hat').replace('Ŷ', 'Y hat')
    t = t.replace('CO₂e', 'C O 2 equivalent').replace('CO₂', 'C O 2').replace('(2)′', ' 2 prime').replace('(1)′', ' 1 prime')
    t = re.sub(r'₍|₎', '', t)
    t = re.sub(r'([₀-₉]+)(?:\.([₀-₉]+))?', lambda m: ' ' + ' '.join(SUB[c] for c in m[1]) + (' dot ' + ' '.join(SUB[c] for c in m[2]) if m[2] else '') + ' ', t)
    t = t.replace('²', ' squared').replace('³', ' cubed').replace('ⁿ', ' to the power n').replace('ʳ', ' to the power r')
    t = re.sub(r'([⁰¹⁴-⁹]+)', lambda m: ' to the power ' + ''.join(SUP[c] for c in m[1]), t)
    t = re.sub(r'\^\((.*?)\)', r' to the power \1', t).replace('^', ' to the power ')
    t = t.replace('½', ' half').replace('′', ' prime').replace('°', ' degrees')
    t = re.sub(r'(?<![A-Za-z])(fd|dx|dy|xy|fx|dxdy)(?![A-Za-z])', lambda m: 'd x d y' if m[1] == 'dxdy' else ' '.join(m[1]), t)
    t = re.sub(r'(?<=\d)(?=[A-Z]\d)', ' ', t)
    for g, w in GREEK.items():
        t = t.replace(g, f' {w} ')
    # sums, roots, absolute value
    t = re.sub(r'Σ\s*', ' sum of ', t).replace('√', ' root ').replace('∫', ' the integral of ')
    t = re.sub(r'\|([^|]{1,22})\|(?!\w)', r' the absolute value of \1 ', t) if maths else t.replace('|V|', 'V').replace(' | ', ', ')
    t = t.replace(' | ', ', then ')
    # code and products
    t = re.sub(r'\bn\(n', 'n times (n', t)
    t = re.sub(r'\ba\+\+', 'a plus plus', t)
    t = re.sub(r'(\b[a-z])\+\+', r'\1 plus plus', t)
    t = re.sub(r'\+\+([a-z])\b', r'plus plus \1', t)
    t = re.sub(r'(?<=\s)==(?=[\s:])', 'double equals', t).replace('==', ' double equals ')
    t = re.sub(r'#(?=\d)', ' number ', t)
    t = re.sub(r'(\w)\[(\d+)\]', r'\1 \2', t).replace('[]', '')
    t = re.sub(r'(\w)\((\w[\w ,]*)\)', lambda m: f'{m[1]} of {m[2]}' if maths and len(m[2]) == 1 else f'{m[1]} ({m[2]})', t)
    t = t.replace('()', '')
    t = re.sub(r'\b([A-Za-z]\w*(?:\.[A-Za-z]\w*)+)\b', lambda m: ' dot '.join(ident(x) for x in m[1].split('.')) if m[1] not in ('e.g', 'i.e') else m[1], t)
    # comparisons and arithmetic
    t = t.replace('<=', ' is at most ').replace('>=', ' is at least ').replace('≤', ' is at most ').replace('≥', ' is at least ')
    t = t.replace('≠', ' is not equal to ').replace('≈', ' is about ').replace('∝', ' is proportional to ').replace('±', ' plus or minus ')
    t = t.replace('∩', ' and ').replace('∪', ' or ').replace('∞', ' infinity ')
    t = re.sub(r'\s<\s', ' is less than ', t)
    t = re.sub(r'\s>\s', ' is greater than ', t)
    t = re.sub(r'\s−\s|(?<=[\w)])−(?=[\w(])', ' minus ', t).replace('−', ' minus ')
    t = re.sub(r'\s=\s?|=', ' equals ', t)
    t = re.sub(r'\s?÷\s?', ' divided by ', t)
    t = re.sub(r'(?<=\d)\s?/\s?(?=\d)', ' over ', t)
    t = re.sub(r'\s?×\s?', ' by ' if re.search(r'framework|contingency', t) else ' times ', t)
    t = re.sub(r'\+\s?(?=\d)|\s\+\s', ' plus ', t).replace('+', ' plus ')
    t = re.sub(r'(?<=[\])])/(?=\d)|(?<=\b[Nn])/(?=\d)|/(?=n\b)', ' over ', t)
    t = t.replace('·', ' ').replace('%', ' percent').replace('&', ' and ').replace('@', 'at sign')
    t = re.sub(r'[\[{]', '(', t)
    t = re.sub(r'[\]}]', ')', t)
    # arrows
    t = re.sub(r'(?<=\d) → (?=\d)', ' to ', t)
    t = re.sub(r'(?<=\w)→(?=\w)', ' to ', t)
    t = re.sub(r'\s*→\s*', ' determines ' if dbms and 'Left row' not in t else ', ' if (':' in t and not lesson.startswith('net')) or lesson.startswith(('java', 'stats')) else ' to ', t)
    t = re.sub(r'[↑↓←▲▼*]', ' ', t)
    # words with a slash, ranges, leftover identifiers
    t = re.sub(r'(?<=[a-z]{2})/(?=[a-z]{2})', ' or ', t)
    t = re.sub(r'(?<=\w)/(?=\w)', ' ', t)
    t = re.sub(r'(?<=\d)[–-](?=\d)', ' to ', t)
    t = re.sub(r'\s[–—]\s', ', ', t).replace('–', '-')
    t = re.sub(r"\b\w*(?:_\w+|[a-z][A-Z]\w*)\b", lambda m: m[0] if m[0] in PHON or (m[0].rstrip('s').isupper() and '_' not in m[0]) else ident(m[0]), t)
    t = re.sub(r"\b[A-Z]{2,}s?\b", lambda m: m[0].lower() if m[0].upper() in SHOUT else m[0], t)
    t = re.sub(r'(?<![.\d])0(\d)\b', r'0 \1', t)
    # brackets become short pauses
    t = re.sub(r'\s*\(\s*', ', ', t)
    t = re.sub(r'\s*\)', ',', t)
    t = re.sub(r'…', ', ', t)
    t = re.sub(r'\s+', ' ', t)
    t = re.sub(r'(?:\s*,)+\s*(?=[,.;:!?])', '', t)
    t = re.sub(r'\s+([,.;:!?])', r'\1', t)
    t = re.sub(r'([.;:!?]),', r'\1', t)
    t = re.sub(r'\.\.+', ',', t)
    t = re.sub(r',? (equals|divided by|times),?(?= )', r' \1', t).replace('per kilowatt hours', 'per kilowatt hour')
    return t.strip(' ,')


def phonetic(t):
    """Marks fixed pronunciations the way misaki reads them: [word](/phonemes/)."""
    t = re.sub(r"\b(" + '|'.join(sorted(PHON, key=len, reverse=True)) + r")\b", lambda m: f'[{m[1]}](/{PHON[m[1]]}/)', t)
    # the letter a in maths and code is "ay", not the article
    return re.sub(r'(?<![\w\'])a(?= (?:equals|plus|minus|times|is (?:at most|less|even|greater)|and b\b|now (?:stores|refers)|moved to|was declared|copies)|[,.;:]|$)', '[a](/ˈA/)', t)
