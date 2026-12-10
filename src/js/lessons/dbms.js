/* ===================== INTRODUCTION TO DBMS ===================== */
(function(){
const STU={name:'Student',cols:['Roll_No','Name','Address'],rows:[[1,'Harsh','Delhi'],[2,'Pratik','Bihar'],[3,'Riyanka','Siliguri'],[4,'Deep','Ramnagar'],[5,'Saptarshi','Kolkata'],[6,'Dhanraj','Barabajar']]};
const SC={name:'StudentCourse',cols:['Course_ID','Roll_No'],rows:[[1,1],[2,2],[2,3],[3,4],[1,5],[4,9]]};
const SHOW=[['Roll_No','L','Roll_No'],['Name','L','Name'],['Course_ID','R','Course_ID']];
const Q='SELECT Student.Roll_No, Student.Name, StudentCourse.Course_ID\nFROM Student\n{TYPE} StudentCourse\n  ON Student.Roll_No = StudentCourse.Roll_No;';
const J=(o)=>Object.assign({sim:'join',left:STU,right:SC,lkey:'Roll_No',rkey:'Roll_No',show:SHOW,query:Q},o);
L({id:'dbms:3.2.11',source:'Introduction to DBMS, Module III, 3.2.11',
core:'<b>SQL Joins</b> combine data from two or more tables based on a <b>related column</b> between them. They let a normalised database keep related data in separate tables (less redundancy, more consistency) and connect it when needed. Your book lists four main joins: <b>INNER JOIN</b> returns only rows with matching values in <b>both</b> tables. <b>LEFT JOIN</b> returns <b>all</b> rows of the left table plus matches from the right; where there is no match, the right-side columns are <b>NULL</b>. <b>RIGHT JOIN</b> is the mirror: all rows of the right table. <b>FULL JOIN</b> returns all rows of both tables, with NULL where there is no match.',
terms:[['Left table','the table written after FROM'],['Right table','the table written after JOIN'],['ON condition','which columns must be equal to match'],['NULL','"no value": shown when a row has no partner']],
analogy:{title:'matching hall tickets with the exam attendance sheet',
 story:'<p>The exam office has a list of <b>registered students</b> and a separate <b>attendance sheet</b> of roll numbers that wrote the paper. To print "who attended", the clerk puts the two lists side by side and matches roll numbers. If the principal asks for <b>everyone registered, with attendance if any</b>, the clerk keeps every registered student and writes "—" next to absentees. A roll number on the sheet that is not registered at all (a mistake) only shows up if the clerk is asked to keep every row of the sheet.</p>',
 map:[['Registered list','Left table: Student'],['Attendance sheet','Right table: StudentCourse'],['Matching roll numbers','ON Student.Roll_No = StudentCourse.Roll_No'],['"Who attended" only','INNER JOIN'],['Everyone registered, "—" for absentees','LEFT JOIN with NULL'],['Keep every row of the sheet too','RIGHT / FULL JOIN']],
 limit:'one student can appear in the result more than once if they match several rows on the other side, for example one row per course.'},
watch:Object.assign(J({types:['INNER','LEFT','RIGHT','FULL'],type:'INNER'}),{intro:'Press <b>Play</b>. Each Student row (left) is compared with every StudentCourse row (right). Green = match, red = no match. Switch the join type at the top and play again.'}),
tryit:Object.assign(J({types:['INNER','LEFT','RIGHT','FULL'],type:'LEFT',editable:true,keyOptions:[1,2,3,4,5,6,7,8,9]}),{intro:'Change any Roll_No in the <b>StudentCourse</b> table using the drop-downs, then pick a join type. The animation replays and the result updates.',after:'<b>Why the result changes:</b> a row appears in the result only if the join type keeps it. INNER keeps only matched pairs. LEFT also keeps unmatched left rows (with NULL on the right). RIGHT keeps unmatched right rows (NULL on the left). FULL keeps both. Give two course rows the same Roll_No and that student appears twice.'}),
example:{title:'the query and its output, row by row',
 html:`<div class="tblrow"><table class="t"><tr><th colspan="3">Student</th></tr><tr><th>Roll_No</th><th>Name</th><th>Address</th></tr><tr><td>1</td><td>Harsh</td><td>Delhi</td></tr><tr><td>2</td><td>Pratik</td><td>Bihar</td></tr><tr><td>3</td><td>Riyanka</td><td>Siliguri</td></tr><tr><td>4</td><td>Deep</td><td>Ramnagar</td></tr><tr><td>5</td><td>Saptarshi</td><td>Kolkata</td></tr><tr><td>6</td><td>Dhanraj</td><td>Barabajar</td></tr></table>
<table class="t"><tr><th colspan="2">StudentCourse</th></tr><tr><th>Course_ID</th><th>Roll_No</th></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td></tr><tr><td>2</td><td>3</td></tr><tr><td>3</td><td>4</td></tr><tr><td>1</td><td>5</td></tr><tr><td>4</td><td>9</td></tr></table></div>
<pre class="code">SELECT Student.Roll_No, Student.Name, StudentCourse.Course_ID
FROM Student INNER JOIN StudentCourse
ON Student.Roll_No = StudentCourse.Roll_No;</pre>
<table class="t" style="width:auto"><tr><th>Roll_No</th><th>Name</th><th>Course_ID</th></tr><tr><td>1</td><td>Harsh</td><td>1</td></tr><tr><td>2</td><td>Pratik</td><td>2</td></tr><tr><td>3</td><td>Riyanka</td><td>2</td></tr><tr><td>4</td><td>Deep</td><td>3</td></tr><tr><td>5</td><td>Saptarshi</td><td>1</td></tr></table>
<p><b>INNER JOIN: 5 rows.</b> Dhanraj (6) has no course, and course row with Roll_No 9 has no student, so both are left out.</p>
<p><b>LEFT JOIN: 6 rows</b>: the 5 above + <code>6 | Dhanraj | NULL</code>.</p>
<p><b>RIGHT JOIN: 6 rows</b>: the 5 above + <code>NULL | NULL | 4</code> (Roll_No 9 has no student, so Student columns are NULL).</p>
<p><b>FULL JOIN: 7 rows</b>: the 5 matches + Dhanraj with NULL + course 4 with NULL.</p>
<p class="note"><b>Count check:</b> INNER = matched pairs (5). LEFT = INNER + unmatched left rows (5 + 1). RIGHT = INNER + unmatched right rows (5 + 1). FULL = INNER + both (5 + 1 + 1).</p>`},
compare:{title:'INNER JOIN vs LEFT JOIN',intro:'The two queries differ in one word. Switch between them: the animation below replays and the rows that appear only in LEFT JOIN are shown in pink.',
 items:[{label:'INNER JOIN',html:'<pre class="code">SELECT S.Roll_No, S.Name, C.Course_ID\nFROM Student S\n<mark class="d">INNER</mark> JOIN StudentCourse C\nON S.Roll_No = C.Roll_No;</pre><p>5 rows</p>',effect:'only rows with a partner on <b>both</b> sides survive. Dhanraj (no course) <b>disappears</b>.'},
  {label:'LEFT JOIN',html:'<pre class="code">SELECT S.Roll_No, S.Name, C.Course_ID\nFROM Student S\n<mark class="d">LEFT</mark> JOIN StudentCourse C\nON S.Roll_No = C.Roll_No;</pre><p>6 rows</p>',effect:'every Student row is kept. Dhanraj <b>appears</b> with Course_ID = <b>NULL</b>. The 5 matched rows are exactly the same as INNER JOIN.'}],
 sim:J({types:['INNER','LEFT'],type:'INNER',dwell:1500}),
 rule:'LEFT JOIN = INNER JOIN rows + unmatched rows from the <b>left</b> table with NULLs.'},
quiz:[{q:'Table <b>Emp</b> has 8 employees. Table <b>Dept_Head</b> lists heads for 3 of them (each by EmpID, all valid). How many rows does <code>Emp LEFT JOIN Dept_Head ON Emp.EmpID = Dept_Head.EmpID</code> return?',options:['3','8','11','5'],answer:1,explain:'LEFT keeps all 8 Emp rows; 3 get head data and 5 get NULL.',miss:{0:'3 is the INNER JOIN count (only matches). LEFT JOIN also keeps the 5 unmatched employees.',2:'Rows are matched, not added together; each left row appears once here.',3:'5 is the number of unmatched rows, but the matched 3 are also kept.'},hint:'"all rows from the left table"'},
 {q:'In the lesson\'s data, which row appears in RIGHT JOIN but not in INNER JOIN?',options:['6 | Dhanraj | NULL','NULL | NULL | 4','1 | Harsh | 1','None'],answer:1,explain:'The course row with Roll_No 9 has no student, so RIGHT JOIN keeps it with NULL on the Student side.',miss:{0:'That row comes from LEFT JOIN (unmatched left row).',2:'Harsh matched, so he is in every join type.',3:'RIGHT JOIN keeps the unmatched right row, so there is one extra row.'},hint:'which right-table row had no partner'},
 {q:'Why does a LEFT JOIN show NULL in some columns?',options:['Because the data was deleted','Because the left row had no matching row in the right table, so there is no value to show','Because NULL means zero','Because the query has an error'],answer:1,explain:'NULL fills the right-side columns for unmatched left rows.',miss:{0:'Nothing is deleted; the join only reads the tables.',2:'NULL means "no value", not 0.',3:'It is the normal, correct behaviour of LEFT JOIN.'},hint:'what LEFT JOIN does with a row that has no partner'}],
exam:[{q:'Q. What is a join? Name its types.',marks:'2 marks',a:'<p>A join is used to combine data from two or more tables based on a related column between them. The four main types are: INNER JOIN, LEFT JOIN (left outer join), RIGHT JOIN (right outer join) and FULL JOIN (full outer join).</p>'},
 {q:'Q. Explain different types of SQL joins with examples.',marks:'8 marks',a:`<p><b>SQL Joins</b> combine data from two or more tables based on a related column. They help keep a normalised database (less redundancy, more consistency) because related data is stored in different tables and connected when needed. <b>Purpose:</b> retrieve data from multiple related tables, preserve normalisation and avoid duplication and inconsistency.</p>
<p>Tables used: <b>Student</b>(Roll_No, Name) with rolls 1–6 and <b>StudentCourse</b>(Course_ID, Roll_No) with rolls 1, 2, 3, 4, 5, 9.</p>
<p><b>1. INNER JOIN:</b> returns only records with matching values in both tables.</p><pre class="code">SELECT table1.column, table2.column FROM table1
INNER JOIN table2 ON table1.common_column = table2.common_column;</pre><p>Result: rolls 1–5 (5 rows).</p>
<p><b>2. LEFT JOIN:</b> returns all rows from the left table and matching rows from the right; NULL for right columns when there is no match. Result: rolls 1–5 + (6, Dhanraj, NULL).</p>
<p><b>3. RIGHT JOIN:</b> returns all rows from the right table and matching rows from the left; NULL for left columns when there is no match. Result: rolls 1–5 + (NULL, NULL, 4).</p>
<p><b>4. FULL JOIN:</b> returns all rows from both tables; NULL wherever there is no match. Result: 7 rows.</p>
<pre class="diagram">  INNER        LEFT         RIGHT        FULL
  ( A(█)B )   (█A█)B )    ( A(█B█)     (█A██B█)
  only common  all of A     all of B     all of both</pre>`}]
});

/* ---------- 3.1.2 Keys ---------- */
const KT={cols:['StudID','Roll_No','Name','Email','Dept'],rows:[[1,11,'Tom','abc@gmail.com','CS'],[2,12,'Nick','xyz@gmail.com','IT'],[3,13,'Dans','mno@gmail.com','CS'],[4,14,'Tom','tom2@gmail.com','IT']]};
function keyCheck(sel){const cols=KT.cols.map((c,i)=>i).filter(i=>sel[i]);if(!cols.length)return{type:'none'};
  const uniq=cs=>{const seen=new Set();for(const r of KT.rows){const k=cs.map(i=>r[i]).join('|');if(seen.has(k))return false;seen.add(k);}return true;};
  const dupRows=[];{const m={};KT.rows.forEach((r,ri)=>{const k=cols.map(i=>r[i]).join('|');(m[k]=m[k]||[]).push(ri);});Object.values(m).forEach(a=>{if(a.length>1)dupRows.push(...a);});}
  if(!uniq(cols))return{type:'not',dupRows,cols};
  // minimal? every proper subset (remove one col) must not be unique
  const minimal=cols.length===1||cols.every(c=>!uniq(cols.filter(x=>x!==c)));
  return{type:minimal?'cand':'super',cols,dupRows,extra:minimal?[]:cols.filter(c=>uniq(cols.filter(x=>x!==c)))};}
L({id:'dbms:3.1.2',source:'Introduction to DBMS, Module III, 3.1.2',
core:'A <b>key</b> is an attribute or a set of attributes used to <b>uniquely identify each row</b> (tuple) in a table. Keys ensure no duplicate records, let each record be identified and referenced, and keep relationships between tables consistent (referential integrity). Your book lists <b>seven</b> types: <b>Super key</b> (any set of attributes that uniquely identifies a row, may contain extra attributes), <b>Candidate key</b> (a minimal set that uniquely identifies a row; there can be several), <b>Primary key</b> (the candidate key chosen; unique, not NULL, only one per table), <b>Alternate key</b> (candidate keys not chosen as primary), <b>Foreign key</b> (attribute that links to the primary key of another table), <b>Composite key</b> (two or more attributes that are unique only together) and <b>Unique key</b> (values must be unique but one NULL is allowed; a table can have many).',
terms:[['Tuple','a row of a table'],['Minimal','no attribute can be removed and still stay unique'],['Referential integrity','a foreign key value must exist in the referenced table'],['NULL','missing / unknown value']],
analogy:{title:'identifying a student in college',
 story:'<p>The college can identify you by your <b>enrolment number</b>, your <b>roll number</b>, or your <b>college email</b>. Each alone is enough. "Roll number + name" also identifies you, but the name is unnecessary extra. The office picks the enrolment number as the official ID on every form. The library card stores your enrolment number to point back to the student register. In the exam hall, neither "room" nor "seat" alone identifies you, but "room + seat" together does.</p>',
 map:[['Enrolment no., roll no., email: each enough alone','Candidate keys'],['Roll no. + name (extra info)','Super key (not minimal)'],['Enrolment no. chosen as official ID','Primary key'],['Roll no. and email, not chosen','Alternate keys'],['Enrolment no. stored on the library card','Foreign key'],['Room + seat together','Composite key']],
 limit:'in a real college two students may share an email by mistake; in a database the UNIQUE constraint would reject the second one.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Super, candidate, primary, alternate, foreign, composite and unique keys on one Student table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Keys pick out one row'},
  {id:'h',kind:'box',x:480,y:120,w:720,h:44,text:'Roll_No | Aadhaar | Email | Name | Branch_ID',size:15,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:166,w:720,h:40,text:'101 | 4521… | asha@… | Asha | B1',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:208,w:720,h:40,text:'102 | 7788… | ravi@… | Ravi | B2',size:14,fill:'#ffffff'},
  {id:'k',kind:'text',x:480,y:290,size:17,text:'',o:0},
  {id:'kd',kind:'text',x:480,y:330,size:14,text:'',o:0},
  {id:'b',kind:'box',x:480,y:420,w:520,h:56,text:'Branch(Branch_ID, Branch_Name)',size:15,fill:'#fdf3d8',o:0},
  {id:'fk',kind:'flow',x0:830,y0:225,x1:630,y1:420,art:'dot',n:2,period:1.3,arc:.5,o:0}
 ],
 steps:[
  {cap:'A <b>key</b> is one or more attributes that uniquely identify a row. A <b>super key</b> is any such set, even with extra columns, like {Roll_No, Name}.',
   to:{k:{o:1,text:'super key: {Roll_No, Name} — unique, but has an extra column'},kd:{o:1,text:'keys stop duplicates and let tables refer to rows'}}},
  {cap:'A <b>candidate key</b> is a minimal super key. Roll_No, Aadhaar and Email each work alone, so there are three candidates.',
   to:{k:{text:'candidate keys: Roll_No · Aadhaar · Email'},kd:{text:'minimal: remove any column and it stops being unique'}}},
  {cap:'The chosen candidate is the <b>primary key</b> (unique, never NULL, one per table). The others are <b>alternate keys</b>. A <b>unique key</b> must be unique but allows one NULL.',
   to:{k:{text:'primary key: Roll_No · alternate keys: Aadhaar, Email'},kd:{text:'unique key: values unique, one NULL allowed, many per table'},r1:{fill:'#eaf2e6'}}},
  {cap:'A <b>foreign key</b> (Branch_ID) points to another table\'s primary key. A <b>composite key</b> uses two or more columns that are unique only together.',
   to:{k:{text:'foreign key: Branch_ID → Branch'},kd:{text:'composite key: e.g. (Roll_No, Course_ID) in an Enrolment table'},b:{o:1,d:.2},fk:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Tick one or more columns. The model checks the sample rows and tells you whether your choice is a super key, a candidate key or not a key.',
 inputs:KT.cols.map((c,i)=>({id:i,type:'toggle',label:c,value:i===2})),
 compute:v=>{const r=keyCheck(v);const sel=KT.cols.map((c,i)=>i).filter(i=>v[i]);
  let t='<table class="t" style="font-size:14px"><tr>'+KT.cols.map((c,i)=>'<th class="'+(v[i]?'hl':'')+'">'+c+'</th>').join('')+'</tr>'+KT.rows.map((row,ri)=>'<tr>'+row.map((x,ci)=>'<td class="'+(v[ci]?(r.dupRows&&r.dupRows.includes(ri)?'bad':'good'):'')+'">'+x+'</td>').join('')+'</tr>').join('')+'</table>';
  const name=sel.map(i=>KT.cols[i]).join(', ');
  const verdict={none:'Nothing selected',not:'❌ Not a key',super:'Super key (not minimal)',cand:sel.length>1?'✔ Candidate key (composite)':'✔ Candidate key'}[r.type];
  const note={none:'Tick a column.',not:'{'+name+'} has <b>duplicate</b> values in the red rows, so it cannot identify each row uniquely.',super:'{'+name+'} is unique, so it is a <b>super key</b>. But it is <b>not minimal</b>: you can remove <b>'+(r.extra||[]).map(i=>KT.cols[i]).join(' or ')+'</b> and it stays unique. Every candidate key is a super key, not every super key is a candidate key.',cand:'{'+name+'} is unique and <b>minimal</b> (removing any column breaks uniqueness), so it is a <b>candidate key</b> and could be chosen as the primary key.'+(sel.length>1?' Because it has more than one column, it is also a <b>composite key</b>.':'')}[r.type];
  return{svg:'<div style="width:100%">'+t+'<p style="font-size:13px;color:#5b6475">Green = values unique so far · red = duplicate combination</p></div>',outs:[['Your selection','{'+(name||'—')+'}'],['Verdict',verdict]],note:'<b>Why:</b> '+note+' (Tip: try Name alone, then Name + Dept, then Roll_No + Name.)'};}},
example:{title:'finding all the keys of two related tables',
 html:`<div class="tblrow"><table class="t"><tr><th colspan="2">Department</th></tr><tr><th>DeptCode 🔑</th><th>DeptName</th></tr><tr><td>001</td><td>Science</td></tr><tr><td>002</td><td>English</td></tr><tr><td>005</td><td>Computer</td></tr></table>
<table class="t"><tr><th colspan="5">Teacher</th></tr><tr><th>TeacherID 🔑</th><th>Fname</th><th>Lname</th><th>Email</th><th>DeptCode 🔗</th></tr><tr><td>8002</td><td>David</td><td>Warner</td><td>dw@x.edu</td><td>001</td></tr><tr><td>8017</td><td>Sara</td><td>Joseph</td><td>sj@x.edu</td><td>002</td></tr><tr><td>8009</td><td>Mike</td><td>Drunton</td><td>NULL</td><td>005</td></tr></table></div>
<ol class="steps-list"><li><b>Candidate keys of Teacher:</b> {TeacherID}. Email would be unique, but it has a NULL, so it cannot be a primary key: make it a <b>Unique key</b>.</li><li><b>Primary key:</b> TeacherID (unique, never NULL).</li><li><b>Super keys:</b> {TeacherID}, {TeacherID, Fname}, {TeacherID, Lname, DeptCode} … any set that contains TeacherID.</li><li><b>Foreign key:</b> Teacher.DeptCode references Department.DeptCode. Inserting a teacher with DeptCode 009 would be <b>rejected</b> because 009 is not in Department.</li><li><b>Composite key example:</b> in a table TeachesCourse(TeacherID, Course_ID), neither column alone is unique, but the pair is.</li></ol>
<pre class="code">CREATE TABLE Teacher (
  TeacherID INT PRIMARY KEY,
  Fname VARCHAR(20), Lname VARCHAR(20),
  Email VARCHAR(40) UNIQUE,
  DeptCode CHAR(3) REFERENCES Department(DeptCode)
);</pre>`},
compare:{title:'primary key vs unique key',intro:'Both stop duplicate values. The highlighted rule is where they differ.',
 items:[{label:'PRIMARY KEY',html:'<pre class="code">StudID INT <mark class="d">PRIMARY KEY</mark></pre><p>Duplicates: not allowed</p><p>NULL: <mark class="d">not allowed</mark></p><p>How many per table: <mark class="d">only one</mark></p>',effect:'inserting a row with StudID = NULL is <b>rejected</b>. Every row must have a value, because the primary key is the official identity of the row.'},
  {label:'UNIQUE key',html:'<pre class="code">Email VARCHAR(40) <mark class="d">UNIQUE</mark></pre><p>Duplicates: not allowed</p><p>NULL: <mark class="d">one NULL allowed</mark></p><p>How many per table: <mark class="d">many</mark></p>',effect:'a student without an email can be stored with Email = NULL. Two students with the same email are still rejected. A table can have several UNIQUE columns.'}],
 rule:'every primary key is unique, but a unique key is not a primary key: it allows a NULL and there can be many.'},
quiz:[{q:'Table <b>Book</b>(ISBN, Title, Author, Copy_No). ISBN is unique for every row. Which of these is a <b>super key but not a candidate key</b>?',options:['{ISBN}','{ISBN, Title}','{Title}','{Author}'],answer:1,explain:'{ISBN, Title} is unique, but Title is extra, so it is not minimal.',miss:{0:'{ISBN} is unique and minimal: that is a candidate key.',2:'Two books can share a title, so {Title} is not unique at all.',3:'An author can write many books, so {Author} is not unique.'},hint:'unique + has an unnecessary attribute'},
 {q:'Table <b>Enrolment</b>(Student_ID, Course_ID, Grade). A student takes many courses and a course has many students. What is the best primary key?',options:['Student_ID','Course_ID','{Student_ID, Course_ID} as a composite key','Grade'],answer:2,explain:'Neither column alone is unique, but the pair is.',miss:{0:'One student appears in many rows (one per course), so Student_ID repeats.',1:'One course appears in many rows (one per student).',3:'Many students can get the same grade.'},hint:'which combination never repeats'},
 {q:'Teacher.DeptCode references Department.DeptCode. What happens if you insert a teacher with a DeptCode that is not in Department?',options:['It is accepted and DeptCode becomes NULL','It is rejected because it breaks referential integrity','Department gets a new row automatically','The primary key of Teacher changes'],answer:1,explain:'A foreign key value must exist in the referenced primary key.',miss:{0:'The DBMS does not silently change values; it rejects the insert.',2:'Foreign keys do not create rows in the parent table.',3:'The foreign key does not affect Teacher\'s own primary key.'},hint:'what a foreign key guarantees'}],
exam:[{q:'Q. Differentiate between primary key and foreign key.',marks:'3 marks',a:'<table class="t"><tr><th>Primary key</th><th>Foreign key</th></tr><tr><td>Uniquely identifies each record in its own table.</td><td>Attribute in one table that links to the primary key of another table.</td></tr><tr><td>Must be unique and cannot be NULL.</td><td>Values may repeat (and may be NULL).</td></tr><tr><td>Only one per table.</td><td>A table can have several foreign keys.</td></tr><tr><td>Ensures entity integrity.</td><td>Ensures referential integrity.</td></tr></table>'},
 {q:'Q. What is a key? Explain the different types of keys in DBMS with examples.',marks:'8 marks',a:`<p>A <b>key</b> is an attribute or set of attributes used to uniquely identify each row (tuple) in a table. Keys ensure that no duplicate records exist, each record can be identified and referenced, and relationships between tables stay consistent through referential integrity. Example: Roll_No identifies each student.</p>
<p>Example table: Student(<u>StudID</u>, Roll_No, Name, Email).</p>
<ol><li><b>Primary key:</b> column(s) that uniquely identify each record. No duplicates, no NULL, only one per table. e.g. StudID.</li>
<li><b>Super key:</b> a set of one or more attributes that uniquely identifies a record; may contain extra attributes. e.g. {StudID, Name}. Every primary key is a super key, but not every super key is a primary key.</li>
<li><b>Candidate key:</b> minimal attribute(s) that can uniquely identify a record; there can be many. e.g. StudID, Roll_No, Email.</li>
<li><b>Alternate key:</b> candidate keys not chosen as primary key. e.g. Roll_No, Email.</li>
<li><b>Foreign key:</b> attribute in one table that links to the primary key of another table; maintains referential integrity. e.g. Teacher.DeptCode → Department.DeptCode.</li>
<li><b>Composite key:</b> two or more attributes that together uniquely identify a record. e.g. {Student_ID, Course_ID} in a registration table.</li>
<li><b>Unique key:</b> all values unique but one NULL is allowed; a table can have many. e.g. Email UNIQUE.</li></ol>
<pre class="diagram">Super keys ⊇ Candidate keys = Primary key + Alternate keys
Student(StudID🔑, Roll_No, Email)  ◀── Library(BookNo, StudID🔗)</pre>`}]
});

/* ---------- 4.2.3 First Normal Form ---------- */
const T=(cols,rows,cls)=>'<table class="t" style="width:auto;min-width:260px"><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+rows.map((r,ri)=>'<tr>'+r.map((c,ci)=>'<td class="'+((cls&&cls(ri,ci,c))||'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table>';
const designs=[
 {name:'(a) Several skills in one cell',cols:['Roll_No','Name','Skills'],rows:[[1,'Asha','Java, C++'],[2,'Bilal','PHP'],[3,'Chitra','HTML, PHP, ASP']],bad:(ri,ci,c)=>ci===2&&String(c).includes(',')?'bad':'',nf:false,q:"SELECT Name FROM Student WHERE Skills LIKE '%PHP%';",qn:'Works by text matching only. Searching for "C" would also match "C++". Removing one skill means editing a text list. Counting students per skill needs string splitting.',why:'The Skills column holds <b>multiple values in one cell</b>, so it is not atomic. This violates 1NF.'},
 {name:'(b) Repeating columns Skill1, Skill2, Skill3',cols:['Roll_No','Name','Skill1','Skill2','Skill3'],rows:[[1,'Asha','Java','C++',''],[2,'Bilal','PHP','',''],[3,'Chitra','HTML','PHP','ASP']],bad:(ri,ci)=>ci>=2?'bad':'',nf:false,q:"SELECT Name FROM Student WHERE Skill1='PHP' OR Skill2='PHP' OR Skill3='PHP';",qn:'Every query must check all three columns. A student with a 4th skill needs a new column (ALTER TABLE). Many cells stay empty.',why:'Each cell is single, but Skill1–Skill3 are a <b>repeating group</b> of the same kind of data. 1NF aims to eliminate repeating groups, so this design is not accepted as proper 1NF.'},
 {name:'(c) One row per skill (1NF)',cols:['Roll_No','Name','Skill'],rows:[[1,'Asha','Java'],[1,'Asha','C++'],[2,'Bilal','PHP'],[3,'Chitra','HTML'],[3,'Chitra','PHP'],[3,'Chitra','ASP']],bad:(ri,ci)=>ci===2?'good':'',nf:true,q:"SELECT Name FROM Student WHERE Skill = 'PHP';",qn:'Simple and exact. Add or remove a skill by inserting or deleting one row. Each row is unique by the composite key {Roll_No, Skill}.',why:'Every cell holds <b>one atomic value</b> and every row is unique (key: Roll_No + Skill). This satisfies 1NF. (Name now repeats; later normal forms deal with that.)'}];
L({id:'dbms:4.2.3',source:'Introduction to DBMS, Module IV, 4.2.3',
core:'<b>First Normal Form (1NF)</b> is the foundational step of normalisation. It makes sure data is stored in the simplest form by <b>eliminating repeating groups</b> and making every attribute hold <b>only a single (atomic) value</b>. Rules from your book: <b>(1)</b> each cell contains only a single atomic value; a column cannot hold "Java, C++". <b>(2)</b> each record (row) must be unique, usually identified by a primary key. If a column contains lists or multiple values, the table violates 1NF.',
terms:[['Atomic value','a value that cannot be divided further in that column'],['Repeating group','the same kind of data stored many times in one row'],['Normalisation','organising tables to reduce redundancy and anomalies'],['Composite key','key made of two or more columns']],
analogy:{title:'a shopping list written one item per line',
 story:'<p>Your mother writes the grocery list as "Rice, dal, sugar, oil" on one line. At the shop you cannot tick off "sugar" alone; you scribble over the line. If she writes one item per line, you can tick each item, add a new line for "salt" and count items easily. Nothing was lost; it just became easy to search and change.</p>',
 map:[['"Rice, dal, sugar, oil" on one line','A cell with many values ("Java, C++")'],['One item per line','One atomic value per cell, one row per value'],['Ticking off one item','Updating or deleting one value without touching others'],['Adding "salt" as a new line','INSERT one new row, no table change'],['Lines numbered so none is duplicated','Each row unique (primary key)']],
 limit:'a database often moves the repeated data into a separate table, which a single shopping list does not need.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. First Normal Form: one atomic value per cell and a unique row for every record.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'First Normal Form (1NF)'},
  {id:'h',kind:'box',x:480,y:130,w:480,h:42,text:'Roll | Name | Course',size:15,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:174,w:480,h:40,text:'1 | Asha | Java, C++',size:15,fill:'#f8e3dc'},
  {id:'r2',kind:'box',x:480,y:216,w:480,h:40,text:'2 | Ravi | Python',size:15,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:258,w:480,h:40,text:'',size:15,fill:'#ffffff',o:0},
  {id:'x',art:'cross',x:760,y:174,s:.5},
  {id:'nt',kind:'text',x:480,y:350,size:16,text:'"Java, C++" is a list in one cell: not 1NF'},
  {id:'k',kind:'text',x:480,y:420,size:15,o:0,text:'key now (Roll, Course): every row unique'}
 ],
 steps:[
  {cap:'1NF rule one: every cell holds a <b>single atomic value</b>. A Course cell holding "Java, C++" breaks it.',to:{}},
  {cap:'Fix: give each value its own row. Asha now has one row for Java and one for C++.',
   to:{x:{o:0},r1:{text:'1 | Asha | Java',fill:'#eaf2e6'},r2:{text:'1 | Asha | C++',fill:'#eaf2e6',d:.3},r3:{o:1,text:'2 | Ravi | Python',d:.5},nt:{text:'one value per cell: now in 1NF'}}},
  {cap:'Rule two: every row must be <b>unique</b>, usually through a primary key. Here (Roll, Course) identifies each row.',to:{k:{o:1,d:.2}}}
 ]},
tryit:{sim:'model',intro:'Choose a table design for "students and their skills". See whether it is in 1NF and how hard a simple query becomes.',
 inputs:[{id:'d',type:'select',label:'Design',options:designs.map(d=>d.name),value:0}],
 compute:v=>{const d=designs[v.d];return{svg:'<div style="width:100%">'+T(d.cols,d.rows,d.bad)+'<pre class="code" style="font-size:13px;white-space:pre-wrap">'+d.q+'</pre></div>',outs:[['In 1NF?',d.nf?'Yes ✔':'No ✘'],['Rows',d.rows.length,''],['Query to find PHP students',d.nf?'simple =':'awkward']],note:'<b>Why:</b> '+d.why+' <b>Query:</b> '+d.qn};}},
example:{title:'convert an unnormalised order table into 1NF',
 html:`<p><b>Unnormalised table</b> (one row per order):</p>
${T(['Order_ID','Customer','Phone','Items'],[[101,'Ravi','98111, 98222','Pen, Notebook'],[102,'Meena','97333','Bag']],(r,c)=>c>=2&&r===0?'bad':'')}
<p><b>Step 1: find multi-valued cells.</b> Phone (two numbers) and Items (two items) in order 101.</p>
<p><b>Step 2: make each value atomic.</b> A simple way that follows your book's rule is one row per item, and keep one phone per row in a separate table so items and phones do not multiply each other:</p>
<div class="tblrow">${T(['Order_ID 🔑','Item 🔑','Customer'],[[101,'Pen','Ravi'],[101,'Notebook','Ravi'],[102,'Bag','Meena']],()=>'good')}${T(['Customer 🔑','Phone 🔑'],[['Ravi','98111'],['Ravi','98222'],['Meena','97333']],()=>'good')}</div>
<p><b>Step 3: check uniqueness.</b> Keys: {Order_ID, Item} and {Customer, Phone}. No duplicates. Both tables are in <b>1NF</b>.</p>
<p class="note">Why not put both phones and both items in one table? You would need 2 × 2 = 4 rows for order 101, repeating every combination. Separating them avoids that.</p>`},
compare:{title:'before 1NF vs after 1NF',intro:'Same information. The highlighted cells show what changed.',
 items:[{label:'Before 1NF',html:T(['Course','Content'],[['Programming','<mark class="d">Java, C++</mark>'],['Web','<mark class="d">HTML, PHP, ASP</mark>']]),effect:'one cell holds a <b>list</b>. To delete only "PHP" you must edit text inside a cell, and a query must use LIKE \'%PHP%\'.'},
  {label:'After 1NF',html:T(['Course','Content'],[['Programming','<mark class="d">Java</mark>'],['Programming','<mark class="d">C++</mark>'],['Web','<mark class="d">HTML</mark>'],['Web','<mark class="d">PHP</mark>'],['Web','<mark class="d">ASP</mark>']]),effect:'one value per cell, so each fact is one row. Deleting "PHP" = deleting one row; searching = WHERE Content = \'PHP\'. The cost: Course repeats in more rows.'}],
 rule:'1NF is about <b>cells</b> (one value each) and <b>rows</b> (unique). It is not yet about removing repeated values across rows.'},
quiz:[{q:'Which table violates 1NF?',options:['Student(Roll, Name) with values (1, "Asha")','Student(Roll, Phones) with values (1, "98111, 98222")','Student(Roll, Name, City) with values (1, "Asha", "Pune")','Marks(Roll, Subject, Marks) with values (1, "DBMS", 78)'],answer:1,explain:'Phones holds two values in one cell.',miss:{0:'Every cell holds one value.',2:'Every cell holds one value; City is a single value.',3:'Each cell is atomic and the row is unique by {Roll, Subject}.'},hint:'a cell with a comma-separated list'},
 {q:'A table Employee(EmpID, Name, Skill1, Skill2, Skill3) has one value per cell. Why is it still a poor design for 1NF?',options:['Because EmpID is not unique','Because Skill1–Skill3 are a repeating group of the same kind of data','Because Name is too long','Because it has five columns'],answer:1,explain:'1NF aims to eliminate repeating groups; skills should be one row per skill.',miss:{0:'Nothing says EmpID repeats; the problem is the skill columns.',2:'Length of values is not a 1NF rule.',3:'The number of columns does not decide 1NF.'},hint:'"eliminating repeating groups"'},
 {q:'After splitting Course/Content into one row per content, what is the primary key?',options:['Course','Content','{Course, Content}','There is no key'],answer:2,explain:'Course repeats and Content could repeat across courses; together they are unique.',miss:{0:'Programming appears twice, so Course alone is not unique.',1:'The same topic could be taught in two courses, so Content alone is not safe.',3:'Rule 2 of 1NF needs each row to be uniquely identifiable.'},hint:'which combination never repeats'}],
exam:[{q:'Q. Define First Normal Form.',marks:'2 marks',a:'<p>A table is in First Normal Form (1NF) if every cell contains only a single (atomic) value, there are no repeating groups, and each row is unique (identified by a primary key). For example, a cell must not contain "Java, C++".</p>'},
 {q:'Q. Explain First Normal Form with an example.',marks:'5 marks',a:`<p><b>1NF</b> is the foundational step of normalisation. It ensures that all data in a table is stored in the simplest possible form, eliminating repeating groups and ensuring that each attribute holds only a single value.</p>
<p><b>Rules of 1NF:</b></p><ol><li>Each cell should contain only a single (atomic) value. No column should hold multiple values or sets of values.</li><li>Each record (row) must be unique, often identified using a primary key.</li></ol>
<p><b>Example (before 1NF):</b></p>${T(['Course','Content'],[['Programming','Java, C++'],['Web','HTML, PHP, ASP']])}
<p>The Content column contains multiple values in a single cell, so it violates 1NF.</p>
<p><b>After applying 1NF:</b></p>${T(['Course','Content'],[['Programming','Java'],['Programming','C++'],['Web','HTML'],['Web','PHP'],['Web','ASP']])}
<p>Now every cell is atomic and {Course, Content} uniquely identifies each row, so the table is in 1NF. Benefits: simple, exact queries and easy insertion/deletion of single values.</p>`}]
});
})();
(function(){
const tb=(cols,rows,cls)=>'<table class="t" style="width:auto;min-width:260px;font-size:14px"><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+rows.map((r,ri)=>'<tr>'+r.map((c,ci)=>'<td'+((cls&&cls(ri,ci,c))?' style="background:'+cls(ri,ci,c)+'"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</table>';
window.dTb=tb;
L({id:'dbms:1.1.1',source:'Introduction to DBMS, Module I, Unit 1.1 introduction + 1.1.1',
core:`<b>Unit idea:</b> a <b>DBMS</b> is software that stores, organises and manages data, and sits <b>between users/applications and the database</b>. <b>Key functions</b>: data storage and retrieval, data manipulation, data integrity and security, <b>concurrency control</b> (many users at once without conflict), <b>backup and recovery</b>. <b>Types</b>: <b>hierarchical</b> (tree, parent-child), <b>network</b> (graph, many-to-many), <b>relational</b> (tables, SQL), <b>object-oriented</b>, <b>NoSQL</b> (documents, graphs, key-value). Examples: relational Oracle, MySQL, PostgreSQL, SQL Server; NoSQL MongoDB, Cassandra, Redis; cloud Amazon RDS, Google Cloud SQL, Azure SQL Database.<br><b>1.1.1:</b> mainframes used inverted list, hierarchical, network and relational databases. <b>Hierarchical</b> suits a fixed structure such as a <b>Bill of Materials</b> (assembly → components → subcomponents). <b>RDBMS</b> advantage: <b>non-navigational</b>; in a hierarchical DB the programmer must know the structure and walk from the <b>root segment</b> through every intermediate segment. <b>Terms</b>: <b>data</b> = raw facts (IP address, cookie, name); <b>information</b> = processed, meaningful data ("men aged 20-25 visit most"). A <b>database</b> is an organised collection of related data (tables, views, schemas, reports), e.g. a college database. <b>DDL</b> defines structure: CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME. <b>DML</b> works on data: SELECT, INSERT, UPDATE, DELETE, MERGE (upsert), CALL, EXPLAIN PLAN, LOCK TABLE. <b>DBMS functions</b>: data definition, data updating, data retrieval, user administration. <b>Relational structures</b>: database; <b>table</b> (rows = records, columns = attributes, cell = atomic value); table types <b>base, temporary, result</b>; <b>index</b> for speed and uniqueness: <b>primary, secondary, clustering</b>; <b>dense</b> (entry for every key) vs <b>sparse</b> (some keys); <b>multilevel</b> for large data. <b>Keys</b>: <b>primary key</b> (only one per table, unique, no NULL, e.g. employee number) and <b>foreign key</b> (refers to a primary/unique key of another table, e.g. EMP.deptno → DEPT).`,
terms:[['DBMS','software to create, define and manipulate databases'],['Data vs information','raw facts vs processed meaning'],['DDL','defines structure: CREATE, ALTER, DROP...'],['DML','works on data: SELECT, INSERT, UPDATE, DELETE...'],['Index','structure for faster retrieval / uniqueness'],['Dense / sparse index','entry for every key / for some keys'],['Primary key','unique, not NULL, one per table'],['Foreign key','refers to a key in another table']],
analogy:{title:'the college office and its almirah',
 story:`<p>The college office keeps student registers in a big almirah (the database). Students never open the almirah themselves; they ask the office clerk (DBMS), who finds, adds or corrects entries, keeps the keys, and lets two clerks work without tearing the same page. Setting up a new register with printed columns is DDL; writing, correcting or reading entries is DML. The index tab on the side of each register is the index; each student's roll number is the primary key; the "Dept code" written in the student register that points to the department register is a foreign key.</p>`,
 map:[['Almirah of registers','database'],['Office clerk','DBMS'],['Making a new register with columns','DDL (CREATE)'],['Writing/correcting entries','DML (INSERT/UPDATE)'],['Side index tabs','index'],['Roll number','primary key'],['Dept code pointing to dept register','foreign key']],
 limit:'a real DBMS also controls many users at once, recovers after crashes and checks rules automatically.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Data vs information, what a DBMS does, and the two kinds of commands: DDL and DML.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Data becomes information'},
  {id:'r1',kind:'box',x:170,y:150,w:240,h:44,text:'192.168.1.4 · cookie',size:14,fill:'#f3eadb'},
  {id:'r2',kind:'box',x:170,y:210,w:240,h:44,text:'Asha · 21 · male? female?',size:14,fill:'#f3eadb'},
  {id:'r3',kind:'box',x:170,y:270,w:240,h:44,text:'Ravi · 24 · visits: 9',size:14,fill:'#f3eadb'},
  {id:'dl',kind:'text',x:170,y:110,size:15,text:'data = raw facts'},
  {id:'db',art:'db',x:480,y:220,s:1.1,label:'DBMS',ly:62},
  {id:'f1',kind:'flow',x0:300,y0:210,x1:420,y1:210,art:'dot',n:3,period:1.2,arc:0},
  {id:'f2',kind:'flow',x0:540,y0:210,x1:660,y1:210,art:'dot',n:3,period:1.2,arc:0,o:0},
  {id:'inf',kind:'box',x:800,y:210,w:290,h:70,text:'men aged 20–25 visit most',sub:'information = processed, meaningful',size:14,fill:'#eaf2e6',o:0},
  {id:'u1',art:'user',x:480,y:390,s:.7,o:0,label:'users / apps',ly:60},
  {id:'fu',kind:'flow',x0:480,y0:350,x1:480,y1:290,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'fn',kind:'text',x:480,y:480,size:14,o:0,text:'functions: data definition · updating · retrieval · user administration'},
  {id:'ddl',kind:'box',x:245,y:200,w:430,h:120,text:'DDL: shape of the data',sub:'CREATE · ALTER · DROP · TRUNCATE · COMMENT · RENAME',size:16,fill:'#e4edf6',o:0,s:.6},
  {id:'dml',kind:'box',x:715,y:200,w:430,h:120,text:'DML: the data itself',sub:'SELECT · INSERT · UPDATE · DELETE · MERGE · CALL',size:16,fill:'#fdf3d8',o:0,s:.6},
  {id:'hi',kind:'text',x:480,y:330,size:15,o:0,text:'hierarchical DB: walk from the root through every segment'},
  {id:'re',kind:'text',x:480,y:360,size:15,o:0,text:'relational DB: just ask for the rows (non-navigational)'}
 ],
 steps:[
  {cap:'<b>Data</b> is raw facts: an IP address, a cookie, a name and age. On its own it does not tell you much.',to:{}},
  {cap:'A <b>DBMS</b> stores this data in an organised <b>database</b> and turns it into <b>information</b>: processed, meaningful facts such as "men aged 20–25 visit most".',
   to:{f2:{o:1,d:.3},inf:{o:1,d:.8}}},
  {cap:'The DBMS sits between users or applications and the database. Its jobs: <b>data definition, updating, retrieval and user administration</b>.',
   to:{u1:{o:1,d:.2},fu:{o:1,d:.5},fn:{o:1,d:1}}},
  {cap:'Two kinds of commands. <b>DDL</b> defines the structure. <b>DML</b> works on the rows. A relational DB is <b>non-navigational</b>: unlike a hierarchical DB you do not walk the tree from the root.',
   to:{title:{text:'DDL vs DML'},r1:{o:0},r2:{o:0},r3:{o:0},dl:{o:0},db:{o:0},f1:{o:0},f2:{o:0},inf:{o:0},u1:{o:0},fu:{o:0},fn:{o:0},ddl:{o:1,s:1,d:.3},dml:{o:1,s:1,d:.6},hi:{o:1,d:1.2},re:{o:1,d:1.6}}}
 ]},
tryit:{sim:'model',intro:'Run one command on the Student table and see whether it is DDL or DML and what changes.',
 inputs:[{id:'c',label:'Command',type:'select',options:['SELECT * FROM Student WHERE Dept=\'CS\'','INSERT INTO Student VALUES (4,\'Meena\',\'CS\')','INSERT INTO Student VALUES (2,\'Ravi\',\'IT\')','UPDATE Student SET Dept=\'IT\' WHERE Roll=3','DELETE FROM Student WHERE Roll=1','ALTER TABLE Student ADD Phone VARCHAR(10)','TRUNCATE TABLE Student','DROP TABLE Student'],value:0}],
 compute:v=>{let cols=['Roll (PK)','Name','Dept'],rows=[[1,'Asha','CS'],[2,'Bilal','IT'],[3,'Chitra','CS']];let hl=()=>null,kind='DML',msg='';
  switch(v.c){case 0:rows=rows.filter(r=>r[2]==='CS');msg='Result table returned; stored data unchanged.';break;
   case 1:rows.push([4,'Meena','CS']);hl=ri=>ri===3?'#cfe3c8':null;msg='One row added.';break;
   case 2:hl=ri=>ri===1?'#f4c7c3':null;msg='Rejected: Roll 2 already exists. A primary key must be unique.';break;
   case 3:rows[2][2]='IT';hl=(ri,ci)=>ri===2&&ci===2?'#e9d6b0':null;msg='One value changed.';break;
   case 4:rows=rows.slice(1);msg='Row with Roll 1 removed.';break;
   case 5:kind='DDL';cols.push('Phone');rows=rows.map(r=>r.concat(['NULL']));hl=(ri,ci)=>ci===3?'#cfe0ea':null;msg='Structure changed: new column, existing rows get NULL.';break;
   case 6:kind='DDL';rows=[];msg='All rows removed, structure kept, storage released.';break;
   case 7:kind='DDL';cols=[];rows=[];msg='The table itself is gone (structure and data).';break;}
  const html=cols.length?tb(cols,rows.length?rows:[cols.map(()=>'·')],hl):'<p style="padding:20px;border:1px dashed #999">Student table no longer exists</p>';
  return{svg:html,outs:[['Command type',kind,''],['Rows now',cols.length?rows.length:'-',''],['What happened',msg,'']],note:kind==='DDL'?'DDL changes the STRUCTURE (schema).':'DML works on the DATA inside the structure.'};}},
example:{title:'Data, information, keys and an index in one college database',
 html:`${tb(['EmpNo (PK)','Name','DeptNo (FK)'],[[101,'Ravi',10],[102,'Sara',20],[103,'Tom',10]])}${tb(['DeptNo (PK)','DeptName'],[[10,'Accounts'],[20,'Exams']])}<p><b>Data:</b> 101, Ravi, 10. <b>Information:</b> "Accounts has 2 employees", obtained by processing. EmpNo is the <b>primary key</b> (unique, never NULL). DeptNo in EMP is a <b>foreign key</b> referring to DEPT. An index on EmpNo lets the DBMS find employee 103 without reading every row; a <b>dense</b> index has an entry for 101, 102, 103; a <b>sparse</b> one might keep only one entry per disk block.</p>`},
compare:{title:'DDL vs DML',intro:'Both are SQL, but they touch different things.',
 items:[{label:'DDL',html:'<p>Defines <mark class="d">structure</mark>: CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME.</p>',effect:'changes the schema (tables, indexes, constraints).'},
  {label:'DML',html:'<p>Works on <mark class="d">data</mark>: SELECT, INSERT, UPDATE, DELETE, MERGE, CALL, EXPLAIN PLAN, LOCK TABLE.</p>',effect:'changes or reads rows; structure stays.'}],
 rule:'DDL builds the cupboard; DML fills and uses it.'},
quiz:[{q:'Which command is DDL?',options:['ALTER','SELECT','UPDATE','MERGE'],answer:0,explain:'ALTER changes the structure of a table.',miss:{1:'SELECT reads data (DML).',2:'UPDATE changes data (DML).',3:'MERGE is an upsert (DML).'},hint:'Structure.'},
 {q:'"Men aged 20-25 visit the site most" is an example of:',options:['information','raw data','a primary key','an index'],answer:0,explain:'It is processed, meaningful data.',miss:{1:'Raw data is the IP address or cookie itself.',2:'No.',3:'No.'},hint:'Processed.'},
 {q:'A primary key must be:',options:['unique and not NULL','repeated','NULL allowed','from another table'],answer:0,explain:'Only one per table.',miss:{1:'No.',2:'No.',3:'That is a foreign key.'},hint:'Identifies each row.'},
 {q:'An index with an entry for every search key value is:',options:['dense','sparse','clustering','multilevel'],answer:0,explain:'Faster search, more storage.',miss:{1:'Only some keys.',2:'Groups on a non-key attribute.',3:'Several index levels.'},hint:'Every.'},
 {q:'Why is an RDBMS called non-navigational?',options:['the program need not walk from the root through every segment','it has no tables','it cannot be queried','it stores data as a tree'],answer:0,explain:'In hierarchical DBs the program must navigate root to child.',miss:{1:'It uses tables.',2:'It uses SQL.',3:'That is hierarchical.'},hint:'Hierarchical = walk.'}],
exam:[{q:'Q. What is a DBMS? Explain its functions and types.',marks:'5 marks',a:'<p>A <b>DBMS</b> is software that lets users create, define and manipulate databases efficiently; it sits between users/applications and the database and ensures security and consistency even with many users.</p><p><b>Functions:</b> data storage and retrieval, data manipulation, integrity and security, concurrency control, backup and recovery (also data definition, updating, retrieval and user administration).</p><p><b>Types:</b> hierarchical (tree), network (graph, many-to-many), relational (tables + SQL), object-oriented, NoSQL (documents, key-value, graphs). Examples: MySQL, Oracle, PostgreSQL, SQL Server, MongoDB.</p>'},
 {q:'Q. Differentiate DDL and DML with commands.',marks:'3 marks',a:'<p><b>DDL</b> (Data Definition Language) defines/changes the database structure: CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME. <b>DML</b> (Data Manipulation Language) retrieves and changes data: SELECT, INSERT, UPDATE, DELETE, MERGE, CALL, EXPLAIN PLAN, LOCK TABLE.</p>'},
 {q:'Q. Define primary key and foreign key.',marks:'2 marks',a:'<p><b>Primary key:</b> column(s) uniquely identifying each record; unique, no NULL, only one per table (e.g. EmpNo). <b>Foreign key:</b> column referring to the primary/unique key of another table, creating a relationship (e.g. EMP.DeptNo → DEPT.DeptNo).</p>'}]});

L({id:'dbms:1.1.2',source:'Introduction to DBMS, Module I, 1.1.2',
core:`A DBMS enables efficient <b>storage, organisation and retrieval</b> of data with <b>security and controlled access</b>. It replaced traditional file-based record keeping. <b>Characteristics of a modern DBMS</b>: <b>real-world entities</b> (students are entities; age, department are attributes); <b>relation-based tables</b>; <b>separation of data and application</b> (data is passive, the DBMS is active); stores <b>metadata</b> (data about data); <b>reduced redundancy</b> through <b>normalisation</b>; <b>consistency</b>; <b>query language</b> (SQL with filters and conditions); <b>multi-user and concurrent access</b>; <b>multiple views</b> (finance officer and production manager see the same data differently); <b>security</b> (access control, constraints at entry and retrieval). <b>Users</b>: <b>administrators</b> (maintain the DBMS, accounts, security, performance, resources), <b>designers</b> (decide what to store and how: entities, relationships, constraints), <b>end users</b> (enter, view, analyse: from casual users to business analysts). <b>Advantages</b>: data → information for decisions (e.g. marks → toppers, averages); <b>ACID</b> properties (<b>Atomicity, Consistency, Isolation, Durability</b>) keep transactions reliable; multi-user concurrent access; multiple views; security (a sales user cannot see purchasing data).`,
terms:[['Entity / attribute','real-world thing / its property'],['Metadata','data about data (column names, types)'],['Normalisation','splitting into related tables to remove duplication'],['View','a user-specific window on the data'],['ACID','Atomicity, Consistency, Isolation, Durability'],['Designer','plans entities, relationships, constraints'],['End user','enters, views or analyses data']],
analogy:{title:'one school register, many readers',
 story:`<p>One master register holds every student's details. The fees clerk only sees name and fees; the class teacher sees name and marks; the principal sees everything. Two clerks can update different students at the same time without tearing pages. A rule says no student can have two roll numbers. The register's first page lists what each column means (metadata).</p>`,
 map:[['Master register','database'],['Students','entities'],['Name, marks, fees','attributes'],['Each person\'s cut-down page','multiple views'],['First page explaining columns','metadata'],['Rule about roll numbers','consistency / constraint'],['Two clerks at once','concurrent access']],
 limit:'a paper register cannot undo half-done changes after a power cut; a DBMS can (ACID).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What makes a modern DBMS, who uses it, and the ACID promise.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Inside a modern DBMS'},
  {id:'st',art:'person',x:150,y:230,s:1,label:'student = entity',ly:66},
  {id:'at',kind:'box',x:420,y:230,w:300,h:110,text:'roll · name · age · dept',sub:'attributes → one row of a table',size:16,fill:'#f3eadb',o:0},
  {id:'md',kind:'box',x:785,y:230,w:300,h:110,text:'metadata',sub:'data about data: column names, types',size:16,fill:'#e4edf6',o:0},
  {id:'db',art:'db',x:480,y:220,s:1.1,o:0,label:'one database',ly:62},
  {id:'v1',art:'user',x:170,y:200,s:.8,o:0,label:'finance officer',ly:58},
  {id:'v2',art:'user',x:790,y:200,s:.8,o:0,label:'production manager',ly:58},
  {id:'fv1',kind:'flow',from:'db',to:'v1',art:'dot',n:2,period:1.4,arc:0,o:0},
  {id:'fv2',kind:'flow',from:'db',to:'v2',art:'dot',n:2,period:1.4,arc:0,o:0},
  {id:'vt',kind:'text',x:480,y:360,size:15,o:0,text:'multiple views of the same data · many users at once · security'},
  {id:'ua',kind:'box',x:170,y:190,w:250,h:90,text:'Administrators',sub:'accounts, security, performance',size:15,fill:'#e4edf6',o:0},
  {id:'ud',kind:'box',x:480,y:190,w:250,h:90,text:'Designers',sub:'entities, relations, constraints',size:15,fill:'#fdf3d8',o:0},
  {id:'ue',kind:'box',x:790,y:190,w:250,h:90,text:'End users',sub:'enter, view, analyse data',size:15,fill:'#eaf2e6',o:0},
  {id:'ac',kind:'text',x:480,y:340,size:17,o:0,text:'ACID: Atomicity · Consistency · Isolation · Durability'},
  {id:'ac2',kind:'text',x:480,y:375,size:14,o:0,text:'keeps every transaction reliable'}
 ],
 steps:[
  {cap:'A DBMS models <b>real-world entities</b>. A student is an entity; roll, name, age and department are its <b>attributes</b>, stored as a row in a table.',to:{at:{o:1,d:.4}}},
  {cap:'It also stores <b>metadata</b>, data about the data, and keeps data separate from the application. Redundancy is reduced by normalisation, so data stays <b>consistent</b>.',to:{md:{o:1,d:.3}}},
  {cap:'One database can show <b>multiple views</b>: the finance officer and the production manager see the same data differently. Many users can work at once, with access control.',
   to:{title:{text:'Many users, many views'},st:{o:0},at:{o:0},md:{o:0},db:{o:1,d:.2},v1:{o:1,d:.4},v2:{o:1,d:.5},fv1:{o:1,d:.8},fv2:{o:1,d:.8},vt:{o:1,d:1.2}}},
  {cap:'Three kinds of users: <b>administrators</b>, <b>designers</b> and <b>end users</b>. Every transaction follows <b>ACID</b>.',
   to:{title:{text:'Users and ACID'},db:{o:0},v1:{o:0},v2:{o:0},fv1:{o:0},fv2:{o:0},vt:{o:0},ua:{o:1,d:.2},ud:{o:1,d:.4},ue:{o:1,d:.6},ac:{o:1,d:1},ac2:{o:1,d:1.3}}}
 ]},
tryit:{sim:'model',intro:'Pick who is logged in. The same Employee table is shown through that user\'s view.',
 inputs:[{id:'u',label:'User',type:'select',options:['Finance officer','Production manager','HR (designer of this table)','Sales user'],value:0}],
 compute:v=>{const all=[['E1','Anu','Assembly','Day',42000],['E2','Dev','Packing','Night',38000],['E3','Ira','Assembly','Night',45000]];const C=['EmpID','Name','Section','Shift','Salary'];
  const pick=[[0,1,4],[0,1,2,3],[0,1,2,3,4],[]][v.u];
  const html=pick.length?tb(pick.map(i=>C[i]),all.map(r=>pick.map(i=>r[i]))):'<p style="padding:16px;border:1px solid #c0392b">Access denied: this user has no privilege on Employee.</p>';
  return{svg:html,outs:[['Columns visible',pick.length?pick.map(i=>C[i]).join(', '):'none',''],['Copies of the data','1 (all views read the same table)','']],note:'Multiple views + security: different users see different parts of ONE stored copy.'};}},
example:{title:'Marks to information, with ACID',
 html:`${tb(['Roll','Name','DBMS','Java'],[[1,'Asha',78,82],[2,'Bilal',91,74],[3,'Chitra',65,88]])}<p><b>Data:</b> the marks. <b>Information:</b> topper in DBMS is Bilal (91); class average in Java = (82+74+88) ÷ 3 = 81.3.</p><p><b>Atomicity in action:</b> a teacher moves 5 grace marks from Java to DBMS for Chitra. Both changes (Java −5, DBMS +5) happen together or not at all; if power fails halfway, the DBMS undoes the half-done change.</p>`},
compare:{title:'Administrator vs designer vs end user',intro:'Three kinds of DBMS users in this section.',
 items:[{label:'Administrator',html:'<p><mark class="d">Maintains</mark> the DBMS: accounts, security, performance, resources.</p>',effect:'keeps the system running safely.'},
  {label:'Designer',html:'<p><mark class="d">Designs</mark> the structure: entities, relationships, constraints.</p>',effect:'decides what is stored and how.'},
  {label:'End user',html:'<p><mark class="d">Uses</mark> the data: enters, views, analyses.</p>',effect:'casual users to business analysts.'}],
 rule:'Admin runs it, designer plans it, end user uses it.'},
quiz:[{q:'Data about data is called:',options:['metadata','redundancy','a view','an entity'],answer:0,explain:'E.g. column names and types.',miss:{1:'Duplicate data.',2:'User window.',3:'Real-world object.'},hint:'Meta.'},
 {q:'A DBMS reduces redundancy mainly through:',options:['normalisation','multiple views','metadata','backups'],answer:0,explain:'Splitting into related tables.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Normal forms.'},
 {q:'ACID stands for:',options:['Atomicity, Consistency, Isolation, Durability','Access, Control, Integrity, Data','Atomicity, Concurrency, Index, Design','Add, Change, Insert, Delete'],answer:0,explain:'Transaction properties.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Transactions.'},
 {q:'A finance officer and production manager seeing different parts of the same data shows:',options:['multiple views','redundancy','file system','DDL'],answer:0,explain:'Book example.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Views.'},
 {q:'Who defines entities, relationships and constraints?',options:['Designers','End users','Administrators only','Nobody'],answer:0,explain:'Book.',miss:{1:'They use data.',2:'They maintain.',3:'No.'},hint:'Plan.'}],
exam:[{q:'Q. List the characteristics of a modern DBMS.',marks:'5 marks',a:'<ul><li>Models real-world entities and attributes.</li><li>Relation-based tables.</li><li>Separation of data and application; stores metadata.</li><li>Reduced redundancy through normalisation.</li><li>Consistency of data.</li><li>Query language (SQL).</li><li>Multi-user, concurrent access.</li><li>Multiple views for different users.</li><li>Security through access control and constraints.</li></ul>'},
 {q:'Q. Who are the users of a DBMS?',marks:'3 marks',a:'<p><b>Administrators</b> maintain the DBMS, manage accounts, enforce security, monitor performance. <b>Designers</b> design the structure: what to store, entities, relationships, constraints. <b>End users</b> enter, view or analyse data, from casual users to business analysts.</p>'}]});

L({id:'dbms:1.1.3',source:'Introduction to DBMS, Module I, 1.1.3',
core:`A <b>file system</b> organises files on a storage medium (hard disk, pen drive, DVD) in directories (.mp3, .txt, .doc ...); it is built into the OS (Windows, Linux) and controls how data is read and written. Its functions: stores data in files; file data is interdependent; written in low-level languages like C/C++; allows shared file access; fast file recovery in some systems. A <b>DBMS</b> is a set of programs that stores and retrieves data <b>securely and efficiently</b>; it takes user/application requests and tells the database engine to return the data; supports many users and third-party apps. <b>DBMS features</b>: data dictionary (catalogue), transactions, concurrency control and recovery, authorisation, consistency across locations, data communication, application independence and abstraction, simultaneous record sharing. <b>Comparison (file system vs DBMS)</b>: <b>redundancy</b> duplicates possible vs minimised; <b>backup/recovery</b> not provided vs provided; <b>query processing</b> inefficient vs efficient and optimised; <b>consistency</b> low vs high (normalisation); <b>complexity</b> simpler vs more complex; <b>security</b> limited vs strong; <b>cost</b> cheaper vs more expensive; <b>data independence</b> no vs yes. File systems suit simple files; a DBMS gives structure, transactions and multi-user access for business use.`,
terms:[['File system','OS method of storing files in directories'],['Redundancy','same data stored in many places'],['Inconsistency','copies of the same data disagree'],['Data dictionary','catalogue describing the data'],['Data independence','change storage without changing programs'],['Query processing','finding data that meets conditions']],
analogy:{title:'separate notebooks vs one office register',
 story:`<p>In a file-system school, the library, the hostel and the exam cell each keep their own notebook with your address. You move house and tell only the hostel: now three notebooks disagree. To find "all CS students from Delhi" someone flips through every notebook by hand. In a DBMS school there is one register at the office; every department looks at it through its own window, the address is written once, and the clerk can answer the Delhi question in seconds.</p>`,
 map:[['Each department\'s notebook','separate files'],['Address written three times','redundancy'],['Notebooks disagree','inconsistency'],['Flipping pages by hand','inefficient query processing'],['One office register','DBMS database'],['Department windows','views']],
 limit:'the single register costs more to set up and needs trained staff (DBMS cost and complexity).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Keeping data in plain files vs keeping it in a DBMS.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'File system vs DBMS'},
  {id:'fl',kind:'text',x:240,y:95,size:17,text:'file system'},
  {id:'dl',kind:'text',x:720,y:95,size:17,text:'DBMS',o:0},
  {id:'a1',art:'doc',x:150,y:190,s:.8,label:'fees.txt',ly:56},
  {id:'a2',art:'doc',x:330,y:190,s:.8,label:'library.doc',ly:56},
  {id:'a3',art:'doc',x:240,y:310,s:.8,label:'exam.xls',ly:56},
  {id:'du',kind:'text',x:240,y:395,size:14,o:0,text:'same name + address copied in every file'},
  {id:'x',art:'cross',x:240,y:250,s:.8,o:0},
  {id:'db',art:'db',x:720,y:220,s:1.1,o:0,label:'one shared database',ly:62},
  {id:'p1',art:'user',x:590,y:360,s:.6,o:0},
  {id:'p2',art:'user',x:720,y:380,s:.6,o:0},
  {id:'p3',art:'user',x:850,y:360,s:.6,o:0},
  {id:'q1',kind:'flow',from:'db',to:'p1',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'q2',kind:'flow',from:'db',to:'p2',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'q3',kind:'flow',from:'db',to:'p3',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'c1',kind:'box',x:480,y:120,w:700,h:40,text:'redundancy: duplicates possible  →  minimised',size:14,fill:'#f3eadb',o:0},
  {id:'c2',kind:'box',x:480,y:170,w:700,h:40,text:'backup / recovery: not provided  →  provided',size:14,fill:'#f3eadb',o:0},
  {id:'c3',kind:'box',x:480,y:220,w:700,h:40,text:'queries: inefficient  →  efficient, optimised',size:14,fill:'#f3eadb',o:0},
  {id:'c4',kind:'box',x:480,y:270,w:700,h:40,text:'consistency: low  →  high (normalisation)',size:14,fill:'#f3eadb',o:0},
  {id:'c5',kind:'box',x:480,y:320,w:700,h:40,text:'security: limited  →  strong',size:14,fill:'#f3eadb',o:0},
  {id:'c6',kind:'box',x:480,y:370,w:700,h:40,text:'complexity + cost: simpler, cheaper  →  more complex, costlier',size:14,fill:'#f8e3dc',o:0}
 ],
 steps:[
  {cap:'A <b>file system</b> keeps data in separate files inside folders. It is built into the OS (Windows, Linux) and controls how files are read and written.',to:{}},
  {cap:'Each office keeps its own file, so the same name and address get <b>copied again and again</b>. A change in one file is missed in the others.',to:{du:{o:1,d:.2},x:{o:1,d:.6}}},
  {cap:'A <b>DBMS</b> keeps one shared database and answers requests from many users and apps, with a data dictionary, transactions, concurrency control and authorisation.',
   to:{dl:{o:1},db:{o:1,d:.2},p1:{o:1,d:.4},p2:{o:1,d:.5},p3:{o:1,d:.6},q1:{o:1,d:.9},q2:{o:1,d:.9},q3:{o:1,d:.9}}},
  {cap:'Side by side: the DBMS wins on redundancy, backup, queries, consistency and security. The file system is <b>simpler and cheaper</b>.',
   to:{title:{text:'File system  →  DBMS'},fl:{o:0},dl:{o:0},a1:{o:0},a2:{o:0},a3:{o:0},du:{o:0},x:{o:0},db:{o:0},p1:{o:0},p2:{o:0},p3:{o:0},q1:{o:0},q2:{o:0},q3:{o:0},c1:{o:1,d:.2},c2:{o:1,d:.4},c3:{o:1,d:.6},c4:{o:1,d:.8},c5:{o:1,d:1},c6:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Store the same student data both ways. Change the number of departments and how many get told about an address change.',
 inputs:[{id:'d',label:'Departments that need the address',type:'slider',min:2,max:8,step:1,value:4},{id:'t',label:'Departments told about the change',type:'slider',min:1,max:8,step:1,value:2},{id:'n',label:'Students',type:'slider',min:100,max:5000,step:100,value:1000}],
 compute:v=>{const told=Math.min(v.t,v.d);const stale=v.d-told;
  let s='<svg viewBox="0 0 760 140"><text x="20" y="20" font-size="12">File system</text>';for(let i=0;i<v.d;i++){s+='<rect x="'+(20+i*42)+'" y="30" width="36" height="40" fill="'+(i<told?'#cfe3c8':'#f4c7c3')+'" stroke="#333"/><text x="'+(38+i*42)+'" y="55" text-anchor="middle" font-size="10">'+(i<told?'Pune':'Delhi')+'</text>';}
  s+='<text x="420" y="20" font-size="12">DBMS</text><rect x="420" y="30" width="90" height="40" fill="#cfe3c8" stroke="#333"/><text x="465" y="55" text-anchor="middle" font-size="11">Pune</text>';for(let i=0;i<v.d;i++)s+='<line x1="465" y1="70" x2="'+(530+i*26)+'" y2="110" stroke="#1f4e79"/><rect x="'+(520+i*26)+'" y="110" width="20" height="16" fill="#cfe0ea" stroke="#333"/>';s+='</svg>';
  return{svg:s,outs:[['File system: copies of each address',v.d,''],['File system: total address copies',(v.d*v.n).toLocaleString('en-IN'),''],['Files still showing the old address',stale,stale?'→ inconsistent':'→ consistent'],['DBMS: copies of each address',1,'(views share it)']],note:stale?'Redundancy leads to inconsistency: '+stale+' department(s) still have the old address.':'All files were updated this time, but only because every office was told. A DBMS does not depend on that.'};}},
example:{title:'File system vs DBMS: the book\'s comparison table',
 html:`${tb(['Basis','File system','DBMS'],[['Redundancy','duplicate data may exist','minimised / eliminated'],['Backup and recovery','not provided','provided'],['Query processing','inefficient, limited','efficient, optimised'],['Consistency','low','high (normalisation)'],['Complexity','simpler','more complex'],['Security','limited','strong access control'],['Cost','cheaper','more expensive'],['Data independence','not supported','supported']])}<p>Use a file system for your songs and photos. Use a DBMS for a bank, railway reservation or college admissions where many users change shared data.</p>`},
compare:{title:'Where each one wins',intro:'The comparison is not one-sided.',
 items:[{label:'File system wins',html:'<p><mark class="d">Cheaper</mark> and <mark class="d">simpler</mark>; built into the OS.</p>',effect:'fine for simple personal files.'},
  {label:'DBMS wins',html:'<p><mark class="d">Less redundancy, consistency, security, recovery, fast queries, data independence</mark>.</p>',effect:'needed for shared business data.'}],
 rule:'Simple and cheap: files. Shared and important: DBMS.'},
quiz:[{q:'Which is an advantage of a file system over a DBMS?',options:['lower cost','better security','data independence','backup and recovery'],answer:0,explain:'File systems are cheaper and simpler.',miss:{1:'DBMS is stronger.',2:'DBMS supports it.',3:'DBMS provides it.'},hint:'Money.'},
 {q:'In a file system the same address stored in three files causes:',options:['redundancy and possible inconsistency','normalisation','data independence','faster queries'],answer:0,explain:'Copies can disagree after one is changed.',miss:{1:'That reduces redundancy.',2:'No.',3:'No.'},hint:'Copies.'},
 {q:'Consistency in a DBMS is maintained mainly through:',options:['normalisation','directories','C/C++','pen drives'],answer:0,explain:'Book table.',miss:{1:'File system.',2:'No.',3:'No.'},hint:'Normal forms.'},
 {q:'Which feature belongs to a DBMS, not a plain file system?',options:['transaction support and concurrency control','storing .mp3 files','directories','built into Windows'],answer:0,explain:'Book key features.',miss:{1:'File system.',2:'File system.',3:'File system.'},hint:'Many users safely.'}],
exam:[{q:'Q. Differentiate file system and DBMS.',marks:'5 marks',a:'<table class="t"><tr><th>Basis</th><th>File system</th><th>DBMS</th></tr><tr><td>Structure</td><td>software that manages files on storage</td><td>software to store, manage and control databases</td></tr><tr><td>Redundancy</td><td>duplicate data may exist</td><td>minimised</td></tr><tr><td>Backup/recovery</td><td>not provided</td><td>provided</td></tr><tr><td>Query processing</td><td>inefficient</td><td>efficient</td></tr><tr><td>Consistency</td><td>low</td><td>high (normalisation)</td></tr><tr><td>Complexity</td><td>simple</td><td>complex</td></tr><tr><td>Security</td><td>limited</td><td>strong</td></tr><tr><td>Cost</td><td>less</td><td>more</td></tr><tr><td>Data independence</td><td>no</td><td>yes</td></tr></table>'},
 {q:'Q. List key features of a DBMS.',marks:'3 marks',a:'<p>Data dictionary (catalogue); transaction support; concurrency control and recovery; authorisation and access control; consistency across locations; data communication; application independence and abstraction; multiple users sharing records at once.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:1.1.4',source:'Introduction to DBMS, Module I, 1.1.4',
core:`A DBMS has <b>nine components</b> in the book. <b>1 Software program</b>: the DBMS itself, the control interface for databases; the OS, networking software and hardware also help. <b>2 Data</b>: operational data, access information and <b>metadata</b>: index files, administrative records, <b>data dictionaries</b> (data flows, ownership, structure, relationships). <b>3 Procedures</b>: documented instructions on how to use the DBMS (not software, but essential). <b>4 Database languages</b>: <b>DDL</b> (define/modify structure), <b>DML</b> (retrieve/manipulate data), <b>DAL</b> (Data Access Language: access data from external sources), <b>DCL</b> (permissions and access control). <b>5 Query processor</b>: intermediary between users and the engine; <b>translates SQL into low-level instructions</b> and <b>optimises</b> queries by choosing the most efficient path. <b>6 Runtime database manager</b>: controls operations while running: <b>checks authorisation</b>, processes approved requests, picks execution plans, supports <b>concurrent access</b>, keeps integrity during transactions. <b>7 Database manager</b>: <b>maintenance and administration</b>: create/delete databases, backup and restore, clone, apply updates and patches. <b>8 Database engine</b>: the <b>core</b>: physically stores, retrieves and modifies data; reachable through <b>APIs</b> for create, read, update, delete. <b>9 Reporting</b>: the report generator turns records into charts, summaries and reports for analysis and decisions.`,
terms:[['Data dictionary','metadata: structure, ownership, relationships'],['DCL','Data Control Language: permissions'],['DAL','Data Access Language: external access'],['Query processor','translates and optimises SQL'],['Runtime DB manager','authorisation, execution, concurrency at run time'],['Database manager','create/delete, backup, clone, patch'],['Database engine','core storage and retrieval; APIs']],
analogy:{title:'a restaurant kitchen',
 story:`<p>You order in plain words. The waiter writes it as kitchen codes and plans the fastest order of cooking (query processor). The floor manager checks you have paid and lets many tables be served at once without mix-ups (runtime manager). The chefs actually cook and fetch from the store (engine). The owner opens branches, closes them, takes stock backups and upgrades equipment (database manager). The menu and order slips are the languages; the recipe book and stock register are the data and metadata; the training manual is the procedures; the end-of-day sales summary is reporting.</p>`,
 map:[['Waiter translating and planning','query processor'],['Floor manager checking payment','runtime database manager'],['Chefs and store','database engine'],['Owner doing branches, backups','database manager'],['Menu codes','database languages'],['Stock register','data + metadata'],['Training manual','procedures'],['Daily sales summary','reporting']],
 limit:'in a real DBMS all of these are parts of one software system working in milliseconds.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The nine parts that make up a DBMS, and how a query travels through them.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Components of a DBMS'},
  {id:'u',art:'user',x:110,y:220,s:.9,label:'user',ly:60},
  {id:'sql',kind:'box',x:110,y:340,w:170,h:44,text:'SELECT name …',size:13,fill:'#ffffff'},
  {id:'qp',kind:'box',x:330,y:220,w:180,h:80,text:'query processor',sub:'SQL → low-level steps',size:15,fill:'#e4edf6',o:0},
  {id:'rm',kind:'box',x:600,y:220,w:180,h:80,text:'runtime manager',sub:'checks rights, runs plan',size:15,fill:'#fdf3d8',o:0},
  {id:'db',art:'db',x:840,y:210,s:1,o:0,label:'data + metadata',ly:62},
  {id:'f1',kind:'flow',x0:150,y0:220,x1:235,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f2',kind:'flow',x0:425,y0:220,x1:505,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f3',kind:'flow',x0:695,y0:220,x1:790,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'k1',kind:'box',x:170,y:120,w:260,h:52,text:'1 software program',size:14,fill:'#f3eadb',o:0},
  {id:'k2',kind:'box',x:480,y:120,w:260,h:52,text:'2 data (+ metadata)',size:14,fill:'#f3eadb',o:0},
  {id:'k3',kind:'box',x:790,y:120,w:260,h:52,text:'3 procedures',size:14,fill:'#f3eadb',o:0},
  {id:'k4',kind:'box',x:170,y:190,w:260,h:52,text:'4 languages: DDL DML DAL DCL',size:14,fill:'#e4edf6',o:0},
  {id:'k5',kind:'box',x:480,y:190,w:260,h:52,text:'5 query processor',size:14,fill:'#e4edf6',o:0},
  {id:'k6',kind:'box',x:790,y:190,w:260,h:52,text:'6 runtime database manager',size:14,fill:'#e4edf6',o:0},
  {id:'k7',kind:'box',x:170,y:270,w:260,h:62,text:'7 database manager',sub:'create, backup, restore, patch',size:14,fill:'#fdf3d8',o:0},
  {id:'k8',kind:'box',x:480,y:270,w:260,h:62,text:'8 database engine',sub:'stores + fetches (CRUD)',size:14,fill:'#fdf3d8',o:0},
  {id:'k9',kind:'box',x:790,y:270,w:260,h:62,text:'9 reporting',sub:'charts, summaries, reports',size:14,fill:'#fdf3d8',o:0},
  {id:'nt',kind:'text',x:480,y:360,size:14,o:0,text:'engine = the core that physically stores data; procedures are not software but still needed'}
 ],
 steps:[
  {cap:'A user types a query in a <b>database language</b>. DDL defines structure, DML works on data, DAL reads outside data and DCL controls permissions.',to:{}},
  {cap:'The <b>query processor</b> translates the SQL into low-level steps and picks the fastest path. The <b>runtime database manager</b> checks the user is allowed, then runs the plan.',
   to:{qp:{o:1,d:.2},f1:{o:1,d:.4},rm:{o:1,d:.8},f2:{o:1,d:1},db:{o:1,d:1.3},f3:{o:1,d:1.5}}},
  {cap:'The book lists <b>nine components</b>. The software runs it, the data and metadata fill it, and written <b>procedures</b> tell people how to use it. The <b>database manager</b> handles backup and patches, the <b>engine</b> physically stores data and <b>reporting</b> turns records into charts.',
   to:{title:{text:'Nine components'},u:{o:0},sql:{o:0},qp:{o:0},rm:{o:0},db:{o:0},f1:{o:0},f2:{o:0},f3:{o:0},k1:{o:1,d:.1},k2:{o:1,d:.2},k3:{o:1,d:.3},k4:{o:1,d:.5},k5:{o:1,d:.6},k6:{o:1,d:.7},k7:{o:1,d:.9},k8:{o:1,d:1},k9:{o:1,d:1.1},nt:{o:1,d:1.5}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each job into the DBMS component that does it.',prompt:'Which component?',
 buckets:['Query processor','Runtime DB manager','Database manager','Database engine','Database languages','Data (metadata)'],
 items:[{text:'Turns a SQL query into low-level instructions and finds the fastest path',bucket:0,why:'Translate + optimise.'},
  {text:'Checks the user is authorised before running the query',bucket:1,why:'Authorisation at run time.'},
  {text:'Lets 50 cashiers update stock at the same time safely',bucket:1,why:'Concurrent access during runtime.'},
  {text:'Takes a nightly backup and applies a vendor patch',bucket:2,why:'Maintenance and administration.'},
  {text:'Physically writes a new row to disk; reachable via an API',bucket:3,why:'Core storage component.'},
  {text:'GRANT SELECT ON Emp TO clerk',bucket:4,why:'DCL statement (a database language).'},
  {text:'Data dictionary listing every table, column and owner',bucket:5,why:'Metadata kept as part of data.'}]},
example:{title:'Who does what for one bank transfer',
 html:`${tb(['Step','Component'],[['Teller app sends UPDATE statements','Database languages (DML)'],['Statements translated, index on AccountNo chosen','Query processor'],['Teller\'s rights checked; locks so two tellers can\'t clash','Runtime database manager'],['Balances changed on disk','Database engine'],['Account table structure looked up','Data dictionary'],['End-of-day transfer summary printed','Reporting'],['Sunday night backup','Database manager'],['Manual: "how to reverse a wrong transfer"','Procedures']])}`},
compare:{title:'Runtime database manager vs database manager',intro:'The book stresses this difference.',
 items:[{label:'Runtime DB manager',html:'<p>Focus on <mark class="d">execution</mark>: authorisation, plans, concurrency, integrity during transactions.</p>',effect:'works on every query as it runs.'},
  {label:'Database manager',html:'<p>Focus on <mark class="d">maintenance</mark>: create/delete DBs, backup/restore, clone, patches.</p>',effect:'administrative jobs.'}],
 rule:'Runtime manager runs queries; database manager looks after the database.'},
quiz:[{q:'Which component translates SQL into low-level instructions and optimises it?',options:['Query processor','Database engine','Reporting','Procedures'],answer:0,explain:'Book.',miss:{1:'Executes storage operations.',2:'Makes reports.',3:'Documentation.'},hint:'Translate.'},
 {q:'Backup, restore, cloning and patching are jobs of the:',options:['database manager','runtime database manager','query processor','DCL'],answer:0,explain:'Maintenance.',miss:{1:'Execution.',2:'No.',3:'Permissions language.'},hint:'Maintenance.'},
 {q:'Which language manages user permissions?',options:['DCL','DDL','DML','DAL'],answer:0,explain:'Data Control Language.',miss:{1:'Structure.',2:'Data.',3:'External access.'},hint:'Control.'},
 {q:'Procedures in a DBMS are:',options:['documented instructions for using it','stored procedures only','hardware','the engine'],answer:0,explain:'Not software, but essential.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Manual.'},
 {q:'The core component that physically stores and retrieves data is the:',options:['database engine','report generator','query processor','data dictionary'],answer:0,explain:'Also accessible through APIs.',miss:{1:'No.',2:'No.',3:'Metadata.'},hint:'Core.'}],
exam:[{q:'Q. Explain the components of a DBMS.',marks:'10 marks',a:'<p>(1) <b>Software program</b>: the DBMS, the control interface; OS, network software and hardware help. (2) <b>Data</b>: operational data, access info, metadata (index files, data dictionaries). (3) <b>Procedures</b>: documented instructions for users. (4) <b>Database languages</b>: DDL, DML, DAL, DCL. (5) <b>Query processor</b>: translates SQL into low-level instructions and optimises it. (6) <b>Runtime database manager</b>: checks authorisation, executes plans, handles concurrency and integrity. (7) <b>Database manager</b>: create/delete databases, backup/restore, cloning, patches. (8) <b>Database engine</b>: core storage, retrieval and modification; accessible via APIs. (9) <b>Reporting</b>: report generator for charts and summaries used in decisions.</p>'},
 {q:'Q. What is a query processor?',marks:'2 marks',a:'<p>The DBMS component between users and the engine that translates high-level SQL queries into low-level instructions and optimises them by choosing the most efficient execution path.</p>'}]});

L({id:'dbms:1.1.5',source:'Introduction to DBMS, Module I, 1.1.5',
core:`<b>Advantages (13)</b>: (1) <b>less data redundancy</b>: one central location instead of a file per application (apps A and B share one copy of name, age, address, DOB); (2) <b>no data inconsistency</b>: a single repository, so a change shows everywhere; (3) <b>data sharing</b> over a network, with <b>locking</b> so two users cannot modify the same data at once; (4) <b>information searching</b>: simple SQL instead of a separate program per query, plus security privileges; (5) <b>data concurrency</b> on one or more servers with locks; (6) <b>data integration</b>: data from different places in one view; (7) <b>information access</b>: fast retrieval through query optimisation; (8) <b>decision-making support</b>; (9) <b>automatic backup and recovery</b> to the last consistent state; (10) <b>data migration</b>: frequently used data placed for faster access; (11) <b>low maintenance cost</b> (high initial cost); (12) <b>data security and loss prevention</b>: backups, replication, access control; (13) <b>atomicity</b>: all or nothing; failed online payment means no money deducted. <b>Disadvantages (13)</b>: (1) <b>increased cost</b>: hardware/software, skilled workforce, data conversion; (2) <b>complexity</b>; (3) need for <b>technical staff</b>; (4) <b>database failure risk</b> (one repository); (5) <b>large size</b>; (6) <b>frequent maintenance</b>; (7) <b>backup/recovery challenges</b> with many users; (8) <b>security and privacy concerns</b> (central target); (9) <b>data integrity challenges</b> with simultaneous updates; (10) <b>reduced efficiency</b> (general-purpose); (11) <b>increased vulnerability</b> (single point of failure); (12) <b>performance limitations</b> for small organisations; (13) <b>reduced speed for small organisations</b> due to overheads.`,
terms:[['Redundancy','same data stored in many places'],['Locking','stops two users changing the same data at once'],['Data integration','combining data from many places into one view'],['Atomicity','transaction happens fully or not at all'],['Rollback','undoing a half-finished transaction'],['Single point of failure','one failure stops everything']],
analogy:{title:'a joint family\'s single bank account',
 story:`<p>Instead of every member keeping cash in their own box (files), the family uses one bank account (DBMS). Everyone sees the same balance (consistency), the bank locks the account for a moment while one person withdraws (locking), statements arrive automatically (backup), and a failed transfer is reversed (atomicity). But the bank charges fees, needs trained staff, and if the bank's server goes down nobody can pay (single point of failure).</p>`,
 map:[['Separate cash boxes','separate files'],['One account','central database'],['Same balance for everyone','consistency'],['Brief lock during withdrawal','locking for concurrency'],['Failed transfer reversed','atomicity / rollback'],['Fees and staff','cost, technical staff'],['Server down','database failure risk']],
 limit:'for a tiny shop with one person, a notebook may honestly be faster (book disadvantage 12-13).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What you gain by using a DBMS, and what it costs you.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Advantages of a DBMS'},
  {id:'aA',kind:'box',x:160,y:150,w:200,h:60,text:'App A',sub:'name · age · address',size:15,fill:'#f3eadb'},
  {id:'aB',kind:'box',x:160,y:300,w:200,h:60,text:'App B',sub:'name · age · address',size:15,fill:'#f3eadb'},
  {id:'db',art:'db',x:600,y:220,s:1.1,o:0,label:'one central copy',ly:62},
  {id:'fa',kind:'flow',x0:270,y0:150,x1:540,y1:205,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'fb',kind:'flow',x0:270,y0:300,x1:540,y1:235,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'lk',art:'lock',x:720,y:150,s:.6,o:0,label:'locking',ly:54},
  {id:'pay',art:'phone',x:160,y:220,s:.9,o:0,label:'online payment',ly:66},
  {id:'ok',kind:'box',x:560,y:170,w:300,h:56,text:'all steps done → money moved',size:14,fill:'#eaf2e6',o:0},
  {id:'no',kind:'box',x:560,y:260,w:300,h:56,text:'any step fails → nothing deducted',size:14,fill:'#f8e3dc',o:0},
  {id:'at',kind:'text',x:560,y:330,size:15,o:0,text:'atomicity: all or nothing'},
  {id:'d1',kind:'box',x:250,y:140,w:360,h:50,text:'increased cost: hardware, staff, conversion',size:14,fill:'#f8e3dc',o:0},
  {id:'d2',kind:'box',x:250,y:205,w:360,h:50,text:'complexity',size:14,fill:'#f8e3dc',o:0},
  {id:'d3',kind:'box',x:250,y:270,w:360,h:50,text:'one central failure hits everyone',size:14,fill:'#f8e3dc',o:0},
  {id:'g1',kind:'box',x:710,y:140,w:360,h:50,text:'less redundancy, no inconsistency',size:14,fill:'#eaf2e6',o:0},
  {id:'g2',kind:'box',x:710,y:205,w:360,h:50,text:'sharing, concurrency, fast search',size:14,fill:'#eaf2e6',o:0},
  {id:'g3',kind:'box',x:710,y:270,w:360,h:50,text:'backup, recovery, security',size:14,fill:'#eaf2e6',o:0},
  {id:'nn',kind:'text',x:480,y:370,size:14,o:0,text:'the book lists 13 advantages and 13 disadvantages'}
 ],
 steps:[
  {cap:'Without a DBMS, App A and App B each keep their own copy of name, age and address: <b>redundancy</b>, and soon the copies disagree.',to:{}},
  {cap:'With a DBMS there is <b>one central copy</b>. A change shows everywhere, so there is <b>no inconsistency</b>. <b>Locking</b> stops two users from changing the same row at once.',
   to:{db:{o:1,d:.2},fa:{o:1,d:.5},fb:{o:1,d:.5},lk:{o:1,d:1}}},
  {cap:'<b>Atomicity</b>: a transaction is all or nothing. If an online payment fails half way, no money is deducted.',
   to:{title:{text:'All or nothing'},aA:{o:0},aB:{o:0},db:{o:0},fa:{o:0},fb:{o:0},lk:{o:0},pay:{o:1,d:.2},ok:{o:1,d:.5},no:{o:1,d:.9},at:{o:1,d:1.3}}},
  {cap:'The trade-off: <b>advantages</b> such as sharing, backup and security, against <b>costs</b> such as hardware, trained staff and complexity.',
   to:{title:{text:'Gains vs costs'},pay:{o:0},ok:{o:0},no:{o:0},at:{o:0},g1:{o:1,d:.2},g2:{o:1,d:.4},g3:{o:1,d:.6},d1:{o:1,d:.9},d2:{o:1,d:1.1},d3:{o:1,d:1.3},nn:{o:1,d:1.7}}}
 ]},
tryit:{sim:'model',intro:'Move ₹500 from Asha to Bilal. Choose where a failure happens and whether atomicity is on.',
 inputs:[{id:'f',label:'Failure happens',type:'select',options:['No failure','After debit, before credit','Before anything'],value:1},{id:'a',label:'DBMS atomicity (rollback)',type:'toggle',value:true}],
 compute:v=>{let A=2000,B=1000,st;
  if(v.f===0){A-=500;B+=500;st='Committed';}else if(v.f===2){st='Nothing done';}else{A-=500;if(v.a){A+=500;st='Rolled back';}else st='Half-done (file system style)';}
  const ok=A+B===3000;
  const html=tb(['Account','Balance (₹)'],[['Asha',A],['Bilal',B],['Total',A+B]],(ri)=>ri===2?(ok?'#cfe3c8':'#f4c7c3'):null);
  return{svg:html,outs:[['Outcome',st,''],['Money in the system',A+B,'₹ (should be 3000)'],['Consistent',ok?'yes':'no: ₹500 vanished','']],note:ok?'Atomicity keeps the total correct: all or nothing.':'Without atomicity a crash leaves the database in an invalid state. A DBMS prevents this.'};}},
example:{title:'Should a 3-person tailoring shop buy a DBMS?',
 html:`${tb(['Point','For the tailor'],[['Cost of hardware, software, staff','high compared with the business (disadvantage 1, 3)'],['Many users at once?','no, only 3 people (sharing/concurrency not needed)'],['Speed for small data','a spreadsheet may be faster (disadvantages 12, 13)'],['Backup of customer measurements','useful (advantage 9)']])}<p>Conclusion: a simple spreadsheet or file is enough. A chain of 40 shops with online orders would gain from a DBMS: one central customer database, consistency, concurrent access, automatic backup, atomic payments.</p>`},
compare:{title:'Advantage that becomes a disadvantage',intro:'Centralisation cuts both ways.',
 items:[{label:'Advantage',html:'<p>Data in <mark class="d">one central place</mark>: no redundancy, consistent, easy to share.</p>',effect:'reliable, single truth.'},
  {label:'Disadvantage',html:'<p>Data in <mark class="d">one central place</mark>: single point of failure, attractive target.</p>',effect:'failure or attack affects everyone.'}],
 rule:'Same centre, two sides: consistency vs vulnerability.'},
quiz:[{q:'In online shopping a failed payment deducts no money because of:',options:['atomicity','redundancy','data migration','reporting'],answer:0,explain:'All operations complete or none.',miss:{1:'No.',2:'No.',3:'No.'},hint:'All or nothing.'},
 {q:'How does a DBMS stop two users modifying the same data at once?',options:['locking','normalising','reporting','cloning'],answer:0,explain:'Book: locking mechanisms.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Lock.'},
 {q:'Which is a DISadvantage of DBMS?',options:['cost of data conversion','reduced redundancy','automatic backup','data integration'],answer:0,explain:'Migrating legacy data can cost more than the software.',miss:{1:'Advantage.',2:'Advantage.',3:'Advantage.'},hint:'Cost.'},
 {q:'"Data integration" means:',options:['combining data from different locations into one view','deleting duplicates','backing up','encrypting'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Unified view.'},
 {q:'Why may a DBMS be slow for small organisations?',options:['system overheads','no SQL','no tables','no backup'],answer:0,explain:'It is built for large multi-user loads.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Overheads.'}],
exam:[{q:'Q. Explain the advantages and disadvantages of DBMS.',marks:'10 marks',a:'<p><b>Advantages:</b> reduced redundancy (central storage); no inconsistency; data sharing with locking; fast information searching with SQL; concurrency; data integration; fast information access; decision support; automatic backup and recovery; data migration (frequent data faster); low maintenance cost; security and loss prevention; atomicity (failed payment, no deduction).</p><p><b>Disadvantages:</b> increased cost (hardware/software, workforce, data conversion); complexity; need for technical staff; failure risk of single repository; large size; frequent maintenance; backup/recovery challenges; security and privacy concerns; data integrity challenges; reduced efficiency (general purpose); single point of failure; performance limits and reduced speed for small organisations.</p>'},
 {q:'Q. Explain data redundancy and inconsistency with an example.',marks:'3 marks',a:'<p><b>Redundancy</b>: the same data stored in many places, e.g. apps A and B each storing name, age, address and DOB in their own files. <b>Inconsistency</b>: when one copy is changed and the others are not, they disagree. A DBMS keeps one central copy shared by all applications, so both problems are removed.</p>'}]});

L({id:'dbms:1.1.6',source:'Introduction to DBMS, Module I, 1.1.6',
core:`<b>Eleven types</b>: (1) <b>Centralised</b>: all records in one central system accessed from many places with authentication (university library database for all campuses). Pros: less tampering, consistency, better data quality/standards, cost-effective. Cons: slow for very large data, hard to update, server failure can lose everything. (2) <b>Distributed</b>: data spread over several connected databases (Cassandra, HBase, Ignite); <b>homogeneous</b> (same OS, software, hardware) or <b>heterogeneous</b> (different). Pros: modular growth, one server failure does not lose all data. (3) <b>Relational</b>: tables of rows (<b>tuples</b>) and columns (<b>attributes</b>), SQL; introduced by <b>E. F. Codd in 1970</b>; MySQL, SQL Server, Oracle, PostgreSQL; <b>ACID</b>: atomicity, consistency (valid state to valid state), isolation (as if alone), durability (survives failure). (4) <b>NoSQL</b> (Not Only SQL): unstructured/semi-structured, non-tabular, scalable; <b>key-value</b>, <b>document</b> (JSON/BSON), <b>graph</b> (nodes and edges, social networks), <b>column-oriented</b>; pros: no rigid schema, huge datasets, fast key access. (5) <b>Cloud</b>: on virtual platforms via <b>SaaS, PaaS, IaaS</b> (AWS, Azure, Google Cloud, Kamatera, PhoenixNAP, ScienceSoft). (6) <b>Object-oriented</b>: objects with encapsulation, inheritance, polymorphism. (7) <b>Hierarchical</b>: tree; each child has <b>one parent</b>; pointers (file systems, XML). (8) <b>Network</b>: graph; a child can have <b>many parents</b>. (9) <b>Personal</b>: one user's device; simple, small. (10) <b>Operational</b>: real-time day-to-day data (orders, payroll, inventory; retail till updating stock). (11) <b>Enterprise</b>: large organisations, many users, parallel queries, scalability.`,
terms:[['Centralised DB','all data in one system'],['Distributed DB','data spread over connected sites'],['Homogeneous / heterogeneous','same / different OS, software, hardware'],['NoSQL','Not Only SQL: non-tabular'],['Tuple / attribute','row / column'],['Hierarchical vs network','one parent vs many parents'],['Operational DB','real-time day-to-day transactions']],
analogy:{title:'ways to keep a family\'s photos',
 story:`<p>One big album at grandma\'s house that everyone visits (centralised). Albums kept in each family branch\'s home, linked by phone calls (distributed). Photos in a labelled grid of pockets (relational). A shoebox of mixed photos, notes and tickets with tags (NoSQL document). Photos on Google Photos (cloud). Your own phone gallery (personal). A family tree chart where each child has one parent line (hierarchical) versus a web where a cousin links to many relatives (network).</p>`,
 map:[['Grandma\'s album','centralised'],['Albums in each branch','distributed'],['Labelled grid','relational'],['Tagged shoebox','NoSQL'],['Google Photos','cloud'],['Your phone gallery','personal'],['Family tree','hierarchical'],['Web of relatives','network']],
 limit:'real systems mix types: a cloud database can be relational and distributed at once.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Centralised, distributed, relational, NoSQL, cloud and the other types of database.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Centralised vs distributed'},
  {id:'c',art:'db',x:250,y:210,s:1,label:'central DB',ly:62},
  {id:'u1',art:'pc',x:90,y:110,s:.6},
  {id:'u2',art:'pc',x:90,y:330,s:.6},
  {id:'u3',art:'pc',x:410,y:110,s:.6},
  {id:'u4',art:'pc',x:410,y:330,s:.6},
  {id:'g1',kind:'flow',from:'u1',to:'c',art:'dot',n:1,period:1.3,arc:0},
  {id:'g2',kind:'flow',from:'u2',to:'c',art:'dot',n:1,period:1.3,arc:0},
  {id:'g3',kind:'flow',from:'u3',to:'c',art:'dot',n:1,period:1.3,arc:0},
  {id:'g4',kind:'flow',from:'u4',to:'c',art:'dot',n:1,period:1.3,arc:0},
  {id:'cx',art:'cross',x:250,y:200,s:.9,o:0},
  {id:'d1',art:'db',x:620,y:140,s:.7,o:0,label:'site 1',ly:56},
  {id:'d2',art:'db',x:860,y:140,s:.7,o:0,label:'site 2',ly:56},
  {id:'d3',art:'db',x:740,y:320,s:.7,o:0,label:'site 3',ly:56},
  {id:'h1',kind:'flow',from:'d1',to:'d2',art:'dot',n:1,period:1.5,arc:0,o:0},
  {id:'h2',kind:'flow',from:'d2',to:'d3',art:'dot',n:1,period:1.5,arc:0,o:0},
  {id:'h3',kind:'flow',from:'d3',to:'d1',art:'dot',n:1,period:1.5,arc:0,o:0},
  {id:'ct',kind:'text',x:250,y:420,size:14,o:0,text:'one server down = everything down'},
  {id:'dt',kind:'text',x:740,y:420,size:14,o:0,text:'one site down = rest still works'},
  {id:'r',kind:'box',x:250,y:150,w:360,h:80,text:'Relational',sub:'tables, SQL, ACID · Codd 1970 · MySQL, Oracle',size:16,fill:'#e4edf6',o:0},
  {id:'n',kind:'box',x:710,y:150,w:360,h:80,text:'NoSQL',sub:'key-value · document · graph · column',size:16,fill:'#fdf3d8',o:0},
  {id:'cl',kind:'box',x:250,y:270,w:360,h:80,text:'Cloud',sub:'SaaS · PaaS · IaaS (AWS, Azure)',size:16,fill:'#eaf2e6',o:0},
  {id:'ot',kind:'box',x:710,y:270,w:420,h:80,text:'+ 6 more',sub:'object-oriented · hierarchical · network · personal · operational · enterprise',size:16,fill:'#f3eadb',o:0}
 ],
 steps:[
  {cap:'A <b>centralised</b> database keeps every record in one place, reached from many sites with authentication, like one university library database for all campuses.',to:{}},
  {cap:'It keeps data consistent and is cheap, but if the central server fails, <b>everything</b> is lost or stops.',to:{cx:{o:1,d:.2},ct:{o:1,d:.5},g1:{o:0},g2:{o:0},g3:{o:0},g4:{o:0}}},
  {cap:'A <b>distributed</b> database spreads data over connected sites (Cassandra, HBase). It can be homogeneous or heterogeneous, and one failed site does not lose everything.',
   to:{d1:{o:1,d:.2},d2:{o:1,d:.3},d3:{o:1,d:.4},h1:{o:1,d:.7},h2:{o:1,d:.7},h3:{o:1,d:.7},dt:{o:1,d:1}}},
  {cap:'Other types: <b>relational</b> (tables and SQL), <b>NoSQL</b> (flexible, huge data), <b>cloud</b> (on virtual platforms), plus object-oriented, hierarchical, network, personal, operational and enterprise: eleven in all.',
   to:{title:{text:'More database types'},c:{o:0},u1:{o:0},u2:{o:0},u3:{o:0},u4:{o:0},cx:{o:0},ct:{o:0},d1:{o:0},d2:{o:0},d3:{o:0},h1:{o:0},h2:{o:0},h3:{o:0},dt:{o:0},r:{o:1,d:.2},n:{o:1,d:.4},cl:{o:1,d:.6},ot:{o:1,d:.8}}}
 ]},
tryit:{sim:'buckets',intro:'Match each situation to the database type the book would use.',prompt:'Which type?',
 buckets:['Centralised','Distributed','Relational','NoSQL','Cloud','Hierarchical','Operational'],
 items:[{text:'One library database serving all campuses of a university',bucket:0,why:'Book example of centralised.'},
  {text:'A company keeps data on Cassandra nodes in three cities',bucket:1,why:'Data spread across connected sites.'},
  {text:'College marks in tables queried with SQL (MySQL)',bucket:2,why:'Rows, columns, SQL.'},
  {text:'Social network friends stored as nodes and edges',bucket:3,why:'Graph database (NoSQL).'},
  {text:'A startup rents a managed database on AWS (PaaS)',bucket:4,why:'Hosted on a cloud platform.'},
  {text:'XML file where every element has exactly one parent',bucket:5,why:'Tree, one parent per child.'},
  {text:'A supermarket till updating stock as each item is sold',bucket:6,why:'Real-time day-to-day operations.'}]},
example:{title:'Same data, relational vs NoSQL document',
 html:`${tb(['StudentID','Name','City'],[[1,'Asha','Delhi'],[2,'Bilal','Pune']])}<pre>{ "studentId": 1, "name": "Asha", "city": "Delhi",
  "hobbies": ["chess", "music"] }</pre><p>The relational table needs a fixed set of columns; adding "hobbies" (several values) needs another table. The NoSQL document stores it directly, no rigid schema (book NoSQL advantage). The relational version gives strong ACID guarantees and SQL joins.</p>`},
compare:{title:'Hierarchical vs network database',intro:'Both use links between records.',
 items:[{label:'Hierarchical',html:'<p>Tree: each child has <mark class="d">only one parent</mark>.</p>',effect:'simple paths (file systems, XML).'},
  {label:'Network',html:'<p>Graph: a child can have <mark class="d">many parents</mark>.</p>',effect:'flexible, complex relationships.'}],
 rule:'One parent = tree; many parents = network.'},
quiz:[{q:'The relational model was introduced by:',options:['E. F. Codd in 1970','Tim Berners-Lee in 1989','Charles Bachman in 1960','IBM in 2000'],answer:0,explain:'Book.',miss:{1:'Web.',2:'No.',3:'No.'},hint:'Codd.'},
 {q:'A distributed database where all sites use the same OS and software is:',options:['homogeneous','heterogeneous','centralised','personal'],answer:0,explain:'Same everywhere.',miss:{1:'Different.',2:'One site.',3:'One user.'},hint:'Homo = same.'},
 {q:'Which is NOT a NoSQL type in the book?',options:['Hierarchical store','Key-value','Document','Graph'],answer:0,explain:'The four: key-value, document, graph, column-oriented.',miss:{1:'It is.',2:'It is.',3:'It is.'},hint:'Four types.'},
 {q:'Durability means:',options:['committed results survive failures','transactions run alone','all or nothing','valid state to valid state'],answer:0,explain:'ACID D.',miss:{1:'Isolation.',2:'Atomicity.',3:'Consistency.'},hint:'Permanent.'},
 {q:'A disadvantage of a centralised database is:',options:['server failure can lose the whole database','more tampering','lower consistency','higher cost than distributed always'],answer:0,explain:'Book.',miss:{1:'It reduces tampering.',2:'It keeps consistency.',3:'Book says it is cost-effective.'},hint:'One server.'}],
exam:[{q:'Q. Explain any five types of database systems.',marks:'10 marks',a:'<p><b>Centralised:</b> all data in one central system accessed from many places (university library). Pros: consistency, less tampering, cost-effective. Cons: slow for big data, server failure loses all.</p><p><b>Distributed:</b> data spread over connected databases (Cassandra, HBase); homogeneous or heterogeneous; modular, one failure doesn\'t affect all.</p><p><b>Relational:</b> tables of tuples and attributes, SQL, Codd 1970, ACID properties.</p><p><b>NoSQL:</b> unstructured/semi-structured, key-value, document, graph, column-oriented; flexible and scalable.</p><p><b>Cloud:</b> hosted on virtual platforms via SaaS/PaaS/IaaS (AWS, Azure, Google Cloud).</p><p>Also: object-oriented, hierarchical (one parent), network (many parents), personal, operational (real-time), enterprise.</p>'},
 {q:'Q. Explain ACID properties.',marks:'4 marks',a:'<p><b>Atomicity:</b> a transaction runs completely or not at all. <b>Consistency:</b> moves the database from one valid state to another. <b>Isolation:</b> concurrent transactions do not affect each other. <b>Durability:</b> committed results are permanent even after failures.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:1.2.1',source:'Introduction to DBMS, Module I, Unit 1.2 introduction + 1.2.1',
core:`<b>Unit idea:</b> <b>DBMS architecture</b> is the blueprint of how the database, users and applications interact and how data is stored, managed and retrieved (engine, query processor, storage manager). By number of layers: <b>one-tier</b> (application and database on one system; local/standalone), <b>two-tier</b> (client talks directly to the database server; client-server apps), <b>three-tier</b> (an <b>application server</b> in the middle handles business logic, security and communication; most used today).<br><b>Three-level architecture</b> (proposed by the <b>ANSI/SPARC</b> committee) separates the user's view from physical storage to give <b>data independence</b>. <b>External level (view level)</b>: top; each user sees a <b>customised view</b>; users need not know tables or storage. <b>Conceptual level (logical level)</b>: the overall logical structure: entities, relationships, schemas, <b>constraints and security rules</b>; maintained by the <b>DBA</b>; bridge between the other two. <b>Internal level (physical level)</b>: lowest; how data is stored on disks: <b>storage allocation, indexing, access paths</b>. <b>Mapping</b> transforms requests and results between levels: <b>external/conceptual mapping</b> and <b>conceptual/internal mapping</b>. Mapping adds processing time, so it is <b>not suitable for small databases</b>.`,
terms:[['One/two/three-tier','layers between user and database'],['Application server','middle tier: business logic, security'],['ANSI/SPARC','committee that proposed the three levels'],['External level','user views'],['Conceptual level','logical structure, constraints; DBA'],['Internal level','physical storage, indexes, access paths'],['Mapping','translating requests between levels']],
analogy:{title:'a restaurant: menu, kitchen plan, storeroom',
 story:`<p>A diner sees only the menu card made for them: the kids' menu, the Jain menu, the full menu (external views). The head chef's master plan lists every dish, its ingredients and the rules (conceptual level). The storeroom decides which shelf and fridge each ingredient sits in (internal level). When you order "paneer tikka", the waiter translates it into the master recipe (external/conceptual mapping) and the cook translates that into "fridge 2, shelf 3" (conceptual/internal mapping). Rearranging the storeroom does not change any menu.</p>`,
 map:[['Different menu cards','external views'],['Master dish plan','conceptual schema'],['Storeroom shelves','internal / physical storage'],['Waiter translating order','external/conceptual mapping'],['Cook finding the shelf','conceptual/internal mapping'],['Head chef','DBA']],
 limit:'for a small tea stall this extra translation would just slow things down (mapping not suitable for small databases).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. One-, two- and three-tier architecture, and the three-level ANSI/SPARC view of a database.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Tiers: who talks to the database?'},
  {id:'t1',kind:'text',x:160,y:95,size:16,text:'1-tier'},
  {id:'t2',kind:'text',x:480,y:95,size:16,text:'2-tier',o:0},
  {id:'t3',kind:'text',x:800,y:95,size:16,text:'3-tier',o:0},
  {id:'p1',art:'pc',x:160,y:200,s:.9,label:'app + DB on one PC',ly:58},
  {id:'c2',art:'pc',x:480,y:160,s:.7,o:0,label:'client',ly:54},
  {id:'d2',art:'db',x:480,y:330,s:.7,o:0,label:'DB server',ly:56},
  {id:'f2',kind:'flow',x0:480,y0:215,x1:480,y1:285,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'c3',art:'laptop',x:800,y:140,s:.6,o:0,label:'client',ly:50},
  {id:'a3',art:'server',x:800,y:250,s:.55,o:0,label:'app server',ly:60},
  {id:'d3',art:'db',x:800,y:370,s:.6,o:0,label:'DB',ly:54},
  {id:'f3',kind:'flow',x0:800,y0:185,x1:800,y1:215,art:'dot',n:1,period:1.3,arc:0,o:0},
  {id:'f4',kind:'flow',x0:800,y0:300,x1:800,y1:335,art:'dot',n:1,period:1.3,arc:0,o:0},
  {id:'mt',kind:'text',x:800,y:470,size:13,o:0,text:'logic + security in the middle · most used'},
  {id:'ex',kind:'box',x:480,y:140,w:560,h:76,text:'External level (view)',sub:'each user sees their own customised view',size:16,fill:'#eaf2e6',o:0,s:.6},
  {id:'co',kind:'box',x:480,y:245,w:560,h:76,text:'Conceptual level (logical)',sub:'entities, relationships, constraints · kept by the DBA',size:16,fill:'#e4edf6',o:0,s:.6},
  {id:'in',kind:'box',x:480,y:350,w:560,h:76,text:'Internal level (physical)',sub:'how data sits on disk: storage, indexes',size:16,fill:'#fdf3d8',o:0,s:.6},
  {id:'di',kind:'text',x:480,y:445,size:15,o:0,text:'separating the levels gives data independence'}
 ],
 steps:[
  {cap:'Architecture is the blueprint of how users, apps and the database interact. In <b>one-tier</b>, the app and database live on the same machine.',to:{}},
  {cap:'In <b>two-tier</b>, the client talks straight to the database server: the classic client-server app.',to:{t2:{o:1},c2:{o:1,d:.2},d2:{o:1,d:.4},f2:{o:1,d:.7}}},
  {cap:'In <b>three-tier</b>, an <b>application server</b> sits in the middle and handles business logic, security and communication. This is the most used today.',
   to:{t3:{o:1},c3:{o:1,d:.2},a3:{o:1,d:.4},d3:{o:1,d:.6},f3:{o:1,d:.9},f4:{o:1,d:1.1},mt:{o:1,d:1.4}}},
  {cap:'The ANSI/SPARC <b>three-level architecture</b>: external (what each user sees), conceptual (the overall logical design) and internal (how it is stored on disk).',
   to:{title:{text:'Three-level architecture'},t1:{o:0},t2:{o:0},t3:{o:0},p1:{o:0},c2:{o:0},d2:{o:0},f2:{o:0},c3:{o:0},a3:{o:0},d3:{o:0},f3:{o:0},f4:{o:0},mt:{o:0},ex:{o:1,s:1,d:.2},co:{o:1,s:1,d:.5},in:{o:1,s:1,d:.8},di:{o:1,d:1.3}}}
 ]},
tryit:{sim:'model',intro:'Choose a change. See which level it belongs to and which levels must be touched.',
 inputs:[{id:'c',label:'Change',type:'select',options:['Hostel staff want to see Phone too','Add a new column Email to Student','Move data from HDD to SSD','Add an index on Name','Split Student into Student + Address tables','Switch to three-tier with an app server'],value:0}],
 compute:v=>{const R=[['External','View 3 only','Other views and storage unchanged'],['Conceptual','Conceptual schema (+ mapping)','Existing views keep working: logical data independence'],['Internal','Physical storage only','Views and conceptual schema unchanged: physical data independence'],['Internal','Access paths only','Queries get faster, nothing else changes'],['Conceptual','Conceptual schema + external/conceptual mapping','Views rebuilt through mapping, users see the same columns'],['Architecture tier','Client, app server, DB server','Business logic and security move to the middle tier']][v.c];
  const lv=['External','Conceptual','Internal'];let s='<svg viewBox="0 0 760 190">';lv.forEach((l,i)=>{const on=R[0]===l;s+='<rect x="200" y="'+(15+i*58)+'" width="360" height="46" fill="'+(on?'#e9d6b0':'#fff')+'" stroke="#333"/><text x="380" y="'+(43+i*58)+'" text-anchor="middle" font-size="13">'+l+' level'+(on?'  ← change here':'')+'</text>';});
  if(R[0]==='Architecture tier')s+='<text x="380" y="185" text-anchor="middle" font-size="12">Tiers are about machines; the three levels stay the same.</text>';s+='</svg>';
  return{svg:s,outs:[['Level',R[0],''],['What is modified',R[1],''],['Effect on others',R[2],'']],note:'The point of three levels: a change at one level should not force changes above it.'};}},
example:{title:'One college, three levels and three tiers',
 html:`${tb(['Level','College example'],[['External','Accounts view: Roll, Name, Fee. Exam view: Roll, Name, Marks.'],['Conceptual','Student(Roll PK, Name, Fee, Marks, Room), rule Marks 0-100, DBA controls access'],['Internal','Stored as B-tree file on SSD, index on Roll, 8 KB blocks']])}<p><b>Tiers:</b> the old lab program on one PC with MS Access = one-tier. A desktop app that connects straight to the MySQL server = two-tier. The student portal (browser → web/app server → database server) = three-tier.</p>`},
compare:{title:'Two-tier vs three-tier',intro:'The difference is the middle layer.',
 items:[{label:'Two-tier',html:'<p>Client talks <mark class="d">directly</mark> to the database server.</p>',effect:'simple client-server apps.'},
  {label:'Three-tier',html:'<p><mark class="d">Application server</mark> between client and database.</p>',effect:'business logic, security, communication in the middle; most used.'}],
 rule:'Add a middle server and you get three tiers.'},
quiz:[{q:'Who proposed the three-level architecture?',options:['ANSI/SPARC committee','E. F. Codd','IEEE 802','Tim Berners-Lee'],answer:0,explain:'Book.',miss:{1:'Relational model.',2:'LAN standards.',3:'Web.'},hint:'ANSI.'},
 {q:'Indexing and storage allocation belong to the:',options:['internal level','external level','conceptual level','view level'],answer:0,explain:'Physical level.',miss:{1:'User views.',2:'Logical structure.',3:'Same as external.'},hint:'Physical.'},
 {q:'Which level is maintained by the DBA and holds constraints and security rules?',options:['Conceptual','External','Internal','None'],answer:0,explain:'Logical level.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Logical.'},
 {q:'Why is mapping not suitable for small databases?',options:['it increases processing time','it deletes data','it needs internet','it removes views'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Time.'},
 {q:'An architecture with an application server between client and database is:',options:['three-tier','one-tier','two-tier','zero-tier'],answer:0,explain:'Most widely used.',miss:{1:'All on one system.',2:'Client direct to DB.',3:'No.'},hint:'Middle.'}],
exam:[{q:'Q. Explain the three-level architecture of DBMS.',marks:'5 marks',a:'<p>Proposed by ANSI/SPARC to separate the user view from physical storage and give data independence.</p><p><b>1. External (view) level:</b> top level; each user sees a customised view; no need to know structure or storage.</p><p><b>2. Conceptual (logical) level:</b> overall logical structure: entities, relationships, schema, constraints, security; maintained by the DBA; bridge between the other levels.</p><p><b>3. Internal (physical) level:</b> how data is stored: storage allocation, indexing, access paths.</p><p><b>Mapping:</b> external/conceptual and conceptual/internal mappings translate requests between levels; they add processing time, so not ideal for small databases.</p>'},
 {q:'Q. Differentiate one-, two- and three-tier architecture.',marks:'3 marks',a:'<p><b>One-tier:</b> application and database on the same system (standalone). <b>Two-tier:</b> client communicates directly with the database server. <b>Three-tier:</b> an application server between client and database handles business logic, security and communication; most widely used.</p>'}]});

L({id:'dbms:1.2.2',source:'Introduction to DBMS, Module I, 1.2.2',
core:`A <b>schema</b> is the <b>overall description (blueprint)</b> of a database: its logical structure, entities, attributes, relationships and constraints, often drawn as <b>schema diagrams</b>; created by database designers. <b>Three types</b>: <b>logical schema</b> (design at the logical level: entities, relationships, constraints), <b>physical schema</b> (how data is stored on media), <b>view schema</b> (how data is shown to users at the external level). Book example (School database): Teacher(Teacher_Name, Teacher_DOB, Teacher_Subject, Subject_Code), Subject(Subject_Name, Subject_Code, Teacher_Name), Department(Department_Name, Department_ID, Teacher_Name). An <b>instance</b> is the <b>data stored at a particular moment</b>: the current state or snapshot. It changes with INSERT, UPDATE, DELETE, but a <b>SELECT does not change it</b>. The DBMS keeps every instance valid using the constraints in the schema. Example: Teacher has 50 records today (instance of 50); add 50 tomorrow and the new instance has 100. <b>Difference</b>: schema = blueprint, <b>stays constant</b>, defines structure; instance = actual data at a moment, <b>changes frequently</b>.`,
terms:[['Schema','blueprint: structure, attributes, constraints'],['Logical schema','entities, relationships, constraints'],['Physical schema','storage on media'],['View schema','what users see'],['Instance','data at one moment (snapshot)'],['Schema diagram','drawing of tables and links']],
analogy:{title:'the attendance register and today\'s page',
 story:`<p>The printed format of the attendance register (columns: Roll, Name, Date, Present) is the schema; it is designed once and rarely changes. What is written in it right now (today's ticks for 48 students) is the instance. Every day new ticks change the instance, but the printed columns stay the same. Reading the register (SELECT) changes nothing.</p>`,
 map:[['Printed column layout','schema'],['Today\'s filled page','instance'],['Adding ticks','INSERT/UPDATE change the instance'],['Just reading it','SELECT: instance unchanged'],['Rule: Present must be P or A','constraint in the schema']],
 limit:'a schema can change (e.g. ALTER TABLE), just much more rarely than the instance.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The schema is the blueprint; the instance is the data inside it right now.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Schema: the blueprint'},
  {id:'sc',kind:'box',x:480,y:130,w:620,h:60,text:'Teacher(Teacher_Name, Teacher_DOB, Teacher_Subject, Subject_Code)',size:15,fill:'#e4edf6'},
  {id:'s2',kind:'box',x:300,y:215,w:360,h:44,text:'Subject(Subject_Name, Subject_Code, Teacher_Name)',size:12,fill:'#e4edf6',o:0},
  {id:'s3',kind:'box',x:690,y:215,w:360,h:44,text:'Department(Department_Name, Department_ID, …)',size:12,fill:'#e4edf6',o:0},
  {id:'ty',kind:'text',x:480,y:290,size:14,o:0,text:'logical schema · physical schema · view schema'},
  {id:'m1',kind:'meter',x:480,y:320,w:520,v:.25,label:'Teacher rows today',text:'50 records',color:'#6f8f5e',o:0},
  {id:'ins',kind:'text',x:480,y:378,size:15,o:0,text:'instance = the data at this moment'},
  {id:'ops',kind:'text',x:480,y:412,size:14,o:0,text:'INSERT / UPDATE / DELETE change the instance · SELECT does not'},
  {id:'cA',kind:'box',x:250,y:472,w:380,h:48,text:'schema: designed once, rarely changes',size:14,fill:'#e4edf6',o:0},
  {id:'cB',kind:'box',x:710,y:472,w:380,h:48,text:'instance: changes all the time',size:14,fill:'#fdf3d8',o:0}
 ],
 steps:[
  {cap:'A <b>schema</b> is the overall description of a database: its tables, attributes, relationships and constraints. Database designers create it.',to:{s2:{o:1,d:.3},s3:{o:1,d:.5}}},
  {cap:'Three types: <b>logical</b> schema (design), <b>physical</b> schema (how it is stored) and <b>view</b> schema (what users see).',to:{ty:{o:1,d:.2}}},
  {cap:'An <b>instance</b> is the data stored at one moment: a snapshot. Today the Teacher table has 50 records.',to:{title:{text:'Instance: the data right now'},m1:{o:1,d:.2},ins:{o:1,d:.5}}},
  {cap:'Add 50 more tomorrow and the new instance has 100. INSERT, UPDATE and DELETE change it; SELECT does not. The schema stays the same.',
   to:{m1:{v:.5,text:'100 records',label:'Teacher rows tomorrow',d:.2},ops:{o:1,d:.6},cA:{o:1,d:1},cB:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Apply a statement to the Teacher table. Does it change the schema, the instance, or nothing?',
 inputs:[{id:'c',label:'Statement',type:'select',options:['SELECT * FROM Teacher','INSERT INTO Teacher VALUES (\'Rao\',\'1980-02-11\',\'Maths\',\'M1\')','UPDATE Teacher SET Subject_Code=\'P2\' WHERE Teacher_Name=\'Iyer\'','DELETE FROM Teacher WHERE Teacher_Name=\'Khan\'','ALTER TABLE Teacher ADD DOJ DATE'],value:1}],
 compute:v=>{let cols=['Teacher_Name','Teacher_DOB','Teacher_Subject','Subject_Code'],rows=[['Iyer','1975-06-01','Physics','P1'],['Khan','1982-09-14','Chemistry','C1']],hl=()=>null,ch='nothing (read only)';
  if(v.c===1){rows.push(['Rao','1980-02-11','Maths','M1']);hl=ri=>ri===2?'#cfe3c8':null;ch='instance';}
  if(v.c===2){rows[0][3]='P2';hl=(ri,ci)=>ri===0&&ci===3?'#e9d6b0':null;ch='instance';}
  if(v.c===3){rows=rows.slice(0,1);ch='instance';}
  if(v.c===4){cols.push('DOJ');rows=rows.map(r=>r.concat('NULL'));hl=(ri,ci)=>ci===4?'#cfe0ea':null;ch='schema (and every row gets a new empty column)';}
  return{svg:tb(cols,rows,hl),outs:[['Changes the',ch,''],['Rows in the instance',rows.length,''],['Attributes in the schema',cols.length,'']],note:v.c===0?'SELECT only reads: the instance is unchanged (book).':v.c===4?'Schema changes are rare and done with DDL.':'Instances change all the time with DML.'};}},
example:{title:'The School schema as a diagram',
 html:`${tb(['Teacher','Subject','Department'],[['Teacher_Name','Subject_Name','Department_Name'],['Teacher_DOB','Subject_Code','Department_ID'],['Teacher_Subject','Teacher_Name','Teacher_Name'],['Subject_Code','','']])}<p>Subject_Code links Teacher to Subject; Teacher_Name appears in Subject and Department to connect them. This is the <b>logical schema</b>. The <b>physical schema</b> would say e.g. "Teacher stored in file teacher.ibd with an index on Teacher_Name". A <b>view schema</b> could show the principal only Teacher_Name and Department_Name.</p><p><i>Book note:</i> the attribute list mentions Date of Joining (DOJ), but the schema drawn below it leaves DOJ out; the try-it above shows adding it with ALTER TABLE.</p>`},
compare:{title:'Schema vs instance',intro:'The book\'s difference table.',
 items:[{label:'Schema',html:'<p><mark class="d">Blueprint</mark> of the database; <mark class="d">constant</mark>.</p>',effect:'defines structure and relationships.'},
  {label:'Instance',html:'<p><mark class="d">Data at a moment</mark>; <mark class="d">changes often</mark>.</p>',effect:'the actual current state.'}],
 rule:'Schema = the form; instance = what is filled in now.'},
quiz:[{q:'The collection of data stored in a database at a particular moment is the:',options:['instance','schema','view schema','mapping'],answer:0,explain:'A snapshot.',miss:{1:'Blueprint.',2:'User view design.',3:'No.'},hint:'Snapshot.'},
 {q:'Which statement does NOT change the instance?',options:['SELECT','INSERT','UPDATE','DELETE'],answer:0,explain:'It only retrieves.',miss:{1:'Adds rows.',2:'Changes values.',3:'Removes rows.'},hint:'Read only.'},
 {q:'The schema describing how data is stored on media is the:',options:['physical schema','logical schema','view schema','instance'],answer:0,explain:'Book.',miss:{1:'Entities, relationships.',2:'User presentation.',3:'Data.'},hint:'Physical.'},
 {q:'50 teachers today, 100 tomorrow. What changed?',options:['the instance','the schema','the physical schema','the view schema'],answer:0,explain:'Book example.',miss:{1:'Structure unchanged.',2:'No.',3:'No.'},hint:'Data.'}],
exam:[{q:'Q. Define schema and instance. Differentiate them.',marks:'5 marks',a:'<p><b>Schema:</b> the overall description or blueprint of a database: entities, attributes, relationships and constraints. Types: logical, physical and view schema. Example: Teacher(Teacher_Name, Teacher_DOB, Teacher_Subject, Subject_Code).</p><p><b>Instance:</b> the data stored in the database at a particular moment; changes with insert, update, delete (SELECT does not change it). Example: 50 teachers today, 100 tomorrow.</p><table class="t"><tr><th>Schema</th><th>Instance</th></tr><tr><td>blueprint</td><td>data at a moment</td></tr><tr><td>remains constant</td><td>changes frequently</td></tr><tr><td>defines structure</td><td>actual stored data</td></tr></table>'},
 {q:'Q. List the types of schema.',marks:'2 marks',a:'<p>Logical schema (entities, relationships, constraints), physical schema (storage on media), view schema (how data is presented to users at the external level).</p>'}]});

L({id:'dbms:1.2.3',source:'Introduction to DBMS, Module I, 1.2.3',
core:`<b>Data independence</b>: you can <b>change the schema at one level without changing the next higher level</b>; it separates data from the applications that use it and gives flexibility, scalability and easier maintenance. <b>Two types</b>. <b>Physical data independence</b>: separates the conceptual schema from the internal level; changes to physical storage do not affect the conceptual schema or programs; <b>easier to achieve</b>. Examples: new storage device (hard disk → SSD or tape), new file organisation, new storage data structures, new access methods or indexes, new compression or hashing, moving to another drive. <b>Logical data independence</b>: change the conceptual schema <b>without changing external views or application programs</b>; <b>harder</b>, because the DBMS must manage the external/conceptual mapping. Examples: add, modify or delete an entity, attribute or relationship; merge two relations; split one relation into two. <b>Comparison</b>: logical is about structure/definition of data and the conceptual schema, physical is about storage and the internal schema; logical is difficult, physical easier; logical matters for structural changes, physical for performance and storage. <b>Importance</b>: better data quality, lower maintenance cost, security and standards, no need to change data structures in programs, developers focus on design, integrity and consistency, easy physical tuning.`,
terms:[['Data independence','change one level without changing the level above'],['Physical data independence','storage changes do not affect the conceptual schema'],['Logical data independence','conceptual changes do not affect views/programs'],['Mapping','what makes independence possible']],
analogy:{title:'a mobile app and its phone',
 story:`<p>You move WhatsApp from a phone with an SD card to one with faster internal storage. Your chats look exactly the same: that is physical independence (storage changed, nothing above noticed). Later WhatsApp adds a "reactions" field to every message; your old chats still open and your screen layout works: that is logical independence (structure changed, your view did not break). The second is harder for the developers, because they must translate old views onto the new structure.</p>`,
 map:[['Changing storage card','physical change'],['Chats look the same','conceptual schema / apps unaffected'],['Adding a new field to messages','logical change'],['Old screens still work','external views unaffected'],['Developers\' translation work','external/conceptual mapping']],
 limit:'if a field your screen uses is deleted, even a good DBMS cannot hide that; logical independence has limits.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Changing one level of the database without breaking the level above: physical and logical data independence.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Data independence'},
  {id:'ex',kind:'box',x:300,y:130,w:420,h:70,text:'External views / apps',sub:'what users and programs see',size:16,fill:'#eaf2e6'},
  {id:'co',kind:'box',x:300,y:240,w:420,h:70,text:'Conceptual schema',sub:'tables, attributes, relationships',size:16,fill:'#e4edf6'},
  {id:'in',kind:'box',x:300,y:350,w:420,h:70,text:'Internal level',sub:'hard disk, files, indexes',size:16,fill:'#fdf3d8'},
  {id:'ok1',art:'check',x:560,y:240,s:.6,o:0},
  {id:'ok2',art:'check',x:560,y:130,s:.6,o:0},
  {id:'ph',kind:'box',x:770,y:350,w:300,h:90,text:'Physical independence',sub:'HDD → SSD, new index, compression',size:15,fill:'#ffffff',o:0},
  {id:'lo',kind:'box',x:770,y:240,w:300,h:90,text:'Logical independence',sub:'add an attribute, split a table',size:15,fill:'#ffffff',o:0},
  {id:'e1',kind:'text',x:770,y:440,size:14,o:0,text:'easier to achieve'},
  {id:'e2',kind:'text',x:770,y:150,size:14,o:0,text:'harder: mappings must be managed'}
 ],
 steps:[
  {cap:'<b>Data independence</b> means you can change the schema at one level without changing the level above it. The three levels from 1.2.1 make this possible.',to:{}},
  {cap:'<b>Physical data independence</b>: change the storage (hard disk to SSD, a new index or compression) and the conceptual schema and programs do not change. It is easier to achieve.',
   to:{in:{text:'Internal level',sub:'moved to SSD + new index',fill:'#f8e3dc',d:.2},ph:{o:1,d:.5},ok1:{o:1,d:1},e1:{o:1,d:1.3}}},
  {cap:'<b>Logical data independence</b>: add, change or remove an attribute, merge or split tables, and the users\' views and programs still work. It is harder, because the DBMS must manage the mapping.',
   to:{in:{fill:'#fdf3d8',sub:'hard disk, files, indexes'},ph:{o:.4},ok1:{o:0},co:{sub:'new attribute: email',fill:'#f8e3dc',d:.2},lo:{o:1,d:.5},ok2:{o:1,d:1},e2:{o:1,d:1.3}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each change into the type of data independence that protects programs from it.',prompt:'Which type?',
 buckets:['Physical data independence','Logical data independence'],
 items:[{text:'Moving the database from hard disk to SSD',bucket:0,why:'Storage device change.'},
  {text:'Adding an index on Name',bucket:0,why:'Access method change.'},
  {text:'Changing the hashing or compression algorithm',bucket:0,why:'Internal storage technique.'},
  {text:'Adding a new attribute Email to Student',bucket:1,why:'Conceptual schema change.'},
  {text:'Merging Student and Hostel into one relation',bucket:1,why:'Merging relations is logical.'},
  {text:'Splitting Employee into Employee and Salary tables',bucket:1,why:'Splitting a relation is logical.'},
  {text:'Moving the database files to another drive',bucket:0,why:'Physical location change.'}]},
example:{title:'Split a table without breaking the old report',
 html:`<p>Old conceptual schema: <code>Emp(EmpNo, Name, Salary, Bank, IFSC)</code>. The payroll report reads Name and Salary.</p><p>New schema (logical change): <code>Emp(EmpNo, Name, Salary)</code> + <code>BankInfo(EmpNo, Bank, IFSC)</code>.</p><pre>CREATE VIEW EmpOld AS
SELECT e.EmpNo, e.Name, e.Salary, b.Bank, b.IFSC
FROM Emp e JOIN BankInfo b ON e.EmpNo = b.EmpNo;</pre><p>The view re-creates the old shape, so the report still works. That is logical data independence through mapping. Later the DBA moves both tables to SSD; nobody notices (physical independence).</p><p><i>Book note:</i> its comparison table says logical changes "may require changes in application programs". That happens only when a change is too big for the mapping to hide; the aim of logical data independence is to avoid it.</p>`},
compare:{title:'Logical vs physical data independence',intro:'From the book\'s comparison table.',
 items:[{label:'Logical',html:'<p>Changes to the <mark class="d">conceptual schema</mark> (attributes, entities, relations). <mark class="d">Difficult</mark>.</p>',effect:'views/programs protected via external/conceptual mapping.'},
  {label:'Physical',html:'<p>Changes to the <mark class="d">internal schema</mark> (devices, indexes, hashing). <mark class="d">Easier</mark>.</p>',effect:'conceptual schema and programs unaffected; used for performance.'}],
 rule:'Logical = what data; physical = where and how stored.'},
quiz:[{q:'Switching from hard disk to SSD without changing programs is:',options:['physical data independence','logical data independence','normalisation','a schema change'],answer:0,explain:'Storage-level change.',miss:{1:'That is about the conceptual schema.',2:'No.',3:'No.'},hint:'Storage.'},
 {q:'Which is harder to achieve?',options:['Logical data independence','Physical data independence','Both equal','Neither exists'],answer:0,explain:'Needs external/conceptual mapping.',miss:{1:'Easier.',2:'No.',3:'No.'},hint:'Structure.'},
 {q:'Splitting one relation into two is an example under:',options:['logical data independence','physical data independence','instance change','DCL'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Conceptual.'},
 {q:'Data independence means:',options:['changing one level\'s schema without changing the next higher level','storing data without a DBMS','each user has their own copy','no schema'],answer:0,explain:'Book definition.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Levels.'}],
exam:[{q:'Q. What is data independence? Explain its types.',marks:'5 marks',a:'<p><b>Data independence</b> is the ability to modify the schema at one level without changing the schema at the next higher level; it separates data from applications.</p><p><b>Physical data independence:</b> changes in internal storage do not affect the conceptual schema or programs; easier. Examples: new storage device, file organisation, index, hashing, compression, location.</p><p><b>Logical data independence:</b> changes in the conceptual schema do not affect external views or programs; harder because of mapping. Examples: add/delete attributes or entities, merge or split relations.</p><p><b>Importance:</b> data quality, lower maintenance cost, security and standards, programs need not change, integrity and consistency, easy performance tuning.</p>'},
 {q:'Q. Differentiate logical and physical data independence.',marks:'3 marks',a:'<table class="t"><tr><th>Logical</th><th>Physical</th></tr><tr><td>structure/definition of data</td><td>storage/physical organisation</td></tr><tr><td>conceptual schema</td><td>internal schema</td></tr><tr><td>difficult</td><td>easier</td></tr><tr><td>e.g. add/delete attributes</td><td>e.g. change device, index, hashing</td></tr></table>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:1.2.4',source:'Introduction to DBMS, Module I, 1.2.4',
core:`After design, the conceptual and internal schemas and their mappings are specified. Where levels are not strictly separated, one <b>DDL</b> is used by the DBA and designers for both; a <b>DDL compiler</b> processes DDL statements and stores the schema descriptions in the <b>DBMS catalogue</b>. With clear separation: <b>DDL</b> defines the conceptual schema, <b>SDL (Storage Definition Language)</b> the internal schema; for a full three-schema setup a <b>VDL (View Definition Language)</b> defines user views. Modern RDBMSs have no separate SDL (storage set by parameters), and <b>SQL</b> combines DDL, VDL and DML plus constraints and schema evolution (early SQL had SDL parts, later removed). <b>Four language types</b>: <b>DDL</b> (CREATE, ALTER, DROP, TRUNCATE, RENAME: structure and metadata); <b>DML</b> (SELECT, INSERT, UPDATE, DELETE), either <b>procedural</b> (user says <i>how</i>) or <b>non-procedural</b> (user says <i>what</i>, e.g. SQL); <b>DCL</b> (GRANT, REVOKE: permissions); <b>TCL</b> (COMMIT saves, ROLLBACK undoes, SAVEPOINT marks a point to roll back to, SET TRANSACTION sets properties). <b>Interfaces</b>: <b>menu-based</b> (step-by-step options, web browsing), <b>form-based</b> (fill fields to insert/search; naive users; SQL*Forms, Oracle Forms), <b>GUI</b> (diagrams, drag-and-drop), <b>natural language</b> (plain English translated to queries; like search engines), <b>speech input/output</b> (directory, flight times, bank balance), <b>parametric user</b> interfaces (bank tellers pressing function keys), <b>DBA interfaces</b> (accounts, grants, parameters, schema changes).`,
terms:[['DDL compiler','turns DDL into schema descriptions in the catalogue'],['SDL','Storage Definition Language: internal schema'],['VDL','View Definition Language: user views'],['Procedural DML','says how to get data'],['Non-procedural DML','says what data (SQL)'],['DCL','GRANT, REVOKE'],['TCL','COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION'],['Parametric user','repeats fixed operations (teller)']],
analogy:{title:'running a school exam',
 story:`<p>The exam committee designs the answer sheet format (DDL). Teachers fill and correct marks (DML). The principal decides who may see or change marks (DCL: grant and revoke). While entering marks, the teacher can mark a "checkpoint" after Section A, undo back to it if Section B goes wrong (SAVEPOINT, ROLLBACK), and finally sign the sheet so it is final (COMMIT). Students check results through a website menu, a form with their roll number, or by phoning an automated line (interfaces).</p>`,
 map:[['Designing the sheet format','DDL'],['Filling marks','DML'],['Who may see/change','DCL'],['Checkpoint after Section A','SAVEPOINT'],['Undo to checkpoint','ROLLBACK'],['Signing the sheet','COMMIT'],['Website menu / form / phone line','menu, form, speech interfaces']],
 limit:'in many databases DDL commands commit automatically, so you cannot roll back a DROP.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. DDL, SDL and VDL for the three levels, and the four SQL command families.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'One language per level'},
  {id:'ex',kind:'box',x:300,y:140,w:400,h:64,text:'External views',size:16,fill:'#eaf2e6'},
  {id:'co',kind:'box',x:300,y:240,w:400,h:64,text:'Conceptual schema',size:16,fill:'#e4edf6'},
  {id:'in',kind:'box',x:300,y:340,w:400,h:64,text:'Internal schema',size:16,fill:'#fdf3d8'},
  {id:'l1',kind:'text',x:700,y:140,size:16,o:0,text:'VDL: View Definition Language'},
  {id:'l2',kind:'text',x:700,y:240,size:16,o:0,text:'DDL: Data Definition Language'},
  {id:'l3',kind:'text',x:700,y:340,size:16,o:0,text:'SDL: Storage Definition Language'},
  {id:'cat',art:'book',x:870,y:440,s:.5,o:0,label:'DBMS catalogue',ly:56},
  {id:'sq',kind:'text',x:440,y:420,size:14,o:0,text:'modern SQL merges DDL + VDL + DML; storage is set by parameters (no separate SDL)'},
  {id:'k1',kind:'box',x:250,y:150,w:380,h:80,text:'DDL',sub:'CREATE · ALTER · DROP · TRUNCATE · RENAME',size:17,fill:'#e4edf6',o:0,s:.6},
  {id:'k2',kind:'box',x:710,y:150,w:380,h:80,text:'DML',sub:'SELECT · INSERT · UPDATE · DELETE',size:17,fill:'#fdf3d8',o:0,s:.6},
  {id:'k3',kind:'box',x:250,y:270,w:380,h:80,text:'DCL',sub:'GRANT · REVOKE (permissions)',size:17,fill:'#eaf2e6',o:0,s:.6},
  {id:'k4',kind:'box',x:710,y:270,w:380,h:80,text:'TCL',sub:'COMMIT · ROLLBACK · SAVEPOINT · SET TRANSACTION',size:17,fill:'#f3eadb',o:0,s:.6},
  {id:'pr',kind:'text',x:480,y:380,size:14,o:0,text:'DML can be procedural (say how) or non-procedural (say what, like SQL)'}
 ],
 steps:[
  {cap:'When levels are kept apart, each gets its own language: <b>DDL</b> for the conceptual schema, <b>SDL</b> for the internal one, <b>VDL</b> for user views.',
   to:{l2:{o:1,d:.2},l3:{o:1,d:.5},l1:{o:1,d:.8}}},
  {cap:'A <b>DDL compiler</b> stores the schema descriptions in the DBMS catalogue. Modern SQL merges these languages into one, and storage is set by parameters.',to:{cat:{o:1,d:.2},sq:{o:1,d:.6}}},
  {cap:'Today\'s four command families: <b>DDL</b> (structure), <b>DML</b> (data), <b>DCL</b> (permissions) and <b>TCL</b> (transactions).',
   to:{title:{text:'Four kinds of SQL command'},ex:{o:0},co:{o:0},in:{o:0},l1:{o:0},l2:{o:0},l3:{o:0},cat:{o:0},sq:{o:0},k1:{o:1,s:1,d:.2},k2:{o:1,s:1,d:.4},k3:{o:1,s:1,d:.6},k4:{o:1,s:1,d:.8},pr:{o:1,d:1.3}}}
 ]},
tryit:{sim:'model',intro:'Run a short transaction on Students. Choose where the savepoint goes and how it ends.',
 inputs:[{id:'sp',label:'SAVEPOINT A placed after',type:'select',options:['no savepoint','update 1','update 2'],value:1},{id:'end',label:'Transaction ends with',type:'select',options:['COMMIT','ROLLBACK','ROLLBACK TO A then COMMIT'],value:2}],
 compute:v=>{const steps=['UPDATE fee of 101 to 9000','UPDATE fee of 102 to 9500','DELETE student 103'];const base={101:8000,102:8000,103:8000};
  const apply=n=>{const s=Object.assign({},base);if(n>=1)s[101]=9000;if(n>=2)s[102]=9500;if(n>=3)delete s[103];return s;};
  let keep;if(v.end===0)keep=3;else if(v.end===1)keep=0;else keep=v.sp===0?0:v.sp;
  const fin=apply(keep);const rows=[101,102,103].map(k=>[k,fin[k]!=null?fin[k]:'(deleted)']);
  const log=steps.map((s,i)=>(i<keep?'✔ ':'↶ ')+s).concat([v.sp?'SAVEPOINT A after update '+v.sp:'(no savepoint)',['COMMIT','ROLLBACK','ROLLBACK TO A; COMMIT'][v.end]]);
  return{svg:tb(['Student_ID','Fee (saved)'],rows,(ri,ci,c)=>c==='(deleted)'?'#f4c7c3':null)+'<pre style="font-size:12px">'+log.join('\n')+'</pre>',outs:[['Statements kept',keep+' of 3',''],['Statements undone',3-keep,'']],note:v.end===2&&v.sp===0?'ROLLBACK TO A needs a savepoint named A; with none, the safe result is that nothing is kept.':'SAVEPOINT lets you undo only part of a transaction; COMMIT makes the rest permanent.'};}},
example:{title:'All four languages in one session',
 html:`<pre>-- DDL
CREATE TABLE Students (Student_ID INT PRIMARY KEY, Name VARCHAR(50),
                       Age INT, Course VARCHAR(30));
-- DML
INSERT INTO Students VALUES (101,'Riya',19,'BCA');
SELECT Name, Course FROM Students WHERE Age > 18;
-- TCL
UPDATE Students SET Course = 'B.Tech' WHERE Student_ID = 101;
COMMIT;
-- DCL
GRANT SELECT, UPDATE ON Students TO user1;
REVOKE UPDATE ON Students FROM user1;</pre><p>After the REVOKE, user1 can still read Students but can no longer change it.</p>`},
compare:{title:'Procedural vs non-procedural DML',intro:'Two kinds of DML in the book.',
 items:[{label:'Procedural',html:'<p>User specifies <mark class="d">how</mark> to get the data (step by step).</p>',effect:'more control, more code.'},
  {label:'Non-procedural',html:'<p>User specifies <mark class="d">what</mark> data is needed (SQL).</p>',effect:'DBMS decides the steps.'}],
 rule:'Procedural = how; non-procedural = what.'},
quiz:[{q:'Which language contains GRANT and REVOKE?',options:['DCL','DDL','DML','TCL'],answer:0,explain:'Permissions.',miss:{1:'Structure.',2:'Data.',3:'Transactions.'},hint:'Control.'},
 {q:'SAVEPOINT belongs to:',options:['TCL','DCL','DDL','VDL'],answer:0,explain:'Transaction control.',miss:{1:'No.',2:'No.',3:'Views.'},hint:'Transactions.'},
 {q:'SQL is an example of:',options:['non-procedural DML','procedural DML','SDL only','a menu interface'],answer:0,explain:'You say what, not how.',miss:{1:'No.',2:'No.',3:'No.'},hint:'What.'},
 {q:'The language used to define the internal schema when levels are separated is:',options:['SDL','VDL','DCL','TCL'],answer:0,explain:'Storage Definition Language.',miss:{1:'Views.',2:'No.',3:'No.'},hint:'Storage.'},
 {q:'A bank teller pressing function keys for deposits uses a:',options:['parametric user interface','natural language interface','GUI only','DBA interface'],answer:0,explain:'Repetitive fixed operations.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Parameters.'}],
exam:[{q:'Q. Explain the types of DBMS languages with commands.',marks:'5 marks',a:'<p><b>DDL</b> defines structure: CREATE, ALTER, DROP, TRUNCATE, RENAME. <b>DML</b> retrieves and changes data: SELECT, INSERT, UPDATE, DELETE; procedural (how) or non-procedural (what, e.g. SQL). <b>DCL</b> controls access: GRANT, REVOKE. <b>TCL</b> manages transactions: COMMIT (save), ROLLBACK (undo), SAVEPOINT (mark), SET TRANSACTION (properties).</p><p>Also SDL (internal schema) and VDL (views); SQL combines DDL, VDL and DML. A DDL compiler stores schema descriptions in the catalogue.</p>'},
 {q:'Q. List DBMS interfaces.',marks:'3 marks',a:'<p>Menu-based, form-based (SQL*Forms, Oracle Forms), graphical (GUI), natural language, speech input/output, interfaces for parametric users (bank tellers), and DBA interfaces (accounts, permissions, parameters, schema changes).</p>'}]});

L({id:'dbms:1.2.5',source:'Introduction to DBMS, Module I, 1.2.5',
core:`A <b>data model</b> is a conceptual framework for how data is <b>stored, organised, related and manipulated</b>; it uses symbols and text for entities, attributes and relationships so designers and stakeholders understand the structure. The <b>relational model</b> is the most used. Others listed: hierarchical, network, ER, relational, object-oriented, object-relational, flat, semi-structured, associative, context. <b>1 Hierarchical</b> (first model): tree with one root; each child has <b>one parent</b>; <b>one-to-many</b> (org charts, sitemaps; "Shoes" → Men's/Women's → Sneakers/Formal); uses <b>pointers</b>; <b>deleting a parent deletes its children</b>. Pros: simple, fast traversal, automatic integrity. Cons: no many-to-many, no multiple parents, accidental data loss. <b>2 Network</b>: extension of hierarchical; <b>graph</b>; many parents; supports 1:1, 1:N and <b>M:N</b>; multiple access paths; <b>circular linked lists</b> (Student linked to Library and Department). Pros: faster access, integrity. Cons: complex to design and maintain. <b>3 ER model</b>: high-level conceptual, <b>ER diagrams</b> of entities, attributes, relationships (Teacher works for Department). Pros: graphical, easy to convert to relational, clear. Cons: no standard notation, hidden details, limited constraints, no data manipulation. <b>4 Relational</b> (E. F. Codd): two-dimensional tables (<b>relations</b>) of <b>tuples</b> and <b>attributes</b>; linked by <b>keys, not pointers</b>. Pros: simple, scalable, structural independence. Cons: hardware overhead, risk of poor design. <b>5 Object-oriented</b>: objects with attributes and <b>methods</b>; encapsulation, inheritance, polymorphism (Employee with Calculate_Salary(), linked to Department by Dept_ID). Pros: real-world, complex types (images, audio, video), reuse. Cons: complex, less efficient for large relational work, limited support.`,
terms:[['Data model','framework for how data is stored and related'],['Hierarchical','tree, one parent, pointers'],['Network','graph, many parents, M:N'],['ER model','diagram of entities, attributes, relationships'],['Relation','a table'],['Tuple / attribute','row / column'],['OODM','objects = attributes + methods']],
analogy:{title:'five ways to organise a school\'s information',
 story:`<p>A <b>family tree</b> chart where each child has one parent (hierarchical). A <b>web of strings</b> on a notice board linking each student to library, sports and department (network). A <b>planning sketch</b> on the whiteboard with boxes and arrows before anything is built (ER). <b>Neat registers</b> with columns linked by roll numbers (relational). <b>Student ID cards with a chip</b> that hold data and can also do things like "pay canteen bill" (object-oriented).</p>`,
 map:[['Family tree chart','hierarchical model'],['Web of strings','network model'],['Whiteboard sketch','ER model'],['Registers linked by roll number','relational model'],['Smart ID card (data + actions)','object-oriented model']],
 limit:'models are not exclusive: you usually draw an ER model first and then implement it as relational tables.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Hierarchical, network and relational data models, drawn so you can see the difference.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Hierarchical model: a tree'},
  {id:'r',kind:'box',x:480,y:110,w:150,h:44,text:'Shoes',size:15,fill:'#e4edf6'},
  {id:'m',kind:'box',x:300,y:210,w:150,h:44,text:'Men\'s',size:15,fill:'#fdf3d8'},
  {id:'w',kind:'box',x:660,y:210,w:150,h:44,text:'Women\'s',size:15,fill:'#fdf3d8'},
  {id:'s1',kind:'box',x:210,y:310,w:140,h:44,text:'Sneakers',size:14,fill:'#f3eadb'},
  {id:'s2',kind:'box',x:390,y:310,w:140,h:44,text:'Formal',size:14,fill:'#f3eadb'},
  {id:'s3',kind:'box',x:660,y:310,w:140,h:44,text:'Sandals',size:14,fill:'#f3eadb'},
  {id:'e1',kind:'line',pts:[[480,132],[300,188]],v:1},
  {id:'e2',kind:'line',pts:[[480,132],[660,188]],v:1},
  {id:'e3',kind:'line',pts:[[300,232],[210,288]],v:1},
  {id:'e4',kind:'line',pts:[[300,232],[390,288]],v:1},
  {id:'e5',kind:'line',pts:[[660,232],[660,288]],v:1},
  {id:'ht',kind:'text',x:480,y:400,size:14,o:0,text:'one parent per child · 1:N only · delete parent → children go too'},
  {id:'st',kind:'box',x:480,y:310,w:150,h:44,text:'Student',size:15,fill:'#fdf3d8',o:0},
  {id:'lb',kind:'box',x:250,y:160,w:150,h:44,text:'Library',size:15,fill:'#e4edf6',o:0},
  {id:'dp',kind:'box',x:710,y:160,w:150,h:44,text:'Department',size:15,fill:'#e4edf6',o:0},
  {id:'n1',kind:'line',pts:[[250,182],[480,288]],v:0},
  {id:'n2',kind:'line',pts:[[710,182],[480,288]],v:0},
  {id:'nt',kind:'text',x:480,y:400,size:14,o:0,text:'a graph: many parents allowed · 1:1, 1:N, M:N · complex to maintain'},
  {id:'tb',kind:'box',x:480,y:170,w:480,h:44,text:'Roll | Name | Dept',size:16,fill:'#e4edf6',o:0},
  {id:'tb1',kind:'box',x:480,y:216,w:480,h:40,text:'101 | Asha | BCA',size:15,fill:'#ffffff',o:0},
  {id:'tb2',kind:'box',x:480,y:258,w:480,h:40,text:'102 | Ravi | BCA',size:15,fill:'#ffffff',o:0},
  {id:'rt',kind:'text',x:480,y:340,size:15,o:0,text:'relational: tables of rows and columns · the most used model'},
  {id:'ot',kind:'text',x:480,y:380,size:13,o:0,text:'also: ER, object-oriented, object-relational, flat, semi-structured, associative, context'}
 ],
 steps:[
  {cap:'A <b>data model</b> describes how data is organised and related. The first was the <b>hierarchical</b> model: a tree with one root, and each child has exactly one parent.',to:{}},
  {cap:'It is fast and simple, but it cannot show many-to-many links, and deleting a parent also deletes its children.',to:{ht:{o:1,d:.2},m:{fill:'#f8e3dc',d:.6},s1:{o:.3,d:.9},s2:{o:.3,d:.9},e3:{o:.3},e4:{o:.3}}},
  {cap:'The <b>network</b> model extends it into a graph: a record can have <b>many parents</b>. A Student links to both Library and Department.',
   to:{title:{text:'Network model: a graph'},r:{o:0},m:{o:0},w:{o:0},s1:{o:0},s2:{o:0},s3:{o:0},e1:{o:0},e2:{o:0},e3:{o:0},e4:{o:0},e5:{o:0},ht:{o:0},st:{o:1,d:.2},lb:{o:1,d:.3},dp:{o:1,d:.4},n1:{v:1,d:.7},n2:{v:1,d:.9},nt:{o:1,d:1.3}}},
  {cap:'The <b>relational</b> model keeps data in simple tables of rows and columns. It is the most widely used.',
   to:{title:{text:'Relational model: tables'},st:{o:0},lb:{o:0},dp:{o:0},n1:{o:0},n2:{o:0},nt:{o:0},tb:{o:1,d:.2},tb1:{o:1,d:.4},tb2:{o:1,d:.5},rt:{o:1,d:.6},ot:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Pick a model and see the same Teacher-Department data represented in it.',
 inputs:[{id:'m',label:'Data model',type:'select',options:['Hierarchical','Network','ER','Relational','Object-oriented'],value:3}],
 compute:v=>{const H=[
  '<pre>Department: Physics\n ├── Teacher: Iyer\n └── Teacher: Rao\nDepartment: Maths\n └── Teacher: Khan\n(each teacher has ONE parent department)</pre>',
  '<pre>Physics ──┐\n          ├── Iyer (teaches both)\nMaths   ──┘\nMaths   ───── Khan\n(a record may have many parents)</pre>',
  '<pre>[Teacher] ──&lt;works for&gt;── [Department]\n  │ Teacher_ID, Name, Age,       │ Dept_ID, Dept_Name\n  │ Salary, Mobile_Number</pre>',
  tb(['Teacher_ID','Name','Dept_ID (FK)'],[[1,'Iyer','D1'],[2,'Rao','D1'],[3,'Khan','D2']])+tb(['Dept_ID (PK)','Dept_Name'],[['D1','Physics'],['D2','Maths']]),
  '<pre>class Teacher { Name; Job_Title; Dept_ID;\n                Calculate_Salary() }\nclass Department { Dept_ID; Dept_Name }\n(objects linked by Dept_ID; data + behaviour together)</pre>'][v.m];
  const I=[['Tree','one-to-many','simple, fast traversal','no many-to-many'],['Graph','many-to-many','faster access, more paths','complex to design'],['Diagram','any (conceptual)','easy to communicate','no standard notation'],['Tables','via keys','simple, scalable, independent','hardware overhead'],['Objects','many-to-many','real-world, reusable','complex implementation']][v.m];
  return{svg:H,outs:[['Structure',I[0],''],['Relationships',I[1],''],['Advantage',I[2],''],['Disadvantage',I[3],'']],note:'Same facts, five shapes. The book\'s comparison table is exactly these four columns.'};}},
example:{title:'The book\'s comparison table',
 html:`${tb(['Model','Structure','Relationship','Advantage','Disadvantage'],[['Hierarchical','Tree','One-to-many','Simple, fast traversal','No many-to-many'],['Network','Graph','Many-to-many','Faster access, more connections','Complex to design'],['ER','Diagram','Any (conceptual)','Easy communication, clear','No standard notation'],['Relational','Tables','One-to-many via keys','Simple, scalable, independent','Hardware overheads'],['Object-oriented','Objects','Many-to-many','Real-world, reusable','Complex implementation']])}`},
compare:{title:'Hierarchical vs relational',intro:'How records are linked.',
 items:[{label:'Hierarchical',html:'<p>Linked by <mark class="d">pointers</mark> in a tree; navigate from root.</p>',effect:'fast for fixed paths, no M:N.'},
  {label:'Relational',html:'<p>Linked by <mark class="d">keys</mark> in tables; no navigation.</p>',effect:'simple, flexible queries.'}],
 rule:'Pointers make paths; keys make links.'},
quiz:[{q:'Which was the first DBMS model?',options:['Hierarchical','Relational','ER','Object-oriented'],answer:0,explain:'Book.',miss:{1:'Later (Codd).',2:'Conceptual.',3:'Later.'},hint:'Tree.'},
 {q:'In which model does deleting a parent delete its children?',options:['Hierarchical','Relational','ER','Network only'],answer:0,explain:'Deletion dependency.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Tree.'},
 {q:'The relational model links tables using:',options:['keys','pointers','circular lists','methods'],answer:0,explain:'Not pointers.',miss:{1:'Hierarchical/network.',2:'Network.',3:'OODM.'},hint:'Primary/foreign.'},
 {q:'A disadvantage of the ER model is:',options:['no standard notation','cannot be drawn','too low-level','needs pointers'],answer:0,explain:'Book.',miss:{1:'No.',2:'High-level.',3:'No.'},hint:'Notation.'},
 {q:'Which model combines data and behaviour (methods)?',options:['Object-oriented','Network','Flat','Hierarchical'],answer:0,explain:'Encapsulation.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Objects.'}],
exam:[{q:'Q. What is a data model? Explain any four data models.',marks:'10 marks',a:'<p>A <b>data model</b> is a conceptual framework that defines how data is stored, organised, related and manipulated in a database.</p><p><b>Hierarchical:</b> tree, one root, each child one parent, one-to-many, pointers; deleting a parent deletes children. + simple, fast; − no M:N.</p><p><b>Network:</b> graph, multiple parents, M:N, multiple access paths, circular linked lists. + faster access; − complex.</p><p><b>ER:</b> high-level conceptual model with ER diagrams of entities, attributes and relationships. + easy communication; − no standard notation, no data manipulation.</p><p><b>Relational</b> (Codd): tables (relations) of tuples and attributes linked by keys. + simple, scalable, structural independence; − hardware overhead.</p><p><b>Object-oriented:</b> objects with attributes and methods; encapsulation, inheritance, polymorphism. + real-world, complex types; − complex.</p>'}]});

L({id:'dbms:1.2.6',source:'Introduction to DBMS, Module I, 1.2.6',
core:`<b>DDL</b> creates, modifies and deletes <b>structural components</b> (tables, views, schemas, indexes); it is a <b>subset of SQL</b> with English-like syntax and defines the schema, data types, relationships and constraints. Commands: <b>CREATE</b> (<code>CREATE TABLE name (columns) parameters;</code>, e.g. Employee with Employee_ID INTEGER PRIMARY KEY, First_Name CHAR(50) NULL, Last_Name CHAR(75) NOT NULL; CHAR(50) = type and max length; ; ends the statement), <b>ALTER</b> (add/delete/modify columns and constraints, e.g. <code>ALTER TABLE Employee ADD PRIMARY KEY (Employee_ID);</code>), <b>DROP</b> (deletes the whole object, data and structure; <b>cannot be rolled back</b>), <b>TRUNCATE</b> (removes all rows, keeps structure; <b>faster than DELETE</b> because it does not log each row), <b>RENAME</b> (<code>ALTER TABLE Employee RENAME TO Staff;</code>), <b>COMMENT</b> (<code>COMMENT ON TABLE Employee IS '...';</code>). <b>DML</b> inserts, updates, deletes and retrieves data; also a subset of SQL; manages concurrency and locking. Commands: <b>INSERT, UPDATE, DELETE, SELECT</b> (sometimes called <b>DQL</b>), <b>LOCK, CALL</b> (runs a PL/SQL or Java subprogram), <b>EXPLAIN PLAN</b>. <b>Differences</b>: purpose structure vs data; DDL changes the schema, DML changes/retrieves data; DDL is <b>auto-committed, cannot be rolled back</b>, DML <b>can be rolled back before commit</b>; DDL less frequent (DBAs), DML very frequent; DDL is independent of data, DML depends on the existing structure.`,
terms:[['CREATE','make a new object'],['ALTER','change an object\'s structure'],['DROP','delete object + data; no rollback'],['TRUNCATE','remove all rows, keep structure'],['DQL','Data Query Language: SELECT'],['CALL','run a stored subprogram'],['Auto-commit','DDL is saved immediately']],
analogy:{title:'building vs living in a hostel',
 story:`<p>The builder constructs rooms, adds a floor, renames the block or demolishes it (DDL). Students move in, swap rooms, move out and look up who lives where (DML). If the warden makes a mistake in the room list, he can cross it out before signing the register (rollback DML). But once the builder demolishes a block, it is gone (DROP cannot be rolled back). Emptying every room but keeping the building is TRUNCATE.</p>`,
 map:[['Building rooms','CREATE'],['Adding a floor','ALTER'],['Demolishing the block','DROP'],['Emptying all rooms, building stays','TRUNCATE'],['Students moving in/out','INSERT / DELETE'],['Looking up who lives where','SELECT'],['Cross out before signing','ROLLBACK of DML']],
 limit:'some databases (e.g. PostgreSQL) do allow DDL inside a transaction; the book follows the common Oracle/MySQL behaviour.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. DDL builds the table, DML fills and reads it. Watch each command act on one Employee table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'DDL builds, DML fills'},
  {id:'cmd',kind:'box',x:480,y:110,w:760,h:50,text:'CREATE TABLE Employee (Employee_ID INTEGER PRIMARY KEY, Last_Name CHAR(75) NOT NULL);',size:13,fill:'#ffffff'},
  {id:'hd',kind:'box',x:480,y:210,w:420,h:44,text:'Employee_ID | Last_Name',size:15,fill:'#e4edf6',o:0},
  {id:'r1',kind:'box',x:480,y:256,w:420,h:40,text:'1 | Sharma',size:14,fill:'#ffffff',o:0},
  {id:'r2',kind:'box',x:480,y:298,w:420,h:40,text:'2 | Khan',size:14,fill:'#ffffff',o:0},
  {id:'tg',kind:'text',x:480,y:400,size:15,text:'DDL = structure',o:0},
  {id:'nt',kind:'text',x:480,y:440,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'<b>DDL</b> creates and changes structure. <b>CREATE TABLE</b> makes an empty Employee table: column names, types and constraints.',to:{hd:{o:1,d:.5},tg:{o:1,d:.8}}},
  {cap:'<b>DML</b> works on the rows. <b>INSERT</b> adds data, <b>UPDATE</b> changes it, <b>SELECT</b> reads it.',
   to:{cmd:{text:'INSERT INTO Employee VALUES (1,\'Sharma\'), (2,\'Khan\');'},r1:{o:1,d:.4},r2:{o:1,d:.7},tg:{text:'DML = data'}}},
  {cap:'<b>TRUNCATE</b> removes every row but keeps the table. It is faster than DELETE because it does not log each row.',
   to:{cmd:{text:'TRUNCATE TABLE Employee;'},r1:{o:0,d:.2},r2:{o:0,d:.3},tg:{text:'DDL: rows gone, structure kept'}}},
  {cap:'<b>DROP</b> deletes the whole table, structure and data, and cannot be rolled back. <b>ALTER</b>, <b>RENAME</b> and <b>COMMENT</b> are the other DDL commands.',
   to:{cmd:{text:'DROP TABLE Employee;'},hd:{o:0,d:.3},tg:{text:'DDL: table gone for good'},nt:{o:1,text:'ALTER TABLE Employee RENAME TO Staff;  ·  COMMENT ON TABLE …',d:.8}}}
 ]},
tryit:{sim:'model',intro:'Remove data from Employee three different ways, then try to ROLLBACK.',
 inputs:[{id:'c',label:'Command',type:'select',options:['DELETE FROM Employee WHERE Employee_ID=102','DELETE FROM Employee','TRUNCATE TABLE Employee','DROP TABLE Employee'],value:0},{id:'rb',label:'Then run ROLLBACK',type:'toggle',value:false}],
 compute:v=>{const all=[[101,'Riya','Sharma'],[102,'Aman','Verma'],[103,'Neha','Gupta']];const C=['Employee_ID','First_Name','Last_Name'];
  const isDDL=v.c>=2;let rows,exists=true;
  if(v.rb&&!isDDL)rows=all;else if(v.c===0)rows=all.filter(r=>r[0]!==102);else if(v.c===3){exists=false;rows=[];}else rows=[];
  const html=exists?tb(C,rows.length?rows:[['(no rows)','','']]):'<p style="padding:16px;border:1px dashed #999">Table Employee does not exist.</p>';
  return{svg:html,outs:[['Type',isDDL?'DDL (auto-commit)':'DML',''],['Structure kept',exists?'yes':'no',''],['ROLLBACK brings rows back',v.rb?(isDDL?'no':'yes'):'(not tried)',''],['Rows logged one by one',isDDL?'no (fast)':'yes','']],note:isDDL?'DDL is auto-committed: ROLLBACK cannot undo TRUNCATE or DROP.':'DML can be rolled back before COMMIT.'};}},
example:{title:'Book commands, one after another (with one correction)',
 html:`<pre>CREATE TABLE Employee (
  Employee_ID INTEGER PRIMARY KEY,
  First_Name  CHAR(50) NULL,
  Last_Name   CHAR(75) NOT NULL );
INSERT INTO Employee (Employee_ID, First_Name, Last_Name) VALUES (101,'Riya','Sharma');
UPDATE Employee SET Last_Name = 'Kumar' WHERE Employee_ID = 101;
SELECT * FROM Employee;
ALTER TABLE Employee RENAME TO Staff;
COMMENT ON TABLE Staff IS 'Stores employee records of the company';</pre><p><i>Book note:</i> it shows <code>ALTER TABLE Employee ADD PRIMARY KEY (Employee_ID);</code> right after a CREATE that already declared the primary key. A table can have only one primary key, so that ALTER would give an error here; use it on a table created <b>without</b> a primary key. Also, the primary key is the constraint <i>on</i> Employee_ID, not a constraint "named Employee_ID".</p>`},
compare:{title:'DELETE vs TRUNCATE vs DROP',intro:'Three ways to remove things.',
 items:[{label:'DELETE (DML)',html:'<p>Removes <mark class="d">chosen rows</mark> (WHERE); logged; <mark class="d">can roll back</mark>.</p>',effect:'structure stays.'},
  {label:'TRUNCATE (DDL)',html:'<p>Removes <mark class="d">all rows</mark>; not logged per row; <mark class="d">no rollback</mark>.</p>',effect:'structure stays; faster.'},
  {label:'DROP (DDL)',html:'<p>Removes <mark class="d">table itself</mark>; no rollback.</p>',effect:'structure and data gone.'}],
 rule:'DELETE some, TRUNCATE all, DROP everything.'},
quiz:[{q:'Which command removes all rows but keeps the table structure?',options:['TRUNCATE','DROP','ALTER','RENAME'],answer:0,explain:'Book.',miss:{1:'Removes the table too.',2:'Changes structure.',3:'Renames.'},hint:'Empty.'},
 {q:'DDL statements are:',options:['auto-committed and cannot be rolled back','always rolled back','only SELECT','run by every end user'],answer:0,explain:'Book difference table.',miss:{1:'No.',2:'DQL.',3:'Mainly DBAs.'},hint:'Committed.'},
 {q:'SELECT is sometimes classified as:',options:['DQL','DCL','TCL','SDL'],answer:0,explain:'Data Query Language.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Query.'},
 {q:'Why is TRUNCATE faster than DELETE?',options:['it does not log individual row deletions','it uses an index','it deletes the table','it runs at night'],answer:0,explain:'Book.',miss:{1:'No.',2:'That is DROP.',3:'No.'},hint:'Logging.'},
 {q:'Which DML command runs a PL/SQL or Java subprogram?',options:['CALL','LOCK','EXPLAIN PLAN','COMMENT'],answer:0,explain:'Book.',miss:{1:'Concurrency.',2:'Shows the plan.',3:'DDL.'},hint:'Call.'}],
exam:[{q:'Q. Differentiate DDL and DML.',marks:'5 marks',a:'<table class="t"><tr><th>Aspect</th><th>DDL</th><th>DML</th></tr><tr><td>Purpose</td><td>defines/manages structure</td><td>manipulates data</td></tr><tr><td>Examples</td><td>CREATE, ALTER, DROP, TRUNCATE, RENAME</td><td>SELECT, INSERT, UPDATE, DELETE</td></tr><tr><td>Effect</td><td>changes schema</td><td>changes/retrieves data</td></tr><tr><td>Rollback</td><td>auto-committed, cannot roll back</td><td>can roll back before commit</td></tr><tr><td>Frequency</td><td>less (DBAs)</td><td>very frequent</td></tr><tr><td>Dependency</td><td>independent of data</td><td>depends on structure</td></tr></table>'},
 {q:'Q. Explain CREATE, ALTER, DROP and TRUNCATE with syntax.',marks:'5 marks',a:'<p><b>CREATE</b>: <code>CREATE TABLE name (column definitions);</code> makes a new table. <b>ALTER</b>: <code>ALTER TABLE name ADD/DROP/MODIFY ...;</code> changes structure. <b>DROP</b>: <code>DROP TABLE name;</code> permanently deletes table and data, no rollback. <b>TRUNCATE</b>: <code>TRUNCATE TABLE name;</code> removes all rows, keeps structure, faster than DELETE.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:1.3.1',source:'Introduction to DBMS, Module I, Unit 1.3 introduction + 1.3.1',
core:`<b>Unit idea:</b> <b>database users</b> are the people or programs that interact with a DBMS to store, retrieve, update or manage data; each has a role, a skill level and a way of access. DBAs and designers manage structure and security; end users and application programmers use the database for tasks.<br><b>Seven types</b>: (1) <b>Database Administrator (DBA)</b>: person or team that defines the schema and controls <b>all three levels</b>; creates accounts and privileges, security, backup/recovery/performance, repairs failures, storage and updates; holds the <b>superuser</b> account. (2) <b>Naive / parametric end users</b>: use ready-made applications for routine tasks without knowing the DBMS (railway booking clerks, bank tellers). (3) <b>System analyst</b>: studies end users' requirements and checks the design meets them; a bridge between users and developers. (4) <b>Sophisticated users</b>: engineers, scientists, analysts who write <b>SQL queries directly</b> for custom reports, without full programs. (5) <b>Database designers</b>: define the logical structure: tables, indexes, views, constraints, triggers, stored procedures; decide what to store and how it relates. (6) <b>Application programmers</b> (utility programmers): write applications in C, C++, Java, Python, Visual Basic, COBOL that use the database. (7) <b>Casual / temporary users</b>: occasional users, usually middle/senior managers running reports (monthly sales summary).`,
terms:[['DBA','controls all three levels; superuser'],['Naive / parametric user','uses fixed app screens (teller, booking clerk)'],['System analyst','checks requirements are met'],['Sophisticated user','writes SQL directly'],['Database designer','tables, views, constraints, triggers'],['Application programmer','builds apps that use the DB'],['Casual user','occasional manager running reports']],
analogy:{title:'people around the Indian Railways booking system',
 story:`<p>The clerk at the counter just presses keys on a fixed screen to book tickets (naive/parametric). The person who planned what the system must do after talking to clerks and passengers is the system analyst. The designer decided the tables for trains, seats and passengers. Programmers wrote the IRCTC app. A data scientist writes SQL to find the busiest routes (sophisticated). The zonal manager opens a monthly report now and then (casual). The DBA team holds the master keys, controls access and makes sure nothing is lost.</p>`,
 map:[['Counter clerk','naive / parametric user'],['Requirements planner','system analyst'],['Table planner','database designer'],['App developers','application programmers'],['Data scientist with SQL','sophisticated user'],['Zonal manager\'s monthly report','casual user'],['Master keys team','DBA']],
 limit:'in a small company one person may play several of these roles.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The seven kinds of people who use a database, from the DBA to the booking clerk.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Who uses a database?'},
  {id:'db',art:'db',x:480,y:250,s:1.1,label:'railway booking DB',ly:62},
  {id:'p1',art:'user',x:150,y:140,s:.7,o:0,label:'DBA',ly:58},
  {id:'p2',art:'user',x:150,y:360,s:.7,o:0,label:'booking clerk',ly:58},
  {id:'p3',art:'user',x:810,y:140,s:.7,o:0,label:'system analyst',ly:58},
  {id:'p4',art:'user',x:810,y:360,s:.7,o:0,label:'sophisticated user',ly:58},
  {id:'p5',art:'user',x:330,y:440,s:.6,o:0,label:'designer',ly:56},
  {id:'p6',art:'user',x:630,y:440,s:.6,o:0,label:'app programmer',ly:56},
  {id:'f1',kind:'flow',from:'p1',to:'db',art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'f2',kind:'flow',from:'p2',to:'db',art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'f3',kind:'flow',from:'p3',to:'db',art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'f4',kind:'flow',from:'p4',to:'db',art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'t1',kind:'text',x:150,y:225,size:13,o:0,text:'schema, accounts, backup'},
  {id:'t2',kind:'text',x:150,y:445,size:13,o:0,text:'ready-made screens'},
  {id:'t3',kind:'text',x:810,y:225,size:13,o:0,text:'checks needs are met'},
  {id:'t4',kind:'text',x:810,y:445,size:13,o:0,text:'writes own SQL'},
  {id:'t7',kind:'text',x:480,y:95,size:14,o:0,text:'7th: casual users, e.g. managers pulling a monthly sales report'}
 ],
 steps:[
  {cap:'Database users are people or programs that store, read, change or manage data. At the top is the <b>DBA</b>, who defines the schema, creates accounts and handles backup and security.',to:{p1:{o:1,d:.2},f1:{o:1,d:.5},t1:{o:1,d:.8}}},
  {cap:'<b>Naive (parametric) end users</b>, like railway booking clerks or bank tellers, use ready-made screens and never see the DBMS.',to:{p2:{o:1,d:.2},f2:{o:1,d:.5},t2:{o:1,d:.8}}},
  {cap:'A <b>system analyst</b> checks that the design meets users\' needs. <b>Sophisticated users</b>, such as engineers and analysts, write their own SQL.',
   to:{p3:{o:1,d:.2},f3:{o:1,d:.5},t3:{o:1,d:.7},p4:{o:1,d:.9},f4:{o:1,d:1.1},t4:{o:1,d:1.3}}},
  {cap:'<b>Database designers</b> define the logical structure, and <b>application programmers</b> write the programs that end users run. The seventh type, <b>casual users</b>, are managers who run an occasional report.',to:{p5:{o:1,d:.2},p6:{o:1,d:.5},t7:{o:1,d:1}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each person into the type of database user.',prompt:'Which user type?',
 buckets:['DBA','Naive / parametric','System analyst','Sophisticated','Designer','App programmer','Casual'],
 items:[{text:'Railway ticket booking clerk',bucket:1,why:'Uses a fixed application.'},
  {text:'Creates user accounts and restores data after a disk crash',bucket:0,why:'DBA functions.'},
  {text:'Talks to staff to check the new system meets their needs',bucket:2,why:'Requirements bridge.'},
  {text:'Researcher writing complex SQL for analysis',bucket:3,why:'Direct queries, no full program.'},
  {text:'Decides tables, constraints and triggers for a hospital DB',bucket:4,why:'Logical structure.'},
  {text:'Writes the Python backend of the college portal',bucket:5,why:'Builds applications.'},
  {text:'Senior manager running a monthly sales summary',bucket:6,why:'Occasional, reports.'}]},
example:{title:'One college database, seven users',
 html:`${tb(['User','What they do in the college DB'],[['DBA','creates logins for staff, sets that only exam cell can update marks, nightly backup'],['Designer','tables Student, Course, Marks; constraint Marks 0-100'],['System analyst','meets exam cell to list what the result system must do'],['App programmer','builds the student portal in Java'],['Naive user','office clerk entering fee receipts on a fixed form'],['Sophisticated user','statistics teacher writing SQL to compare batches'],['Casual user','principal opening the semester result summary']])}`},
compare:{title:'Naive user vs sophisticated user',intro:'Both use data; the method differs.',
 items:[{label:'Naive / parametric',html:'<p>Uses <mark class="d">pre-designed screens</mark>; unaware of DBMS.</p>',effect:'routine tasks: tellers, clerks.'},
  {label:'Sophisticated',html:'<p>Writes <mark class="d">SQL directly</mark>; knows the DBMS.</p>',effect:'custom analysis: analysts, scientists.'}],
 rule:'Naive presses buttons; sophisticated writes queries.'},
quiz:[{q:'Who controls all three levels of the architecture?',options:['DBA','Casual user','Naive user','System analyst'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Superuser.'},
 {q:'A bank teller is a:',options:['naive / parametric user','sophisticated user','designer','DBA'],answer:0,explain:'Uses fixed application.',miss:{1:'Writes SQL.',2:'No.',3:'No.'},hint:'Routine.'},
 {q:'Who creates tables, indexes, views, constraints, triggers and stored procedures?',options:['Database designers','Casual users','System analysts','Naive users'],answer:0,explain:'Book.',miss:{1:'No.',2:'Requirements.',3:'No.'},hint:'Structure.'},
 {q:'A manager who runs a monthly report occasionally is a:',options:['casual user','DBA','programmer','naive user'],answer:0,explain:'Infrequent.',miss:{1:'No.',2:'No.',3:'Routine daily tasks.'},hint:'Occasional.'}],
exam:[{q:'Q. Explain the types of database users.',marks:'5 marks',a:'<p><b>1. DBA:</b> defines schema, controls all three levels, accounts, privileges, security, backup, recovery, performance; superuser. <b>2. Naive/parametric users:</b> use pre-designed applications for routine work (booking clerks, tellers). <b>3. System analyst:</b> analyses user requirements and checks the design meets them. <b>4. Sophisticated users:</b> engineers, scientists, analysts who write SQL directly. <b>5. Database designers:</b> define tables, indexes, views, constraints, triggers, procedures. <b>6. Application programmers:</b> write applications in C, Java, Python etc. <b>7. Casual users:</b> occasional managers running reports.</p>'}]});

L({id:'dbms:1.3.2',source:'Introduction to DBMS, Module I, 1.3.2',
core:`The <b>DBA</b> ensures the database is <b>available</b> when needed, <b>protected</b> from loss, corruption and unauthorised access, and <b>efficiently maintained</b> for performance and reliability, on-premises or in private/public clouds (Oracle Cloud, Azure). <b>Ten responsibilities</b> forming a continuous cycle: (1) <b>software installation and maintenance</b>: install/upgrade Oracle, SQL Server, MySQL; work with system admins on hardware and OS; patches; data migration to new platforms. (2) <b>ETL</b> (Extraction, Transformation, Loading): bring data from many sources into a data warehouse; clean and format it. (3) <b>specialised data management</b>: <b>VLDBs</b> (very large databases), images, videos, documents; tuning for unstructured data. (4) <b>backup and recovery</b>: strategies, regular secure backups (often cloud), restore after failure, <b>test recovery</b> periodically. (5) <b>security</b>: policies, <b>audit logs</b>, compliance (<b>GDPR, HIPAA</b>). (6) <b>authentication and access control</b>: accounts, roles (read-only, editor, admin), least access needed. (7) <b>capacity planning</b>: watch size and growth, plan upgrades, server and backup space. (8) <b>performance monitoring</b>: CPU, memory, query response times; find bottlenecks. (9) <b>database tuning</b>: optimise queries and indexes, adjust storage and schema. (10) <b>troubleshooting</b>: quick fixes for errors, corruption, failures with minimal downtime. Flow: <b>Installation → ETL & data management → Backup & recovery → Security & access → Capacity planning → Monitoring → Tuning → Troubleshooting</b>, then the loop repeats.`,
terms:[['ETL','Extract, Transform, Load into a warehouse'],['VLDB','very large database'],['Audit log','record of user activity'],['GDPR / HIPAA','data protection regulations'],['Capacity planning','predicting future storage/performance needs'],['Tuning','optimising queries, indexes, storage']],
analogy:{title:'the warden of a big hostel',
 story:`<p>The warden sets up the hostel and repairs fittings (installation, patches), moves in students from other hostels after checking their papers (ETL), takes copies of every important register and keeps them safe (backup), checks the visitor log for strangers (audit/security), gives each person only the keys they need (access control), plans new rooms before admissions grow (capacity), watches water and electricity use (monitoring), rearranges rooms so the mess runs faster (tuning) and fixes leaks quickly (troubleshooting). Then the year starts again.</p>`,
 map:[['Setting up, repairing','installation and maintenance'],['Moving in students after checking papers','ETL'],['Copies of registers','backup and recovery'],['Visitor log','audit logs / security'],['Only needed keys','access control by role'],['Planning new rooms','capacity planning'],['Watching utilities','performance monitoring'],['Rearranging for speed','tuning'],['Fixing leaks','troubleshooting']],
 limit:'a DBA must also follow legal rules like GDPR, which a warden\'s analogy does not cover.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The ten jobs of a database administrator, which go round as a cycle.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'The DBA\'s cycle of work'},
  {id:'dba',art:'user',x:480,y:270,s:1,label:'DBA',ly:62},
  {id:'j1',kind:'box',x:480,y:100,w:230,h:44,text:'1 install + patch',size:14,fill:'#e4edf6',o:0},
  {id:'j2',kind:'box',x:720,y:140,w:230,h:44,text:'2 ETL into warehouse',size:14,fill:'#e4edf6',o:0},
  {id:'j3',kind:'box',x:810,y:230,w:230,h:44,text:'3 large / special data',size:14,fill:'#e4edf6',o:0},
  {id:'j4',kind:'box',x:810,y:320,w:230,h:44,text:'4 backup + recovery',size:14,fill:'#fdf3d8',o:0},
  {id:'j5',kind:'box',x:720,y:410,w:230,h:44,text:'5 security + audit',size:14,fill:'#fdf3d8',o:0},
  {id:'j6',kind:'box',x:480,y:450,w:230,h:44,text:'6 accounts + roles',size:14,fill:'#fdf3d8',o:0},
  {id:'j7',kind:'box',x:240,y:410,w:230,h:44,text:'7 capacity planning',size:14,fill:'#eaf2e6',o:0},
  {id:'j8',kind:'box',x:150,y:320,w:230,h:44,text:'8 performance monitoring',size:14,fill:'#eaf2e6',o:0},
  {id:'j9',kind:'box',x:150,y:230,w:230,h:44,text:'9 database tuning',size:14,fill:'#eaf2e6',o:0},
  {id:'j10',kind:'box',x:240,y:140,w:230,h:44,text:'10 troubleshooting',size:14,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'The <b>DBA</b> keeps the database available, protected from loss and misuse, and fast, whether it runs on-premises or in the cloud.',to:{}},
  {cap:'First: <b>install and patch</b> the DBMS, bring data in through <b>ETL</b> (extract, transform, load) and look after <b>very large or unusual data</b> such as images and video.',to:{j1:{o:1,d:.2},j2:{o:1,d:.5},j3:{o:1,d:.8}}},
  {cap:'Then protect it: <b>backup and recovery</b>, <b>security and audit logs</b>, and <b>accounts and roles</b> that give each person only the access they need.',to:{j4:{o:1,d:.2},j5:{o:1,d:.5},j6:{o:1,d:.8}}},
  {cap:'Then keep it running well: plan <b>capacity</b>, <b>monitor performance</b>, <b>tune</b> queries and indexes, and <b>troubleshoot</b> failures. Then the cycle starts again.',to:{j7:{o:1,d:.2},j8:{o:1,d:.5},j9:{o:1,d:.8},j10:{o:1,d:1.1}}}
 ]},
tryit:{sim:'model',intro:'You are the DBA. Choose the database size, growth and backup habits; see the risks you must handle.',
 inputs:[{id:'size',label:'Current size (GB)',type:'slider',min:50,max:2000,step:50,value:400},{id:'g',label:'Growth per month (%)',type:'slider',min:0,max:15,step:1,value:5},{id:'disk',label:'Disk capacity (GB)',type:'select',options:['1000','2000','4000'],value:0},{id:'bk',label:'Backup frequency',type:'select',options:['Never','Weekly','Daily'],value:1},{id:'test',label:'Recovery tested',type:'toggle',value:false}],
 compute:v=>{const cap=[1000,2000,4000][v.disk];let s=v.size,m=0;while(s<cap&&m<120){s*=1+v.g/100;m++;}const full=v.g===0?'never at this growth':(m>=120?'over 10 years':m+' months');
  const loss=['everything since the start','up to 7 days of data','up to 1 day of data'][v.bk];
  const risk=v.bk===0?'High':(!v.test?'Medium (backups may not restore)':'Low');
  let bar='<svg viewBox="0 0 760 80"><rect x="40" y="25" width="680" height="30" fill="#fff" stroke="#333"/><rect x="40" y="25" width="'+Math.min(680,680*v.size/cap)+'" height="30" fill="'+(v.size/cap>0.8?'#f4c7c3':'#cfe0ea')+'"/><text x="380" y="45" text-anchor="middle" font-size="12">'+v.size+' of '+cap+' GB used now</text></svg>';
  return{svg:bar,outs:[['Disk full in (capacity planning)',full,''],['Worst-case data loss (backup)',loss,''],['Recovery risk',risk,'']],note:'Capacity planning, backup and testing recovery are three of the DBA\'s ten responsibilities.'};}},
example:{title:'A week in a bank DBA\'s life',
 html:`${tb(['Day','Task','Responsibility'],[['Mon','Apply security patch to Oracle','1 Installation & maintenance'],['Tue','Load branch data into the warehouse after cleaning dates','2 ETL'],['Wed','Test restoring Sunday\'s backup on a spare server','4 Backup & recovery'],['Thu','Review audit log: 40 failed logins from one IP','5 Security'],['Thu','New intern gets read-only role','6 Access control'],['Fri','Data grows 6%/month: order more storage','7 Capacity planning'],['Fri','Add index to slow loan-search query','9 Tuning']])}`},
compare:{title:'Monitoring vs tuning',intro:'Two neighbouring steps in the cycle.',
 items:[{label:'Performance monitoring',html:'<p><mark class="d">Watch and measure</mark>: CPU, memory, query times.</p>',effect:'finds bottlenecks.'},
  {label:'Database tuning',html:'<p><mark class="d">Change and improve</mark>: queries, indexes, storage, schema.</p>',effect:'removes bottlenecks.'}],
 rule:'Monitoring finds the problem; tuning fixes it.'},
quiz:[{q:'ETL stands for:',options:['Extraction, Transformation, Loading','Entry, Test, Log','Encrypt, Transfer, Lock','Edit, Truncate, Load'],answer:0,explain:'Bringing data into a warehouse.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Warehouse.'},
 {q:'Predicting future storage needs from growth is:',options:['capacity planning','tuning','troubleshooting','ETL'],answer:0,explain:'Book.',miss:{1:'Improves speed.',2:'Fixes errors.',3:'Loads data.'},hint:'Future.'},
 {q:'GDPR and HIPAA relate to which DBA responsibility?',options:['Database security / compliance','Tuning','ETL','Installation'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Regulations.'},
 {q:'Why should a DBA test recovery procedures?',options:['to be sure backups actually restore','to make queries faster','to add users','to delete old data'],answer:0,explain:'A backup is useless if it cannot be restored.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Reliability.'}],
exam:[{q:'Q. Explain the responsibilities of a DBA.',marks:'10 marks',a:'<p>The DBA keeps the database available, protected and efficient.</p><ol><li><b>Installation and maintenance:</b> install/upgrade DBMS, patches, migration.</li><li><b>ETL:</b> extract, clean/transform and load data into a warehouse.</li><li><b>Specialised data management:</b> VLDBs, images, video, documents.</li><li><b>Backup and recovery:</b> strategies, regular secure backups, restore, test recovery.</li><li><b>Security:</b> policies, audit logs, GDPR/HIPAA compliance.</li><li><b>Authentication and access control:</b> accounts and roles.</li><li><b>Capacity planning:</b> predict growth, plan upgrades and storage.</li><li><b>Performance monitoring:</b> CPU, memory, response times.</li><li><b>Tuning:</b> optimise queries, indexes, storage.</li><li><b>Troubleshooting:</b> fix errors and failures with minimal downtime.</li></ol><p>These form a continuous cycle: installation → ETL → backup → security → capacity → monitoring → tuning → troubleshooting.</p>'}]});
})();
(function(){
const tb=window.dTb;
const ST=[[1,'R','Delhi','9455123451',18],[2,'Resh','Gurgaon','9652431543',18],[3,'Sujit','Rohtak','9156253131',20],[4,'Suresh','Delhi','NULL',18]];
const SC=['Roll_No','Name','Address','Phone','Age'];
L({id:'dbms:2.1.1',source:'Introduction to DBMS, Module II introduction, Unit 2.1 introduction + 2.1.1',
core:`<b>Module idea:</b> a <b>relational database</b> organises data into <b>tables (relations)</b> of <b>rows (tuples)</b> and <b>columns (attributes)</b>; each table holds one entity and tables are linked by <b>primary and foreign keys</b>. Developed by <b>E. F. Codd</b> (1970), it uses <b>SQL</b> and gives integrity, consistency and flexibility. The <b>ER model</b> draws <b>entities</b>, <b>attributes</b> and <b>relationships</b> before building the database; ER + relational together are the foundation of data organisation.<br><b>2.1:</b> every table has a <b>primary key</b> and links to others by <b>foreign keys</b>; the model stresses data independence, integrity and consistency; its simplicity, flexibility and <b>mathematical foundation</b> made it the standard (Oracle, MySQL, SQL Server, PostgreSQL).<br><b>2.1.1:</b> a relational database stores data points that are related to each other; each row is uniquely identified by a key. Example relation <b>STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)</b>. <b>RDBMS</b> = Relational DBMS: tables, fields, records, connected by common fields (keys), relational operators, SQL (MySQL, Oracle, MS SQL Server, IBM DB2). Codd's aims: <b>reduce redundancy, improve integrity, give a mathematical framework</b>. <b>DBMS vs RDBMS</b>: structure files/collections vs tables; relationships not supported vs enforced by foreign keys; integrity left to the programmer vs constraints (PK, FK); limited security vs strong security and <b>ACID</b>; examples XML file system, IMS vs Oracle, MySQL, PostgreSQL, SQL Server.`,
terms:[['Relation','a table'],['Tuple','a row / record'],['Attribute','a column / field'],['RDBMS','DBMS that stores related tables linked by keys'],['Primary key','uniquely identifies each row'],['Foreign key','links to another table\'s key']],
analogy:{title:'class registers linked by roll numbers',
 story:`<p>The college keeps separate registers: Students, Branches, Fees. Each page row is one student (tuple), each printed column is a field (attribute). The Students register has a "Branch code" column that matches a row in the Branches register, so you can join them any time. A plain DBMS is like a pile of notebooks where nobody guarantees the codes match; an RDBMS checks that every branch code really exists.</p>`,
 map:[['Each register','relation (table)'],['A row in the register','tuple'],['Printed column','attribute'],['Roll number','primary key'],['Branch code column','foreign key'],['Clerk who checks codes match','RDBMS enforcing integrity']],
 limit:'a real relation has no fixed order of rows; a paper register does.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Tables, rows, columns and keys: how a relational database links data, and how an RDBMS differs from a plain DBMS.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'A relation is a table'},
  {id:'h',kind:'box',x:300,y:130,w:500,h:44,text:'ROLL_NO | NAME | ADDRESS | PHONE | AGE',size:14,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:300,y:176,w:500,h:40,text:'1 | Asha | Delhi | 98… | 19',size:14,fill:'#ffffff',o:0},
  {id:'r2',kind:'box',x:300,y:218,w:500,h:40,text:'2 | Ravi | Noida | 97… | 20',size:14,fill:'#ffffff',o:0},
  {id:'r3',kind:'box',x:300,y:260,w:500,h:40,text:'3 | Meena | Agra | 99… | 19',size:14,fill:'#ffffff',o:0},
  {id:'tl',kind:'text',x:690,y:218,size:15,o:0,text:'← each row = tuple'},
  {id:'cl',kind:'text',x:300,y:95,size:15,o:0,text:'each column = attribute'},
  {id:'pk',kind:'text',x:300,y:320,size:15,o:0,text:'ROLL_NO is the key: no two rows share it'},
  {id:'fe',kind:'box',x:780,y:150,w:240,h:44,text:'FEES(ROLL_NO, AMOUNT)',size:14,fill:'#fdf3d8',o:0},
  {id:'fk',kind:'flow',x0:560,y0:200,x1:660,y1:160,art:'dot',n:2,period:1.2,arc:-.2,o:0},
  {id:'fkt',kind:'text',x:780,y:200,size:13,o:0,text:'foreign key links the tables'},
  {id:'cA',kind:'box',x:250,y:400,w:400,h:90,text:'DBMS',sub:'files · no enforced links · integrity left to programmer',size:16,fill:'#f3eadb',o:0},
  {id:'cB',kind:'box',x:710,y:400,w:400,h:90,text:'RDBMS',sub:'tables · foreign keys enforced · constraints + ACID',size:16,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'A <b>relational database</b> keeps data in <b>tables</b>, called relations. Each column is an <b>attribute</b> and each row is a <b>tuple</b>, one student.',
   to:{cl:{o:1,d:.1},r1:{o:1,d:.3},r2:{o:1,d:.5},r3:{o:1,d:.7},tl:{o:1,d:1}}},
  {cap:'Each row is uniquely identified by a <b>key</b>, here ROLL_NO. Other tables point to it with a <b>foreign key</b>, so related data stays linked.',
   to:{tl:{o:0},pk:{o:1,d:.2},r1:{fill:'#eaf2e6',d:.3},fe:{o:1,d:.6},fk:{o:1,d:.9},fkt:{o:1,d:1.1}}},
  {cap:'E. F. Codd (1970) aimed to reduce redundancy, improve integrity and give a mathematical base. An <b>RDBMS</b> enforces relationships and constraints that a plain DBMS leaves to the programmer.',
   to:{cA:{o:1,d:.2},cB:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Look at the STUDENT relation and pick what to examine.',
 inputs:[{id:'q',label:'Highlight',type:'select',options:['One tuple (Roll 2)','One attribute (Address)','The key (Roll_No)','Missing value (NULL)'],value:0}],
 compute:v=>{const hl=[(ri)=>ri===1?'#cfe0ea':null,(ri,ci)=>ci===2?'#e9d6b0':null,(ri,ci)=>ci===0?'#cfe3c8':null,(ri,ci,c)=>c==='NULL'?'#f4c7c3':null][v.q];
  const txt=[['Tuple','a whole row: 2, Resh, Gurgaon, 9652431543, 18'],['Attribute','a whole column: Delhi, Gurgaon, Rohtak, Delhi (values may repeat)'],['Key','1, 2, 3, 4 all different: identifies each tuple'],['NULL','phone of Roll 4 unknown/missing']][v.q];
  return{svg:tb(SC,ST,hl),outs:[[txt[0],txt[1],''],['Degree (columns)',5,''],['Cardinality (rows)',4,'']],note:'Rows = tuples, columns = attributes, table = relation.'};}},
example:{title:'DBMS vs RDBMS: the book\'s table',
 html:`${tb(['Aspect','DBMS','RDBMS'],[['Structure','files or collections','tables (rows, columns)'],['Relationships','not supported','enforced with foreign keys'],['Data integrity','left to user/programmer','constraints: PK, FK'],['Security','limited','strong, ACID'],['Examples','XML file system, IMS','Oracle, MySQL, PostgreSQL, SQL Server']])}`},
compare:{title:'DBMS vs RDBMS',intro:'An RDBMS is a DBMS that follows the relational model.',
 items:[{label:'DBMS',html:'<p>Data as <mark class="d">files/collections</mark>; integrity is the programmer\'s job.</p>',effect:'no enforced relationships.'},
  {label:'RDBMS',html:'<p>Data in <mark class="d">related tables</mark>; keys and constraints enforced.</p>',effect:'integrity, ACID, SQL.'}],
 rule:'Relationships enforced = RDBMS.'},
quiz:[{q:'In the relational model a row is called a:',options:['tuple','attribute','domain','schema'],answer:0,explain:'Book.',miss:{1:'Column.',2:'Set of values.',3:'Structure.'},hint:'Record.'},
 {q:'Who introduced the relational model?',options:['E. F. Codd','Peter Chen','Tim Berners-Lee','Charles Babbage'],answer:0,explain:'1970.',miss:{1:'ER model.',2:'Web.',3:'No.'},hint:'Codd.'},
 {q:'Which is true of an RDBMS but not a plain DBMS?',options:['relationships enforced with foreign keys','stores data','used by programs','can be on a disk'],answer:0,explain:'Book table.',miss:{1:'Both.',2:'Both.',3:'Both.'},hint:'Keys.'},
 {q:'IMS is given as an example of a:',options:['DBMS (non-relational)','RDBMS','NoSQL graph DB','spreadsheet'],answer:0,explain:'Book table.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Hierarchical IBM system.'}],
exam:[{q:'Q. What is a relational database? Differentiate DBMS and RDBMS.',marks:'5 marks',a:'<p>A <b>relational database</b> stores related data in tables (relations) of rows (tuples) and columns (attributes); each row is identified by a key and tables are linked by foreign keys. Introduced by E. F. Codd in 1970 to reduce redundancy, improve integrity and give a mathematical framework. An <b>RDBMS</b> manages such databases using SQL (MySQL, Oracle, SQL Server, DB2).</p><table class="t"><tr><th>DBMS</th><th>RDBMS</th></tr><tr><td>files/collections</td><td>tables</td></tr><tr><td>no relationships</td><td>foreign keys</td></tr><tr><td>integrity by programmer</td><td>constraints</td></tr><tr><td>limited security</td><td>strong, ACID</td></tr><tr><td>XML, IMS</td><td>Oracle, MySQL</td></tr></table>'}]});

L({id:'dbms:2.1.2',source:'Introduction to DBMS, Module II, 2.1.2',
core:`The <b>relational system concept</b> gives the terms and rules for storing and relating data. <b>Terms</b>: <b>attribute</b> (a column/property: ROLL_NO, NAME...); <b>relation schema</b> (name + attribute list: STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)); all schemas together = <b>relational schema</b>; <b>tuple</b> (one row); <b>relation instance</b> (the set of tuples at a moment); <b>degree</b> = number of attributes (STUDENT: 5); <b>cardinality</b> = number of tuples (4); <b>column</b> = all values of one attribute; <b>NULL</b> = missing, unknown or unavailable (phone of roll 4). <b>Constraints</b> are checked before every insert, update or delete; a violation makes the operation fail. <b>Domain constraint</b>: values in a valid range/type (AGE > 0 rejects negative ages). <b>Key integrity</b>: every tuple uniquely identifiable; a key is <b>unique</b> and <b>not NULL</b> (ROLL_NO). <b>Referential integrity</b>: a <b>foreign key</b> value must match an existing primary key in the other table: STUDENT.B_CODE must exist in BRANCH (CS, IT, ECE). STUDENT is the <b>referencing relation</b>, BRANCH the <b>referenced relation</b>.`,
terms:[['Relation schema','name + list of attributes'],['Relation instance','tuples at one moment'],['Degree','number of attributes'],['Cardinality','number of tuples'],['NULL','missing / unknown value'],['Domain constraint','allowed range/type of values'],['Referential integrity','FK must match an existing PK'],['Referencing / referenced','table with FK / table it points to']],
analogy:{title:'admission forms and the branch list',
 story:`<p>The admission form has fixed boxes (schema). Each filled form is a tuple; the pile today is the instance. The form says "Age must be a positive number" (domain constraint), "Roll number must be unique and filled" (key integrity), and "Branch code must be one of those on the official branch list" (referential integrity). The clerk refuses any form that breaks a rule.</p>`,
 map:[['Blank form boxes','relation schema'],['One filled form','tuple'],['Today\'s pile','relation instance'],['Number of boxes','degree'],['Number of forms','cardinality'],['Official branch list','referenced relation (BRANCH)'],['Clerk refusing a form','constraint check fails the operation']],
 limit:'a clerk might miss an error; a DBMS checks every operation automatically.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Degree, cardinality and NULL, then three constraints that block bad data.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Reading a relation'},
  {id:'sc',kind:'text',x:480,y:92,size:15,text:'STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)'},
  {id:'h',kind:'box',x:480,y:140,w:600,h:40,text:'ROLL_NO | NAME | ADDRESS | PHONE | AGE',size:14,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:182,w:600,h:38,text:'1 | Ram | Delhi | 9455… | 18',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:222,w:600,h:38,text:'2 | Ramesh | Gurgaon | 9652… | 18',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:262,w:600,h:38,text:'3 | Sujit | Rohtak | 9156… | 20',size:14,fill:'#ffffff'},
  {id:'r4',kind:'box',x:480,y:302,w:600,h:38,text:'4 | Suresh | Delhi | NULL | 18',size:14,fill:'#ffffff'},
  {id:'dg',kind:'text',x:480,y:360,size:16,o:0,text:'degree = 5 columns · cardinality = 4 rows'},
  {id:'nl',kind:'text',x:480,y:390,size:14,o:0,text:'NULL = missing or unknown value'},
  {id:'in',kind:'box',x:480,y:450,w:600,h:44,text:'INSERT age = −5',size:15,fill:'#ffffff',o:0},
  {id:'x',art:'cross',x:820,y:450,s:.6,o:0},
  {id:'ru',kind:'text',x:480,y:500,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'A <b>relation schema</b> is the table name with its attribute list. Each row is a tuple, and all rows at a moment make the <b>relation instance</b>.',to:{}},
  {cap:'<b>Degree</b> is the number of attributes (5). <b>Cardinality</b> is the number of tuples (4). A missing phone number is stored as <b>NULL</b>.',
   to:{dg:{o:1,d:.2},r4:{fill:'#fdf3d8',d:.5},nl:{o:1,d:.7}}},
  {cap:'Every insert, update or delete is checked first. <b>Domain constraint</b>: age must be a valid value, so −5 is rejected.',
   to:{in:{o:1,d:.2},x:{o:1,d:.6},ru:{o:1,text:'domain: value outside the allowed range',d:.8}}},
  {cap:'<b>Key integrity</b>: the key must be unique and not NULL. <b>Referential integrity</b>: a foreign key must match an existing row in the other table.',
   to:{in:{text:'INSERT ROLL_NO = 2 again'},ru:{text:'key: duplicate or NULL key rejected · referential: FK must exist'}}}
 ]},
tryit:{sim:'model',intro:'Try to insert a new student. Change the values and see which constraint stops it.',
 inputs:[{id:'roll',label:'Roll_No',type:'select',options:['5','2 (already used)','NULL'],value:0},{id:'age',label:'Age',type:'select',options:['19','-3','0'],value:0},{id:'b',label:'B_Code',type:'select',options:['CS','IT','ME (not in BRANCH)'],value:1}],
 compute:v=>{const errs=[];if(v.roll===1)errs.push('Key integrity: Roll_No 2 already exists');if(v.roll===2)errs.push('Key integrity: key cannot be NULL');if(v.age!==0)errs.push('Domain: AGE must be > 0');if(v.b===2)errs.push('Referential integrity: ME not in BRANCH');
  const rows=[[1,'R',18,'CS'],[2,'Resh',18,'CS']];const nr=[['5','2','NULL'][v.roll],'Neha',['19','-3','0'][v.age],['CS','IT','ME'][v.b]];
  const html=tb(['Roll_No','Name','Age','B_Code'],errs.length?rows:rows.concat([nr]),(ri)=>ri===2?'#cfe3c8':null)+tb(['B_Code (PK)','B_Name'],[['CS','Computer Science'],['IT','Information Technology'],['ECE','Electronics and Communication Engg.']]);
  return{svg:html,outs:[['Result',errs.length?'INSERT rejected':'INSERT accepted',''],['Violations',errs.length?errs.join('; '):'none',''],['Cardinality of STUDENT',errs.length?2:3,'']],note:'STUDENT is the referencing relation, BRANCH the referenced relation.'};}},
example:{title:'Degree, cardinality and schema of STUDENT',
 html:`${tb(SC,ST)}<p><b>Relation schema:</b> STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE). <b>Degree</b> = 5 attributes. <b>Cardinality</b> = 4 tuples. <b>Column</b> Address = {Delhi, Gurgaon, Rohtak, Delhi}. <b>NULL</b>: phone of Roll 4. If we add BRANCH(B_CODE, B_NAME), the two schemas together are the <b>relational schema</b> of the database.</p>`},
compare:{title:'Degree vs cardinality',intro:'Students often swap these.',
 items:[{label:'Degree',html:'<p>Number of <mark class="d">attributes (columns)</mark>.</p>',effect:'STUDENT: 5; changes only if the schema changes.'},
  {label:'Cardinality',html:'<p>Number of <mark class="d">tuples (rows)</mark>.</p>',effect:'STUDENT: 4; changes with every insert/delete.'}],
 rule:'Degree goes across, cardinality goes down.'},
quiz:[{q:'The number of attributes in a relation is its:',options:['degree','cardinality','domain','arity of rows'],answer:0,explain:'Columns.',miss:{1:'Rows.',2:'Allowed values.',3:'No.'},hint:'Across.'},
 {q:'A foreign key value must match an existing primary key. This is:',options:['referential integrity','domain constraint','key integrity','NULL rule'],answer:0,explain:'Book.',miss:{1:'Range of values.',2:'Uniqueness.',3:'No.'},hint:'Reference.'},
 {q:'Inserting AGE = -3 when AGE > 0 is required breaks the:',options:['domain constraint','referential integrity','key integrity','cardinality'],answer:0,explain:'Value outside its domain.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Range.'},
 {q:'In STUDENT(B_Code) → BRANCH(B_Code), the referenced relation is:',options:['BRANCH','STUDENT','both','neither'],answer:0,explain:'It is being referred to.',miss:{1:'Referencing.',2:'No.',3:'No.'},hint:'Pointed at.'},
 {q:'A key must be:',options:['unique and not NULL','NULL allowed','repeated','a text column'],answer:0,explain:'Key properties.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Identify.'}],
exam:[{q:'Q. Explain important terms of the relational model.',marks:'5 marks',a:'<p><b>Attribute:</b> a column (ROLL_NO). <b>Relation schema:</b> table name + attributes, STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE). <b>Tuple:</b> a row. <b>Relation instance:</b> set of tuples at a time. <b>Degree:</b> number of attributes (5). <b>Cardinality:</b> number of tuples (4). <b>Column:</b> all values of one attribute. <b>NULL:</b> missing/unknown value.</p>'},
 {q:'Q. Explain constraints in the relational model.',marks:'5 marks',a:'<p>Constraints are rules checked before insert, update and delete; violation makes the operation fail.</p><p><b>Domain constraint:</b> values must be within a valid range/type (AGE > 0). <b>Key integrity:</b> each tuple uniquely identified; key unique and not NULL (ROLL_NO). <b>Referential integrity:</b> foreign key value must exist as a primary key in the referenced table (STUDENT.B_CODE must be in BRANCH). STUDENT = referencing, BRANCH = referenced relation.</p>'}]});

L({id:'dbms:2.1.3',source:'Introduction to DBMS, Module II, 2.1.3',
core:`RDBMSs store financial, personnel and inventory data; they are easy to understand, organised and consistent, more efficient and user-friendly than hierarchical or network databases, and replace many legacy systems. <b>Properties of a relation</b>: (1) <b>values are atomic</b>: one indivisible value per cell (no two phone numbers in one cell); (2) <b>uniform data type in a column</b> (Age only numbers); (3) <b>each row is unique</b> (no identical tuples, usually guaranteed by a primary key); (4) <b>order of columns is irrelevant</b>; (5) <b>order of rows is irrelevant</b>; (6) <b>each column has a unique name</b>; (7) <b>integrity constraints ensure consistency</b>: primary key (uniqueness), foreign key (relationships), domain (valid range/format).`,
terms:[['Atomic value','single, indivisible value in a cell'],['Uniform type','all values in a column share one data type'],['Unique rows','no two tuples identical'],['Order irrelevant','row/column order carries no meaning'],['Integrity constraints','PK, FK, domain rules']],
analogy:{title:'a well-kept attendance sheet',
 story:`<p>Every box holds one tick or one name, never two (atomic). The "Age" column has only numbers (uniform type). No student is listed twice (unique rows). Whether the teacher sorts by name or by roll number, the sheet means the same thing (row order irrelevant), and swapping the Name and Roll columns changes nothing (column order irrelevant). Two columns are never both called "Date" (unique names).</p>`,
 map:[['One item per box','atomic values'],['Only numbers under Age','uniform data type'],['No student twice','unique rows'],['Sorting does not change meaning','row order irrelevant'],['Swapping columns','column order irrelevant'],['No two columns called Date','unique column names']],
 limit:'a printed sheet always has some order; a relation is a set, so it truly has none.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The seven properties every relation (table) must have.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Properties of a relation'},
  {id:'h',kind:'box',x:300,y:130,w:420,h:40,text:'Roll | Name | Phone | Age',size:14,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:300,y:172,w:420,h:38,text:'1 | Asha | 98…, 97… | 19',size:14,fill:'#f8e3dc'},
  {id:'r2',kind:'box',x:300,y:212,w:420,h:38,text:'2 | Ravi | 99… | twenty',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:300,y:252,w:420,h:38,text:'2 | Ravi | 99… | twenty',size:14,fill:'#ffffff',o:0},
  {id:'p1',kind:'text',x:740,y:172,size:14,o:0,text:'1 one atomic value per cell'},
  {id:'p2',kind:'text',x:740,y:212,size:14,o:0,text:'2 one data type per column'},
  {id:'p3',kind:'text',x:740,y:252,size:14,o:0,text:'3 every row unique'},
  {id:'p4',kind:'text',x:480,y:330,size:15,o:0,text:'4 column order does not matter · 5 row order does not matter'},
  {id:'p6',kind:'text',x:480,y:365,size:15,o:0,text:'6 every column has a unique name'},
  {id:'p7',kind:'text',x:480,y:400,size:15,o:0,text:'7 integrity constraints: primary key, foreign key, domain'}
 ],
 steps:[
  {cap:'<b>Atomic values</b>: one indivisible value per cell. Two phone numbers in one cell break this rule.',to:{p1:{o:1,d:.2}}},
  {cap:'<b>Uniform type</b>: Age holds only numbers, so "twenty" is not allowed.',to:{r1:{fill:'#ffffff',text:'1 | Asha | 98… | 19'},r2:{fill:'#f8e3dc',d:.2},p2:{o:1,d:.4}}},
  {cap:'<b>Unique rows</b>: two identical tuples are not allowed. A primary key usually guarantees this.',to:{r2:{fill:'#ffffff',text:'2 | Ravi | 99… | 20'},r3:{o:1,fill:'#f8e3dc',text:'2 | Ravi | 99… | 20',d:.2},p3:{o:1,d:.5}}},
  {cap:'The order of columns and rows does not matter, every column has a unique name, and constraints keep the data consistent.',
   to:{r3:{o:0},p4:{o:1,d:.2},p6:{o:1,d:.5},p7:{o:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'Turn on problems in this table and see which property of a relation is broken.',
 inputs:[{id:'a',label:'Two phones in one cell',type:'toggle',value:false},{id:'t',label:'Text "eighteen" in Age',type:'toggle',value:false},{id:'d',label:'Duplicate row',type:'toggle',value:false},{id:'n',label:'Two columns both named "Name"',type:'toggle',value:false},{id:'s',label:'Sort rows by Name (Z to A)',type:'toggle',value:false}],
 compute:v=>{let cols=['Roll','Name','Phone','Age'];if(v.n)cols=['Roll','Name','Phone','Name'];let rows=[[1,'Asha','9811111111',18],[2,'Bilal','9822222222',19],[3,'Chitra','9833333333',18]];
  if(v.a)rows[0][2]='9811111111, 9700000000';if(v.t)rows[1][3]='eighteen';if(v.d)rows.push([3,'Chitra','9833333333',18]);if(v.s)rows=rows.slice().sort((x,y)=>y[1].localeCompare(x[1]));
  const br=[];if(v.a)br.push('values are atomic');if(v.t)br.push('uniform data type in a column');if(v.d)br.push('each row is unique');if(v.n)br.push('each column has a unique name');
  return{svg:tb(cols,rows,(ri,ci,c)=>(typeof c==='string'&&(c.includes(',')||c==='eighteen'))?'#f4c7c3':null),outs:[['Properties broken',br.length?br.join('; '):'none',''],['Is it a valid relation?',br.length?'no':'yes','']],note:v.s&&!br.length?'Sorting rows changes nothing: row order is irrelevant.':'A relation must satisfy all seven properties.'};}},
example:{title:'Fixing the phone column',
 html:`<p><b>Wrong</b> (not atomic):</p>${tb(['Roll','Name','Phones'],[[1,'Asha','98111, 97000']])}<p><b>Right</b>: one value per cell, in a separate table linked by Roll:</p>${tb(['Roll','Phone'],[[1,'98111'],[1,'97000']])}<p>Now each row is unique (Roll + Phone), the Phone column has one type, and a foreign key Roll → Student keeps it consistent.</p>`},
compare:{title:'Relation vs ordinary spreadsheet',intro:'A spreadsheet looks like a table but need not follow the rules.',
 items:[{label:'Spreadsheet',html:'<p>Cells can hold <mark class="d">anything</mark>; duplicates and mixed types allowed; order may matter.</p>',effect:'flexible but error-prone.'},
  {label:'Relation',html:'<p><mark class="d">Atomic, typed, unique rows</mark>, unique column names, no meaningful order.</p>',effect:'consistent, queryable.'}],
 rule:'A relation is a table with rules.'},
quiz:[{q:'A cell holding two phone numbers breaks which property?',options:['values are atomic','order of rows is irrelevant','unique column names','order of columns'],answer:0,explain:'One indivisible value per cell.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Single.'},
 {q:'Does reordering the rows change a relation?',options:['No, row order is irrelevant','Yes, always','Only if sorted','Only for keys'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Set.'},
 {q:'Which property is usually guaranteed by a primary key?',options:['each row is unique','column order irrelevant','uniform data type','unique column names'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'No duplicates.'},
 {q:'An "Age" column containing a date breaks:',options:['uniform data type in a column','atomic values','unique rows','row order'],answer:0,explain:'All values must share a type.',miss:{1:'It is still one value.',2:'No.',3:'No.'},hint:'Type.'}],
exam:[{q:'Q. Explain the properties of a relation.',marks:'5 marks',a:'<ol><li>Values are atomic: each cell holds one indivisible value.</li><li>Uniform data type in a column.</li><li>Each row is unique (no duplicate tuples).</li><li>Order of columns is irrelevant.</li><li>Order of rows is irrelevant.</li><li>Each column has a unique name.</li><li>Integrity constraints ensure consistency: primary key, foreign key, domain constraints.</li></ol>'}]});
})();
(function(){
const tb=window.dTb;
const R=[['Foundation','manage all data only through relational capabilities (tables, SQL)'],['Information','all information stored as values in table cells; nothing hidden'],['Guaranteed access','every value reachable by table name + primary key + attribute name'],['Systematic NULLs','NULL means missing, unknown or not applicable, treated consistently'],['Active online catalogue','metadata in a data dictionary that users query with the same language'],['Comprehensive data sub-language','one language (SQL) for DDL, DML, transactions, integrity'],['View updating','views should be updatable; changes reach base tables where logical'],['High-level insert/update/delete','set-at-a-time operations, plus UNION, INTERSECTION, MINUS'],['Physical data independence','storage changes do not affect programs'],['Logical data independence','merging/splitting tables does not affect programs (hardest)'],['Integrity independence','constraints defined in the database, not in application code'],['Distribution independence','users unaware whether data is on one server or many'],['Non-subversion','low-level access cannot bypass integrity rules']];
L({id:'dbms:2.1.4',source:'Introduction to DBMS, Module II, 2.1.4',
core:`<b>E. F. Codd</b> proposed rules that define a <b>true RDBMS</b>; the book lists <b>13</b>: (1) <b>Foundation</b>: manage data only through relational capabilities. (2) <b>Information</b>: all information as values in table cells, nothing hidden. (3) <b>Guaranteed access</b>: each value reachable by <b>table name + primary key + attribute name</b>. (4) <b>Systematic treatment of NULL</b>: NULL = missing, unknown or not applicable, handled consistently. (5) <b>Active online catalogue</b>: metadata in a data dictionary queryable with the standard language. (6) <b>Comprehensive data sub-language</b>: one language (SQL) for data definition, manipulation, transaction control and integrity constraints. (7) <b>View updating</b>: views should be updatable by the system, changes reaching base tables where logically possible. (8) <b>High-level insert, update, delete</b>: set-level operations, plus UNION, INTERSECTION, MINUS. (9) <b>Physical data independence</b>. (10) <b>Logical data independence</b> (one of the hardest). (11) <b>Integrity independence</b>: constraints defined in the database, not the application. (12) <b>Distribution independence</b>: data on one or many servers looks like one database. (13) <b>Non-subversion</b>: low-level access cannot bypass integrity rules. <i>Note:</i> most textbooks number these <b>Rule 0 to Rule 12</b> (Rule 0 = Foundation), which is why they are famous as "Codd's 12 rules"; the book's 1 to 13 is the same list.`,
terms:[['Foundation rule','relational capabilities only (rule 0 elsewhere)'],['Guaranteed access','table + PK + column finds any value'],['Online catalogue','metadata queryable by SQL'],['View updating','changes through views reach base tables'],['Integrity independence','rules in the DB, not in code'],['Distribution independence','location of data hidden'],['Non-subversion','no back door around rules']],
analogy:{title:'rules for a fair public library',
 story:`<p>A "true" public library must: keep every book on the official shelves (information rule); let you find any book by section + call number + title (guaranteed access); mark missing books the same way everywhere (NULLs); keep its own catalogue searchable at the counter (online catalogue); answer every request through one standard desk (sub-language); let branch libraries look like one library to you (distribution); and nobody, not even a staff member using the back door, can skip the issue register (non-subversion).</p>`,
 map:[['Books on official shelves only','information rule'],['Section + call number + title','guaranteed access'],['Same "missing" stamp','systematic NULL'],['Catalogue at the counter','active online catalogue'],['One standard desk','comprehensive sub-language'],['Branches feel like one library','distribution independence'],['No back door past the register','non-subversion']],
 limit:'no real product satisfies all 13 rules fully; they are an ideal to measure systems against.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Codd\'s rules: the checklist a system must pass to be called a true RDBMS.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Codd\'s rules for a true RDBMS'},
  {id:'c1',kind:'box',x:250,y:110,w:400,h:44,text:'1 Foundation: only relational features',size:14,fill:'#e4edf6',o:0},
  {id:'c2',kind:'box',x:250,y:160,w:400,h:44,text:'2 Information: everything is a table value',size:14,fill:'#e4edf6',o:0},
  {id:'c3',kind:'box',x:250,y:210,w:400,h:44,text:'3 Guaranteed access: table + key + column',size:14,fill:'#e4edf6',o:0},
  {id:'c4',kind:'box',x:250,y:260,w:400,h:44,text:'4 NULL treated systematically',size:14,fill:'#e4edf6',o:0},
  {id:'c5',kind:'box',x:250,y:310,w:400,h:44,text:'5 Online catalogue, queried by SQL',size:14,fill:'#e4edf6',o:0},
  {id:'c6',kind:'box',x:250,y:360,w:400,h:44,text:'6 One full data sub-language',size:14,fill:'#e4edf6',o:0},
  {id:'c7',kind:'box',x:250,y:410,w:400,h:44,text:'7 Views can be updated',size:14,fill:'#e4edf6',o:0},
  {id:'c8',kind:'box',x:710,y:110,w:400,h:44,text:'8 Set-level insert / update / delete',size:14,fill:'#fdf3d8',o:0},
  {id:'c9',kind:'box',x:710,y:160,w:400,h:44,text:'9 Physical data independence',size:14,fill:'#fdf3d8',o:0},
  {id:'c10',kind:'box',x:710,y:210,w:400,h:44,text:'10 Logical data independence',size:14,fill:'#fdf3d8',o:0},
  {id:'c11',kind:'box',x:710,y:260,w:400,h:44,text:'11 Integrity rules live in the database',size:14,fill:'#fdf3d8',o:0},
  {id:'c12',kind:'box',x:710,y:310,w:400,h:44,text:'12 Distribution independence',size:14,fill:'#fdf3d8',o:0},
  {id:'c13',kind:'box',x:710,y:360,w:400,h:44,text:'13 Non-subversion: no back door',size:14,fill:'#fdf3d8',o:0},
  {id:'nt',kind:'text',x:710,y:420,size:13,o:0,text:'most books number them 0 to 12: "Codd\'s 12 rules"'}
 ],
 steps:[
  {cap:'E. F. Codd listed rules that define a true RDBMS. The first rules are about how data is <b>stored and reached</b>: only through tables, with every value reachable by table name, key and column.',
   to:{c1:{o:1,d:.1},c2:{o:1,d:.3},c3:{o:1,d:.5},c4:{o:1,d:.7}}},
  {cap:'Next is the <b>language</b>: the catalogue can be queried with SQL, one language does everything, and views can be updated.',to:{c5:{o:1,d:.1},c6:{o:1,d:.3},c7:{o:1,d:.5}}},
  {cap:'Last come the <b>independence</b> rules: set-level operations, physical, logical, integrity and distribution independence, and no low-level back door around the rules.',
   to:{c8:{o:1,d:.1},c9:{o:1,d:.3},c10:{o:1,d:.5},c11:{o:1,d:.7},c12:{o:1,d:.9},c13:{o:1,d:1.1},nt:{o:1,d:1.5}}}
 ]},
tryit:{sim:'model',intro:'Step through Codd\'s rules one at a time (book numbering, with the usual 0-12 number alongside).',
 inputs:[{id:'r',label:'Rule',type:'slider',min:1,max:13,step:1,value:1}],
 compute:v=>{const r=R[v.r-1];const ex=['A system storing some data only in hidden binary files would fail.','Even the list of tables is itself stored in tables.','SELECT Age FROM STUDENT WHERE Roll_No=1;','Phone NULL means "not known", never 0 or a blank space.','SELECT * FROM information_schema.tables;','CREATE, SELECT, COMMIT, CHECK constraints all in SQL.','UPDATE CS_Students SET Age=19 ... changes the base STUDENT table.','UPDATE Student SET Age=Age+1 WHERE Course=\'BCA\'; (many rows at once)','Moving the table to an SSD needs no program change.','Splitting Student into two tables + a view keeps programs working.','CHECK (Age > 0) written in the table, not in the Java app.','Rows in Delhi and Pune servers answer one query together.','A bulk-loader tool still cannot insert a duplicate primary key.'][v.r-1];
  let s='<svg viewBox="0 0 760 70">';for(let i=1;i<=13;i++){s+='<rect x="'+(15+(i-1)*56)+'" y="15" width="50" height="40" fill="'+(i===v.r?'#e9d6b0':i<v.r?'#cfe3c8':'#fff')+'" stroke="#333"/><text x="'+(40+(i-1)*56)+'" y="40" text-anchor="middle" font-size="13">'+i+'</text>';}s+='</svg>';
  return{svg:s,outs:[['Book rule '+v.r+' (usual rule '+(v.r-1)+')',r[0],''],['Meaning',r[1],''],['Example',ex,'']],note:'Rules 9-10 are the data independence of Module I; rule 13 protects all the others.'};}},
example:{title:'Checking MySQL against a few rules',
 html:`${tb(['Rule','MySQL'],[['Information','yes: data and metadata in tables'],['Active online catalogue','yes: information_schema can be queried with SELECT'],['Comprehensive sub-language','yes: SQL covers DDL, DML, transactions'],['View updating','partly: simple views are updatable, views with GROUP BY are not'],['Distribution independence','only with extra clustering tools'],['Non-subversion','mostly: constraints are enforced, though some modes can relax them']])}<p>This is why people say no commercial product follows all of Codd\'s rules 100%.</p>`},
compare:{title:'Physical vs logical data independence (rules 9 and 10)',intro:'Two rules you already met in 1.2.3.',
 items:[{label:'Rule 9 Physical',html:'<p><mark class="d">Storage</mark> changes (disk, location) need no program change.</p>',effect:'easier.'},
  {label:'Rule 10 Logical',html:'<p><mark class="d">Structure</mark> changes (merge/split tables) need no program change.</p>',effect:'one of the hardest rules.'}],
 rule:'Rule 9 = where stored; rule 10 = how structured.'},
quiz:[{q:'"Every value can be accessed by table name, primary key and attribute name" is the:',options:['guaranteed access rule','information rule','foundation rule','view updating rule'],answer:0,explain:'Book rule 3.',miss:{1:'Values in tables.',2:'Relational only.',3:'Views.'},hint:'Three things.'},
 {q:'Low-level access must not bypass integrity rules. This is:',options:['non-subversion rule','distribution independence','integrity independence','online catalogue'],answer:0,explain:'Book rule 13.',miss:{1:'Location.',2:'Rules in DB.',3:'Metadata.'},hint:'Back door.'},
 {q:'Users unaware whether data is on one or many servers:',options:['distribution independence','physical data independence','view updating','information rule'],answer:0,explain:'Book rule 12.',miss:{1:'Storage device.',2:'No.',3:'No.'},hint:'Distributed.'},
 {q:'Why are they often called Codd\'s "12" rules when the book lists 13?',options:['the foundation rule is numbered 0','one rule was removed','the book added an extra rule','rule 13 is optional'],answer:0,explain:'Rules 0-12 = 13 rules.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Zero.'},
 {q:'Metadata stored in a dictionary that users query with SQL is the:',options:['active online catalogue rule','information rule','sub-language rule','non-subversion rule'],answer:0,explain:'Book rule 5.',miss:{1:'Close, but about data values.',2:'Language.',3:'No.'},hint:'Catalogue.'}],
exam:[{q:'Q. Explain Codd\'s rules.',marks:'10 marks',a:'<ol><li><b>Foundation:</b> data managed only through relational capabilities.</li><li><b>Information:</b> all information as values in tables.</li><li><b>Guaranteed access:</b> table name + primary key + attribute name.</li><li><b>Systematic NULLs:</b> missing/unknown/not applicable, consistent.</li><li><b>Active online catalogue:</b> metadata queryable.</li><li><b>Comprehensive sub-language:</b> DDL, DML, transactions, integrity.</li><li><b>View updating:</b> views updatable.</li><li><b>High-level insert/update/delete:</b> set operations, UNION, INTERSECTION, MINUS.</li><li><b>Physical data independence.</b></li><li><b>Logical data independence.</b></li><li><b>Integrity independence:</b> constraints in the database.</li><li><b>Distribution independence.</b></li><li><b>Non-subversion:</b> low-level access cannot bypass rules.</li></ol><p>(Often numbered 0-12 with the foundation rule as rule 0.)</p>'}]});

L({id:'dbms:2.1.5',source:'Introduction to DBMS, Module II, 2.1.5',
core:`The <b>Relational Model (RM)</b> represents data as <b>relations (tables)</b>: <b>rows (tuples)</b> are real-world entities or relationships, <b>columns (attributes)</b> are their properties; a relation is a table of logically related values. Table and column names give the data meaning; <b>physical storage is independent of logical organisation</b>. <b>Origin</b>: proposed by <b>Dr. Edgar F. Codd</b>, British computer scientist; based on <b>first-order predicate logic and set theory</b>. All data are tuples, grouped into relations; relationships are represented <b>logically, not physically</b>. <b>Purpose</b>: a <b>declarative</b> way to manage data: users say <b>what</b> they want, not <b>how</b>; the DBMS handles structures, storage and execution. <b>Implementation through SQL</b>: DDL defines tables and relationships, DML manipulates data, constraints enforce integrity. In SQL terms: a <b>table ↔ predicate variable</b>, its <b>contents ↔ a relation</b>, <b>keys, constraints and queries ↔ predicates</b>. Real SQL systems (MySQL, Oracle, PostgreSQL) add practical extensions and may <b>deviate slightly</b> from Codd's pure model (e.g. SQL tables can hold duplicate rows).`,
terms:[['Relational model','data as relations of tuples and attributes'],['Set theory / predicate logic','mathematical base of the model'],['Declarative','say what you want, not how'],['Predicate','a true/false condition, e.g. Age > 18'],['Logical relationship','link by matching values, not pointers']],
analogy:{title:'ordering food by name, not by recipe',
 story:`<p>In a restaurant you say "one masala dosa" (what), not "heat the tawa, spread batter, add potato..." (how). The kitchen decides the steps. The relational model works the same way: you ask "students older than 18 in BCA" and the DBMS decides which index or file to read. The menu (tables and column names) tells you what exists; how the kitchen stores the potatoes (physical storage) is none of your business.</p>`,
 map:[['Ordering by dish name','declarative query'],['Kitchen\'s steps','DBMS execution plan'],['Menu items and names','relations and attributes'],['Storeroom layout','physical storage, independent'],['"Older than 18"','predicate']],
 limit:'sometimes you still help the kitchen, e.g. by creating an index, but the query itself stays declarative.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The relational model: data as relations, built on set theory, used by saying what you want.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'The relational model'},
  {id:'p',art:'person',x:150,y:220,s:1,label:'real-world student',ly:66},
  {id:'f',kind:'flow',x0:220,y0:220,x1:380,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'t',kind:'box',x:620,y:220,w:420,h:90,text:'one tuple in STUDENT',sub:'101 | Asha | BCA',size:16,fill:'#e4edf6',o:0},
  {id:'mt',kind:'text',x:480,y:340,size:15,o:0,text:'based on set theory + first-order predicate logic (Codd)'},
  {id:'q1',kind:'box',x:255,y:200,w:450,h:100,text:'You say WHAT',sub:'SELECT name FROM STUDENT WHERE dept = \'BCA\';',size:16,fill:'#fdf3d8',o:0},
  {id:'q2',kind:'box',x:735,y:200,w:350,h:100,text:'DBMS decides HOW',sub:'which file, which index, what order',size:16,fill:'#eaf2e6',o:0},
  {id:'qf',kind:'flow',x0:485,y0:200,x1:555,y1:200,art:'dot',n:2,period:1,arc:0,o:0},
  {id:'sq',kind:'text',x:480,y:340,size:14,o:0,text:'in SQL: relation = table · tuple = row · attribute = column'}
 ],
 steps:[
  {cap:'The relational model stores everything as <b>relations</b>. A real-world student becomes one <b>tuple</b>; its properties are <b>attributes</b>.',to:{f:{o:1,d:.2},t:{o:1,d:.6}}},
  {cap:'Dr. <b>Edgar F. Codd</b> based it on set theory and predicate logic. Relationships are logical, not physical pointers.',to:{mt:{o:1,d:.2}}},
  {cap:'It is <b>declarative</b>: you say <b>what</b> you want, and the DBMS decides <b>how</b> to fetch it. SQL is how it is used.',
   to:{title:{text:'Say what, not how'},p:{o:0},f:{o:0},t:{o:0},mt:{o:0},q1:{o:1,d:.2},qf:{o:1,d:.5},q2:{o:1,d:.7},sq:{o:1,d:1.1}}}
 ]},
tryit:{sim:'model',intro:'Write the condition (predicate). The relation returned is every tuple for which it is true.',
 inputs:[{id:'p',label:'Predicate',type:'select',options:['Age > 18','Course = \'BCA\'','Age > 18 AND Course = \'BCA\'','Age > 18 OR Course = \'BCA\'','NOT (Course = \'BCA\')'],value:2}],
 compute:v=>{const rows=[[1,'Asha',18,'BCA'],[2,'Bilal',20,'BCA'],[3,'Chitra',19,'BBA'],[4,'Dev',17,'BCA'],[5,'Esha',21,'MCA']];
  const f=[r=>r[2]>18,r=>r[3]==='BCA',r=>r[2]>18&&r[3]==='BCA',r=>r[2]>18||r[3]==='BCA',r=>r[3]!=='BCA'][v.p];
  const res=rows.filter(f);
  return{svg:tb(['Roll','Name','Age','Course'],rows,(ri)=>f(rows[ri])?'#cfe3c8':null)+'<p style="font-size:13px">SELECT * FROM Student WHERE '+['Age > 18','Course = \'BCA\'','Age > 18 AND Course = \'BCA\'','Age > 18 OR Course = \'BCA\'','NOT (Course = \'BCA\')'][v.p]+';</p>',outs:[['Tuples where predicate is true',res.length+' of '+rows.length,''],['Result',res.map(r=>r[1]).join(', ')||'(empty relation)','']],note:'You stated WHAT; the DBMS decided HOW. The output is itself a relation (set theory).'};}},
example:{title:'Set theory inside SQL',
 html:`<pre>-- BCA students
SELECT Name FROM Student WHERE Course = 'BCA'
UNION
-- students older than 20
SELECT Name FROM Student WHERE Age > 20;</pre><p>Each SELECT returns a set of tuples; UNION is the set union from mathematics. With the try-it data: {Asha, Bilal, Dev} ∪ {Esha} = {Asha, Bilal, Dev, Esha}.</p><p><i>Book note:</i> this section says Codd proposed the model in 1969, while 2.1 says 1970. Both are used: Codd wrote an internal IBM report in 1969 and published the famous paper in 1970. Write 1970 in exams unless asked otherwise.</p>`},
compare:{title:'Declarative vs procedural access',intro:'The relational model\'s main goal.',
 items:[{label:'Procedural (older models)',html:'<p>Program says <mark class="d">how</mark>: follow pointer from root to child...</p>',effect:'must know the structure.'},
  {label:'Declarative (relational)',html:'<p>Query says <mark class="d">what</mark>: rows where Age > 18.</p>',effect:'DBMS chooses the steps.'}],
 rule:'Relational = say what, not how.'},
quiz:[{q:'The relational model is based on:',options:['first-order predicate logic and set theory','graph theory only','object inheritance','file pointers'],answer:0,explain:'Book.',miss:{1:'Network model idea.',2:'OODM.',3:'Hierarchical.'},hint:'Maths.'},
 {q:'"Users specify what data they need, not how" means the model is:',options:['declarative','procedural','navigational','physical'],answer:0,explain:'Book purpose.',miss:{1:'Opposite.',2:'Hierarchical.',3:'No.'},hint:'What.'},
 {q:'In SQL terms, keys, constraints and queries correspond to:',options:['predicates','tuples','domains','indexes'],answer:0,explain:'Book.',miss:{1:'Rows.',2:'No.',3:'No.'},hint:'Logic.'},
 {q:'In the relational model, relationships are represented:',options:['logically, by matching values','physically, by pointers','by file folders','by graphs only'],answer:0,explain:'Book.',miss:{1:'Older models.',2:'No.',3:'Network.'},hint:'Logical.'}],
exam:[{q:'Q. Explain the relational model and its purpose.',marks:'5 marks',a:'<p>The relational model, proposed by Dr. E. F. Codd, represents data as relations (tables): rows (tuples) are entities/relationships and columns (attributes) their properties. Based on first-order predicate logic and set theory. Data are tuples grouped into relations; relationships are logical, not physical; physical storage is independent of logical organisation.</p><p><b>Purpose:</b> a declarative way of managing data: users state what they want and the DBMS decides how.</p><p><b>SQL:</b> DDL defines tables, DML manipulates data, constraints enforce integrity; table = predicate variable, contents = relation, keys/constraints/queries = predicates. Real SQL systems may deviate slightly from the pure model.</p>'}]});
})();
(function(){
const tb=window.dTb;
/* Chen-notation ER drawing helper. n: [type,x,y,label] type: e entity, we weak entity, a attr, k key attr, pk partial key, m multivalued, d derived, r relationship, wr identifying rel, c composite-part attr. l: [i,j,label,double,hi] */
window.dER=function(n,l,o){o=o||{};const W=o.w||760,H=o.h||300,hi=o.hi||[];let s='<svg viewBox="0 0 '+W+' '+H+'" style="max-width:100%">';
 (l||[]).forEach(e=>{const a=n[e[0]],b=n[e[1]];const c=e[4]?'#c0392b':'#333';if(e[3]){s+='<line x1="'+(a[1]-2)+'" y1="'+(a[2]-2)+'" x2="'+(b[1]-2)+'" y2="'+(b[2]-2)+'" stroke="'+c+'" stroke-width="1.5"/><line x1="'+(a[1]+2)+'" y1="'+(a[2]+2)+'" x2="'+(b[1]+2)+'" y2="'+(b[2]+2)+'" stroke="'+c+'" stroke-width="1.5"/>';}else s+='<line x1="'+a[1]+'" y1="'+a[2]+'" x2="'+b[1]+'" y2="'+b[2]+'" stroke="'+c+'" stroke-width="'+(e[4]?2.5:1.5)+'"/>';
  if(e[2])s+='<text x="'+((a[1]+b[1])/2+6)+'" y="'+((a[2]+b[2])/2-5)+'" font-size="12" font-weight="bold" fill="#1f4e79">'+e[2]+'</text>';});
 n.forEach((v,i)=>{const [t,x,y,lab]=v;if(t==='x')return;const f=hi.includes(i)?'#f2dfa8':(t==='e'||t==='we')?'#cfe0ea':(t==='r'||t==='wr')?'#e9d6b0':'#fff';const w=Math.max(70,lab.length*7.2+18);
  if(t==='e'||t==='we'){s+='<rect x="'+(x-w/2)+'" y="'+(y-20)+'" width="'+w+'" height="40" fill="'+f+'" stroke="#333" stroke-width="1.5"/>';if(t==='we')s+='<rect x="'+(x-w/2+4)+'" y="'+(y-16)+'" width="'+(w-8)+'" height="32" fill="none" stroke="#333"/>';}
  else if(t==='r'||t==='wr'){const dw=Math.max(60,w/2+10);s+='<polygon points="'+(x-dw)+','+y+' '+x+','+(y-26)+' '+(x+dw)+','+y+' '+x+','+(y+26)+'" fill="'+f+'" stroke="#333" stroke-width="1.5"/>';if(t==='wr')s+='<polygon points="'+(x-dw+8)+','+y+' '+x+','+(y-20)+' '+(x+dw-8)+','+y+' '+x+','+(y+20)+'" fill="none" stroke="#333"/>';}
  else if(t==='ci'){s+='<circle cx="'+x+'" cy="'+y+'" r="16" fill="#fff" stroke="#333" stroke-width="1.5"/>';}
  else{const rx=w/2,ry=17;s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="#333" stroke-width="1.5"'+(t==='d'?' stroke-dasharray="5 3"':'')+'/>';if(t==='m')s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(rx-4)+'" ry="'+(ry-4)+'" fill="none" stroke="#333"/>';}
  const ul=t==='k'?' text-decoration="underline"':'';s+='<text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="12"'+ul+(t==='pk'?' text-decoration="underline" stroke-dasharray="2"':'')+'>'+lab+'</text>';
  if(t==='pk')s+='<line x1="'+(x-lab.length*3.3)+'" y1="'+(y+7)+'" x2="'+(x+lab.length*3.3)+'" y2="'+(y+7)+'" stroke="#333" stroke-dasharray="3 2"/>';});
 return s+'</svg>';};
const ER=window.dER;
L({id:'dbms:2.1.6',source:'Introduction to DBMS, Module II, 2.1.6',
core:`<b>Data modelling</b> represents a system's data requirements with <b>diagrams and symbols</b>, showing how data is connected, stored and processed. <b>Purpose</b>: understand how data flows; identify key <b>entities</b> and <b>relationships</b>; create a <b>blueprint before implementation</b>; a bridge between real-world requirements and technical design. The <b>Entity Relationship Diagram (ERD)</b> is the most common high-level modelling tool, introduced by <b>Peter Chen in 1976</b>; it shows <b>entities</b> (Student, Course), <b>attributes</b> (Name, Roll No, Age) and <b>relationships</b> (Student enrols in Course). <b>Key features</b>: <b>high-level</b> (what data is needed, not how stored); <b>graphical</b>: <b>rectangles</b> (entities), <b>ovals</b> (attributes), <b>diamonds</b> (relationships) and lines; <b>foundation for design</b> (converted into relational tables during implementation); <b>improved communication</b> between designers, developers and stakeholders.`,
terms:[['Data modelling','diagramming data requirements'],['ERD','Entity Relationship Diagram'],['Peter Chen','introduced ERD in 1976'],['Rectangle','entity'],['Oval','attribute'],['Diamond','relationship']],
analogy:{title:'a house plan before building',
 story:`<p>Before laying a single brick, the architect draws a plan: rooms as boxes, doors linking rooms, labels for each room's features. The family, the builder and the electrician all understand it and can point out mistakes cheaply on paper. An ER diagram is the plan of a database: boxes are things (entities), ovals are their features, diamonds are how they connect. Only after everyone agrees are the tables built.</p>`,
 map:[['House plan','ER diagram'],['Room boxes','entities (rectangles)'],['Room labels/features','attributes (ovals)'],['Doors joining rooms','relationships (diamonds)'],['Family, builder, electrician','stakeholders, designers, developers'],['Building the house','creating relational tables']],
 limit:'a house plan shows sizes; an ER diagram deliberately ignores how data is physically stored.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Data modelling and the ER diagram: drawing the data before building the database.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Draw it before you build it'},
  {id:'req',art:'clipboard',x:140,y:220,s:.9,label:'requirements',ly:66},
  {id:'f1',kind:'flow',x0:210,y0:220,x1:300,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'st',kind:'box',x:380,y:220,w:130,h:56,text:'Student',size:16,fill:'#e4edf6',o:0},
  {id:'rl',kind:'box',x:560,y:220,w:120,h:56,text:'enrols',size:15,fill:'#fdf3d8',o:0},
  {id:'co',kind:'box',x:740,y:220,w:130,h:56,text:'Course',size:16,fill:'#e4edf6',o:0},
  {id:'l1',kind:'line',pts:[[445,220],[500,220]],v:0},
  {id:'l2',kind:'line',pts:[[620,220],[675,220]],v:0},
  {id:'m1',kind:'line',pts:[[330,140],[370,192]],v:0},
  {id:'m2',kind:'line',pts:[[430,140],[395,192]],v:0},
  {id:'a1',kind:'box',x:320,y:120,w:110,h:40,text:'Name',size:13,fill:'#ffffff',o:0},
  {id:'a2',kind:'box',x:440,y:120,w:110,h:40,text:'Roll No',size:13,fill:'#ffffff',o:0},
  {id:'k1',kind:'text',x:200,y:340,size:14,o:0,text:'rectangle = entity'},
  {id:'k2',kind:'text',x:480,y:340,size:14,o:0,text:'oval = attribute'},
  {id:'k3',kind:'text',x:760,y:340,size:14,o:0,text:'diamond = relationship'},
  {id:'ch',kind:'text',x:480,y:390,size:15,o:0,text:'ERD: Peter Chen, 1976 · later converted into tables'}
 ],
 steps:[
  {cap:'<b>Data modelling</b> turns real-world requirements into a diagram of what data is needed and how it connects: a blueprint before building.',to:{f1:{o:1,d:.2},st:{o:1,d:.5},co:{o:1,d:.7}}},
  {cap:'The <b>ER diagram</b> (Peter Chen, 1976) shows <b>entities</b> such as Student and Course, their <b>attributes</b>, and the <b>relationship</b> "enrols".',
   to:{rl:{o:1,d:.2},l1:{v:1,d:.4},l2:{v:1,d:.5},a1:{o:1,d:.8},a2:{o:1,d:.9},m1:{v:1,d:1},m2:{v:1,d:1.1}}},
  {cap:'Shapes: <b>rectangle</b> for an entity, <b>oval</b> for an attribute, <b>diamond</b> for a relationship. It is high-level and later becomes tables.',
   to:{k1:{o:1,d:.2},k2:{o:1,d:.4},k3:{o:1,d:.6},ch:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Build a small ERD step by step from the sentence "A Student enrols in a Course".',
 inputs:[{id:'s',label:'Show',type:'select',options:['Entities only','+ relationship','+ attributes','+ key attributes underlined'],value:3}],
 compute:v=>{const n=[['e',170,150,'Student'],['e',590,150,'Course'],['r',380,150,'Enrols'],['a',90,60,'Roll_No'],['a',240,60,'Name'],['a',110,250,'Age'],['a',520,60,'Course_ID'],['a',670,60,'Title'],['a',650,250,'Credits']];
  if(v.s>=3){n[3][0]='k';n[6][0]='k';}
  let show=[0,1];if(v.s>=1)show.push(2);if(v.s>=2)show.push(3,4,5,6,7,8);
  const nn=n.map((x,i)=>show.includes(i)?x:null);const idx=[];const fin=[];nn.forEach((x,i)=>{if(x){idx[i]=fin.length;fin.push(x);}});
  const L=[[0,2],[2,1],[3,0],[4,0],[5,0],[6,1],[7,1],[8,1]].filter(e=>idx[e[0]]!=null&&idx[e[1]]!=null).map(e=>[idx[e[0]],idx[e[1]]]);
  return{svg:ER(fin,L),outs:[['Rectangles (entities)',2,''],['Diamonds (relationships)',v.s>=1?1:0,''],['Ovals (attributes)',v.s>=2?6:0,'']],note:['Nouns that we store data about become entities.','The verb "enrols" becomes a relationship diamond.','Properties become ovals joined to their entity.','An underlined attribute is the key (unique for each entity).'][v.s]};}},
example:{title:'From a sentence to an ERD',
 html:`<p>Requirement: "A library keeps <b>books</b> (ISBN, title) and <b>members</b> (member ID, name). A member <b>borrows</b> books."</p>${ER([['e',170,110,'Member'],['r',380,110,'Borrows'],['e',590,110,'Book'],['k',90,30,'Member_ID'],['a',250,30,'Name'],['k',520,30,'ISBN'],['a',670,30,'Title']],[[0,1],[1,2],[3,0],[4,0],[5,2],[6,2]],{h:150})}<p>Nouns → rectangles, verb → diamond, details → ovals. Later this becomes tables Member, Book and Borrows.</p>`},
compare:{title:'ER model vs relational model',intro:'Two stages of database design.',
 items:[{label:'ER model',html:'<p><mark class="d">High-level, graphical</mark>: what data is needed.</p>',effect:'for planning and communication.'},
  {label:'Relational model',html:'<p><mark class="d">Tables, keys, SQL</mark>: how it is implemented.</p>',effect:'for building the database.'}],
 rule:'Draw in ER, build in tables.'},
quiz:[{q:'Who introduced the ER diagram, and when?',options:['Peter Chen, 1976','E. F. Codd, 1970','Peter Chen, 1990','Tim Berners-Lee, 1989'],answer:0,explain:'Book.',miss:{1:'Relational model.',2:'Wrong year.',3:'Web.'},hint:'Chen.'},
 {q:'In an ERD a relationship is drawn as a:',options:['diamond','rectangle','oval','arrow only'],answer:0,explain:'Book.',miss:{1:'Entity.',2:'Attribute.',3:'No.'},hint:'Diamond.'},
 {q:'The ER model focuses on:',options:['what data is needed, not how it is stored','disk blocks','SQL syntax','indexes'],answer:0,explain:'High-level.',miss:{1:'No.',2:'No.',3:'No.'},hint:'What.'},
 {q:'ER models are converted into what during implementation?',options:['relational tables','ovals','XML only','reports'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Tables.'}],
exam:[{q:'Q. What is data modelling? Explain the ER diagram and its features.',marks:'5 marks',a:'<p><b>Data modelling</b> represents data requirements of a system with diagrams and symbols. Purpose: understand data flow, identify entities and relationships, create a blueprint before implementation.</p><p><b>ERD</b>, introduced by Peter Chen in 1976, shows entities (rectangles), attributes (ovals) and relationships (diamonds).</p><p><b>Features:</b> high-level (what, not how); graphical; foundation for design (converted to tables); improves communication between designers, developers and stakeholders.</p>'}]});

L({id:'dbms:2.1.7',source:'Introduction to DBMS, Module II, 2.1.7',
core:`An ERD has <b>three main elements</b>. <b>1 Entities</b>: the key objects or concepts we store information about (Students, Teachers, Courses in a school). <b>Database equivalent</b>: a <b>table</b>; each row is one instance of the entity. <b>2 Attributes</b>: properties of an entity (Student_ID, Name, Age, Address). Database equivalent: a <b>column</b>. <b>3 Relationships</b>: how entities are associated (Student enrols in Course, Teacher teaches Class). Database equivalent: <b>foreign keys</b> linking tables. In short: <b>entities → tables, attributes → columns, relationships → links (foreign keys)</b>.`,
terms:[['Entity','real-world object → table'],['Attribute','property → column'],['Relationship','association → foreign key link'],['Instance','one row of an entity']],
analogy:{title:'a cricket scorecard',
 story:`<p>A scorecard has Players and Teams (entities). Each player has a name, runs and balls (attributes). "Plays for" connects a player to a team (relationship). Turn it into a database: a Players table, a Teams table, and in Players a Team_ID column pointing to Teams. That column is the relationship made real.</p>`,
 map:[['Players, Teams','entities → tables'],['Name, runs, balls','attributes → columns'],['"Plays for"','relationship → foreign key'],['One player\'s line','an entity instance (row)']],
 limit:'some relationships (like many-to-many) need a separate table, not just a column (you will see this in 2.1.10).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The three parts of an ER diagram and what each becomes in the real database.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Three parts of an ERD'},
  {id:'e',kind:'box',x:160,y:150,w:200,h:60,text:'Entity',sub:'Student, Teacher, Course',size:17,fill:'#e4edf6'},
  {id:'a',kind:'box',x:160,y:260,w:200,h:60,text:'Attribute',sub:'Student_ID, Name, Age',size:17,fill:'#fdf3d8',o:0},
  {id:'r',kind:'box',x:160,y:370,w:200,h:60,text:'Relationship',sub:'Student enrols in Course',size:17,fill:'#eaf2e6',o:0},
  {id:'f1',kind:'flow',x0:270,y0:150,x1:430,y1:150,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f2',kind:'flow',x0:270,y0:260,x1:430,y1:260,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f3',kind:'flow',x0:270,y0:370,x1:430,y1:370,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'t',kind:'box',x:650,y:150,w:380,h:60,text:'→ a table',sub:'each row = one student',size:17,fill:'#ffffff',o:0},
  {id:'c',kind:'box',x:650,y:260,w:380,h:60,text:'→ a column',sub:'Name column holds every name',size:17,fill:'#ffffff',o:0},
  {id:'k',kind:'box',x:650,y:370,w:380,h:60,text:'→ a foreign key link',sub:'Enrolment.Student_ID → Student',size:17,fill:'#ffffff',o:0},
  {id:'sm',kind:'text',x:480,y:465,size:16,o:0,text:'entities → tables · attributes → columns · relationships → foreign keys'}
 ],
 steps:[
  {cap:'An <b>entity</b> is a thing we store data about, such as a student. In the database it becomes a <b>table</b>, and each row is one instance.',to:{f1:{o:1,d:.2},t:{o:1,d:.5}}},
  {cap:'An <b>attribute</b> is a property of the entity, such as Name or Age. It becomes a <b>column</b>.',to:{a:{o:1,d:.1},f2:{o:1,d:.3},c:{o:1,d:.6}}},
  {cap:'A <b>relationship</b> shows how entities are linked, such as Student enrols in Course. It becomes a <b>foreign key</b> link between tables.',to:{r:{o:1,d:.1},f3:{o:1,d:.3},k:{o:1,d:.6},sm:{o:1,d:1.1}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each item from a hospital system into its ER element.',prompt:'Entity, attribute or relationship?',
 buckets:['Entity','Attribute','Relationship'],
 items:[{text:'Patient',bucket:0,why:'Real-world object we store data about.'},
  {text:'Doctor',bucket:0,why:'Object.'},
  {text:'Blood group',bucket:1,why:'A property of Patient.'},
  {text:'Doctor treats Patient',bucket:2,why:'Association between two entities.'},
  {text:'Ward',bucket:0,why:'Object we store data about.'},
  {text:'Admission date',bucket:1,why:'Property.'},
  {text:'Patient is admitted to Ward',bucket:2,why:'Association.'}]},
example:{title:'School ER elements and their tables',
 html:`${window.dER([['e',150,110,'Teacher'],['r',380,110,'Teaches'],['e',610,110,'Class'],['k',70,30,'T_ID'],['a',220,30,'Name'],['k',560,30,'Class_ID'],['a',690,30,'Section']],[[0,1],[1,2],[3,0],[4,0],[5,2],[6,2]],{h:150})}${tb(['Class_ID (PK)','Section','T_ID (FK)'],[['C1','A','T7'],['C2','B','T3']])}<p>Entity Class → table; attributes → columns; relationship Teaches → foreign key T_ID in Class.</p>`},
compare:{title:'ER element vs database equivalent',intro:'The book\'s "in short" list.',
 items:[{label:'Entity / attribute',html:'<p>Entity → <mark class="d">table</mark>; attribute → <mark class="d">column</mark>.</p>',effect:'structure of each table.'},
  {label:'Relationship',html:'<p>Relationship → <mark class="d">foreign key</mark> link.</p>',effect:'connects tables.'}],
 rule:'Things become tables, details become columns, links become keys.'},
quiz:[{q:'In a relational database an entity usually becomes a:',options:['table','column','foreign key','index'],answer:0,explain:'Book.',miss:{1:'Attribute.',2:'Relationship.',3:'No.'},hint:'Whole thing.'},
 {q:'"Teacher teaches Class" is a:',options:['relationship','entity','attribute','key'],answer:0,explain:'Association.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Verb.'},
 {q:'Relationships are implemented using:',options:['foreign keys','ovals','new databases','views only'],answer:0,explain:'Book.',miss:{1:'Drawing symbol.',2:'No.',3:'No.'},hint:'Link.'}],
exam:[{q:'Q. Explain the elements of the E-R model.',marks:'3 marks',a:'<p><b>Entities:</b> real-world objects (Students, Teachers, Courses); each becomes a table, each row an instance. <b>Attributes:</b> properties (Student_ID, Name, Age); each becomes a column. <b>Relationships:</b> associations (Student enrols in Course); implemented with foreign keys.</p>'}]});

L({id:'dbms:2.1.8',source:'Introduction to DBMS, Module II, 2.1.8',
core:`An <b>entity</b> is a real-world object, concept or event that <b>exists independently</b> and can be <b>uniquely identified</b>: physical (student, book, car, employee) or conceptual (bank account, course). In a database it is a <b>row</b>; its characteristics are <b>attributes</b> (columns), one of which is chosen as the <b>primary key</b> (Roll_No). Attributes can be simple, composite or derived. A <b>relationship</b> connects entities (Student enrols in Course; Employee works in Department). <b>Types of entities</b>: <b>tangible</b> (physically exist: person, vehicle, book) and <b>intangible</b> (logical: bank account, order, course). <b>Entity type</b>: a category of entities sharing the same attributes = the <b>table name and structure (schema)</b>, e.g. Student. <b>Entity set</b>: the collection of all entities of one type <b>at a point in time</b> = <b>all rows</b> of the table. <b>Difference</b>: entity = one row (student with Roll_No 101); entity type = table structure (Roll_No, Name, Age, Address); entity set = all student records.`,
terms:[['Entity','one uniquely identifiable object (a row)'],['Tangible entity','physically exists'],['Intangible entity','exists logically'],['Entity type','category/schema (table structure)'],['Entity set','all entities of a type now (all rows)']],
analogy:{title:'"student", the BCA batch, and Asha',
 story:`<p>"Student" as an idea with roll number, name and age is the entity type, like the printed admission form. Asha with roll 101 is one entity, one filled form. All the filled forms in the file today are the entity set. A laptop is tangible; Asha's fee account is intangible but still an entity because it exists and can be identified by its account number.</p>`,
 map:[['Printed form "Student"','entity type'],['Asha\'s filled form','entity'],['Today\'s file of forms','entity set'],['Laptop','tangible entity'],['Fee account','intangible entity']],
 limit:'the entity set changes every time someone joins or leaves; the entity type rarely does.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Entity, entity type and entity set, and tangible vs intangible entities.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Entity, entity type, entity set'},
  {id:'p1',art:'person',x:150,y:200,s:.9,label:'Asha · Roll 101',ly:66},
  {id:'et',kind:'box',x:600,y:130,w:420,h:44,text:'Student(Roll_No, Name, Age)',size:16,fill:'#e4edf6',o:0},
  {id:'r1',kind:'box',x:600,y:176,w:420,h:40,text:'101 | Asha | 19',size:14,fill:'#fdf3d8',o:0},
  {id:'r2',kind:'box',x:600,y:218,w:420,h:40,text:'102 | Ravi | 20',size:14,fill:'#ffffff',o:0},
  {id:'r3',kind:'box',x:600,y:260,w:420,h:40,text:'103 | Meena | 19',size:14,fill:'#ffffff',o:0},
  {id:'f',kind:'flow',x0:220,y0:190,x1:380,y1:178,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'l1',kind:'text',x:600,y:95,size:14,o:0,text:'entity type = the table structure (schema)'},
  {id:'l2',kind:'text',x:600,y:330,size:14,o:0,text:'entity set = all rows right now'},
  {id:'tg',kind:'box',x:250,y:420,w:380,h:70,text:'Tangible',sub:'person, vehicle, book',size:16,fill:'#eaf2e6',o:0},
  {id:'ti',kind:'box',x:710,y:420,w:380,h:70,text:'Intangible',sub:'bank account, order, course',size:16,fill:'#f3eadb',o:0}
 ],
 steps:[
  {cap:'An <b>entity</b> is one real-world thing that can be uniquely identified: Asha, roll 101. In the database it is <b>one row</b>.',to:{f:{o:1,d:.2},r1:{o:1,d:.5}}},
  {cap:'The <b>entity type</b> is the category: Student with the attributes Roll_No, Name and Age. It is the <b>table structure</b>.',to:{et:{o:1,d:.1},l1:{o:1,d:.4}}},
  {cap:'The <b>entity set</b> is all the Student entities at one moment: <b>all the rows</b> of the table.',to:{r2:{o:1,d:.1},r3:{o:1,d:.3},l2:{o:1,d:.6}}},
  {cap:'Entities can be <b>tangible</b> (they physically exist) or <b>intangible</b> (logical, like a bank account).',to:{tg:{o:1,d:.2},ti:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Add or remove students and see what changes: entity type, entity set, or nothing.',
 inputs:[{id:'n',label:'Students in the table',type:'slider',min:0,max:6,step:1,value:3},{id:'pick',label:'Point at',type:'select',options:['Row 1','The header (structure)','All rows'],value:0}],
 compute:v=>{const names=['Asha','Bilal','Chitra','Dev','Esha','Farid'];const rows=names.slice(0,v.n).map((x,i)=>[101+i,x,18+i%3,'Delhi']);
  const hl=v.pick===0?(ri=>ri===0?'#cfe0ea':null):v.pick===2?(()=>'#cfe3c8'):null;
  const html=(v.pick===1?'<div style="outline:3px solid #e9d6b0;display:inline-block">':'<div>')+tb(['Roll_No','Name','Age','Address'],rows.length?rows:[['','','','']],hl)+'</div>';
  const what=['Entity: one student ('+(v.n?names[0]:'none yet')+')','Entity type: Student(Roll_No, Name, Age, Address)','Entity set: '+v.n+' student(s)'][v.pick];
  return{svg:html,outs:[['You are pointing at',what,''],['Entity set size',v.n,''],['Entity type changed?','no (only rows changed)','']],note:'Adding/removing rows changes the entity set, never the entity type.'};}},
example:{title:'The book\'s difference table',
 html:`${tb(['','Entity','Entity type','Entity set'],[['Meaning','a real-world object with independent existence','the category/schema it belongs to','collection of all entities of that type'],['In a table','a single row','table name and structure','all rows'],['Example','student with Roll_No 101','Student(Roll_No, Name, Age, Address)','all student records']])}`},
compare:{title:'Tangible vs intangible entity',intro:'Both are entities if they exist and are identifiable.',
 items:[{label:'Tangible',html:'<p>Exists <mark class="d">physically</mark>.</p>',effect:'person, vehicle, book.'},
  {label:'Intangible',html:'<p>Exists <mark class="d">logically</mark>, no physical form.</p>',effect:'bank account, order, course.'}],
 rule:'Can you touch it? Tangible. Only on record? Intangible.'},
quiz:[{q:'All rows of the Student table at this moment form the:',options:['entity set','entity type','entity','attribute'],answer:0,explain:'Collection of entities.',miss:{1:'Structure.',2:'One row.',3:'Column.'},hint:'All.'},
 {q:'A bank account is a(n):',options:['intangible entity','tangible entity','attribute','relationship'],answer:0,explain:'Logical existence.',miss:{1:'No physical form.',2:'No.',3:'No.'},hint:'Not touchable.'},
 {q:'An entity type corresponds to:',options:['the table name and its structure','one row','one value','a foreign key'],answer:0,explain:'Book.',miss:{1:'Entity.',2:'No.',3:'No.'},hint:'Schema.'},
 {q:'What makes something an entity?',options:['independent existence and unique identification','being physical','having a phone number','being a number'],answer:0,explain:'Book definition.',miss:{1:'Intangibles count too.',2:'No.',3:'No.'},hint:'Exists + identifiable.'}],
exam:[{q:'Q. Differentiate entity, entity type and entity set.',marks:'5 marks',a:'<p><b>Entity:</b> a real-world object with independent existence that can be uniquely identified; one row (student with Roll_No 101). Can be tangible (book) or intangible (bank account).</p><p><b>Entity type:</b> the category/schema of entities sharing the same attributes; the table name and structure, Student(Roll_No, Name, Age, Address).</p><p><b>Entity set:</b> collection of all entities of one type at a point in time; all rows of the table.</p>'}]});
})();
(function(){
const tb=window.dTb,ER=window.dER;
L({id:'dbms:2.1.9',source:'Introduction to DBMS, Module II, 2.1.9',
core:`An <b>attribute</b> is a property describing an entity; e.g. Student: Roll_No, Name, Age, Address, Phone_No, with <b>Roll_No as primary key</b> (unique, never repeated). Attributes decide how data is stored. <b>Five types</b>: (1) <b>Simple</b>: cannot be divided (Roll_No, Employee_ID). (2) <b>Composite</b>: can be split into sub-parts (Address → House_No, Street, City, State, Postcode; Name → First, Middle, Last). (3) <b>Single-valued</b>: one value per entity (Age, Date_of_Birth). (4) <b>Multi-valued</b>: several values per entity (Phone_Number: landline and mobile; employee Skills); stored using <b>separate tables</b>. (5) <b>Derived</b>: <b>not stored</b>, calculated from other attributes (Total_Marks and Average_Marks from subject marks; Age from Date_of_Birth); reduces redundancy. ER symbols (standard Chen notation): key attribute <b>underlined</b>, multi-valued <b>double oval</b>, derived <b>dashed oval</b>, composite = oval with its own sub-ovals.`,
terms:[['Simple','indivisible (Roll_No)'],['Composite','has parts (Address, Name)'],['Single-valued','one value (DOB)'],['Multi-valued','many values (Phones); double oval'],['Derived','computed, not stored (Age); dashed oval'],['Key attribute','unique; underlined']],
analogy:{title:'your Aadhaar-style ID card',
 story:`<p>Your ID number is one piece that can't be split (simple, and the key). Your address has house, street, city, PIN (composite). Your date of birth has one value (single-valued). You may list two phone numbers (multi-valued). Your age is not printed; anyone can work it out from the date of birth (derived).</p>`,
 map:[['ID number','simple + key attribute'],['Address with parts','composite'],['Date of birth','single-valued'],['Two phone numbers','multi-valued'],['Age worked out from DOB','derived']],
 limit:'whether an attribute is "simple" depends on use: a city is simple for most apps but a mapping app might split it further.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Five kinds of attribute, shown on one Student record.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Types of attributes'},
  {id:'st',kind:'box',x:480,y:250,w:170,h:60,text:'Student',size:18,fill:'#e4edf6'},
  {id:'a1',kind:'box',x:190,y:130,w:190,h:50,text:'Roll_No',sub:'simple · key',size:15,fill:'#ffffff',o:0},
  {id:'a2',kind:'box',x:190,y:370,w:190,h:50,text:'Address',sub:'composite',size:15,fill:'#ffffff',o:0},
  {id:'a2a',kind:'text',x:190,y:430,size:13,o:0,text:'House · Street · City · PIN'},
  {id:'a3',kind:'box',x:770,y:130,w:190,h:50,text:'Date_of_Birth',sub:'single-valued',size:15,fill:'#ffffff',o:0},
  {id:'a4',kind:'box',x:770,y:250,w:190,h:50,text:'Phone',sub:'multi-valued',size:15,fill:'#ffffff',o:0},
  {id:'a4a',kind:'text',x:770,y:300,size:13,o:0,text:'landline + mobile'},
  {id:'a5',kind:'box',x:770,y:370,w:190,h:50,text:'Age',sub:'derived',size:15,fill:'#ffffff',o:0},
  {id:'a5a',kind:'text',x:770,y:430,size:13,o:0,text:'calculated from DOB, not stored'},
  {id:'l1',kind:'line',pts:[[400,240],[285,140]],v:0},
  {id:'l2',kind:'line',pts:[[400,262],[285,362]],v:0},
  {id:'l3',kind:'line',pts:[[565,240],[675,140]],v:0},
  {id:'l4',kind:'line',pts:[[565,250],[675,250]],v:0},
  {id:'l5',kind:'line',pts:[[565,262],[675,362]],v:0},
  {id:'sy',kind:'text',x:480,y:490,size:14,o:0,text:'ER symbols: key underlined · multi-valued double oval · derived dashed oval'}
 ],
 steps:[
  {cap:'A <b>simple</b> attribute cannot be split, like Roll_No. It is also the <b>key</b>: unique for every student.',to:{l1:{v:1,d:.1},a1:{o:1,d:.3}}},
  {cap:'A <b>composite</b> attribute splits into parts: Address into house, street, city and PIN code.',to:{l2:{v:1,d:.1},a2:{o:1,d:.3},a2a:{o:1,d:.6}}},
  {cap:'<b>Single-valued</b>: one value per student, like date of birth. <b>Multi-valued</b>: several values, like a landline and a mobile number.',
   to:{l3:{v:1,d:.1},a3:{o:1,d:.3},l4:{v:1,d:.6},a4:{o:1,d:.8},a4a:{o:1,d:1}}},
  {cap:'A <b>derived</b> attribute is calculated, not stored: Age comes from the date of birth.',to:{l5:{v:1,d:.1},a5:{o:1,d:.3},a5a:{o:1,d:.6},sy:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Pick an attribute of Student. See its type and how it appears in the ER diagram and the tables.',
 inputs:[{id:'a',label:'Attribute',type:'select',options:['Roll_No','Name (First, Last)','Phone_Number','Date_of_Birth','Age','Average_Marks'],value:2}],
 compute:v=>{const T=[['simple, single-valued, key','k','one column, PRIMARY KEY','Roll_No INT PRIMARY KEY'],['composite','a','one column per part','First_Name, Last_Name columns'],['multi-valued','m','separate table','StudentPhone(Roll_No, Phone)'],['simple, single-valued','a','one column','DOB DATE'],['derived (from DOB)','d','not stored; computed in queries','SELECT ... TIMESTAMPDIFF(YEAR, DOB, CURDATE())'],['derived (from marks)','d','not stored; computed with AVG()','SELECT AVG(Marks) FROM Marks WHERE Roll_No=1']][v.a];
  const lab=['Roll_No','Name','Phone_Number','Date_of_Birth','Age','Average_Marks'][v.a];
  const nodes=[['e',200,110,'Student'],[T[1],520,110,lab]];if(v.a===1){nodes.push(['a',450,35,'First'],['a',620,35,'Last']);}
  const lines=[[0,1]];if(v.a===1)lines.push([2,1],[3,1]);
  return{svg:ER(nodes,lines,{h:160}),outs:[['Type',T[0],''],['In tables',T[2],''],['SQL',T[3],'']],note:['Key attributes are underlined.','Composite attributes branch into sub-ovals.','Multi-valued attributes are a double oval and need their own table.','Ordinary oval: one value per student.','Derived attributes are a dashed oval.','Derived attributes are a dashed oval.'][v.a]};}},
example:{title:'Storing a multi-valued attribute properly',
 html:`<p>Bad (one cell, two values):</p>${tb(['Roll_No','Name','Phones'],[[1,'Asha','98111, 22334']])}<p>Good (separate table for the multi-valued attribute):</p>${tb(['Roll_No','Name'],[[1,'Asha']])}${tb(['Roll_No','Phone'],[[1,'98111'],[1,'22334']])}<p>And Age is derived: store DOB = 2006-03-15, compute Age when needed. If you stored Age = 18, it would be wrong next year.</p>`},
compare:{title:'Multi-valued vs composite',intro:'Both look like "more than one thing".',
 items:[{label:'Composite',html:'<p>One value made of <mark class="d">several parts</mark> (city + state + PIN).</p>',effect:'split into sub-columns.'},
  {label:'Multi-valued',html:'<p><mark class="d">Several values</mark> of the same kind (two phones).</p>',effect:'separate table.'}],
 rule:'Composite = one thing with parts; multi-valued = many things of one kind.'},
quiz:[{q:'Address split into House_No, Street, City is a:',options:['composite attribute','multi-valued attribute','derived attribute','simple attribute'],answer:0,explain:'Sub-parts.',miss:{1:'Several values of one kind.',2:'Calculated.',3:'Cannot be split.'},hint:'Parts.'},
 {q:'Age calculated from Date_of_Birth is:',options:['derived','composite','multi-valued','key'],answer:0,explain:'Not stored.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Computed.'},
 {q:'An employee with several Skills has a:',options:['multi-valued attribute','single-valued attribute','derived attribute','simple key'],answer:0,explain:'Book example.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Many.'},
 {q:'How are multi-valued attributes usually stored?',options:['in a separate table','in one cell with commas','as derived values','they are not stored'],answer:0,explain:'Book.',miss:{1:'Breaks atomicity.',2:'No.',3:'No.'},hint:'Table.'},
 {q:'Roll_No is a:',options:['simple, single-valued key attribute','composite attribute','derived attribute','multi-valued attribute'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Unique and indivisible.'}],
exam:[{q:'Q. Explain the types of attributes with examples.',marks:'5 marks',a:'<p><b>Simple:</b> cannot be divided (Roll_No). <b>Composite:</b> divided into sub-parts (Address → House_No, Street, City; Name → First, Middle, Last). <b>Single-valued:</b> one value per entity (DOB). <b>Multi-valued:</b> many values (Phone numbers, Skills), stored in separate tables; double oval. <b>Derived:</b> calculated from others, not stored (Age from DOB, Average from marks); dashed oval. The key attribute (Roll_No) is underlined.</p>'}]});

L({id:'dbms:2.1.10',source:'Introduction to DBMS, Module II, 2.1.10',
core:`<b>Relationships</b> link data in one table to data in another, ensuring consistency and less redundancy. <b>Three types</b>: (1) <b>One-to-One (1:1)</b>: each row of A matches exactly one row of B and vice versa (each Customer has one Customer_Profile); useful when splitting a table for <b>security, modularity or performance</b> (confidential data kept apart). (2) <b>One-to-Many (1:N)</b>: one row of A links to many rows of B, but each B row to only one A row (a Customer places many Orders: Susan → Ord103, Ord104); the <b>most common</b>; implemented by a <b>foreign key in the child table</b> (Order) referring to the parent's primary key (Customer). (3) <b>Many-to-Many (M:N)</b>: rows on both sides relate to many on the other (a Student enrols in many Courses, a Course has many Students); needs a <b>junction (associative) table</b> holding foreign keys to both (Enrolment(1,101), (1,102), (2,101)).`,
terms:[['1:1','one row ↔ one row'],['1:N','one parent, many children'],['M:N','many ↔ many'],['Parent / child table','referenced / holds the foreign key'],['Junction table','table of FK pairs for M:N']],
analogy:{title:'people, phones and clubs',
 story:`<p>Each Indian citizen has one Aadhaar number and each Aadhaar belongs to one citizen (1:1). A mother can have several children, but each child has one birth mother (1:N). A student can join many college clubs and each club has many students (M:N); the club secretary keeps a separate membership register listing (student, club) pairs: that register is the junction table.</p>`,
 map:[['Citizen–Aadhaar','one-to-one'],['Mother–children','one-to-many'],['Students–clubs','many-to-many'],['Membership register','junction table'],['Child\'s record noting the mother','foreign key in the child']],
 limit:'whether a relationship is 1:N or M:N depends on the business rule, not on the nouns: some colleges allow only one club per student.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. One-to-one, one-to-many and many-to-many relationships, with real rows.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'One-to-one (1:1)'},
  {id:'L1',kind:'box',x:200,y:150,w:200,h:44,text:'Customer 1',size:15,fill:'#e4edf6'},
  {id:'L2',kind:'box',x:200,y:240,w:200,h:44,text:'Customer 2',size:15,fill:'#e4edf6'},
  {id:'L3',kind:'box',x:200,y:330,w:200,h:44,text:'',size:15,fill:'#e4edf6',o:0},
  {id:'R1',kind:'box',x:760,y:150,w:200,h:44,text:'Profile 1',size:15,fill:'#fdf3d8'},
  {id:'R2',kind:'box',x:760,y:240,w:200,h:44,text:'Profile 2',size:15,fill:'#fdf3d8'},
  {id:'R3',kind:'box',x:760,y:330,w:200,h:44,text:'',size:15,fill:'#fdf3d8',o:0},
  {id:'k1',kind:'line',pts:[[300,150],[660,150]],v:0},
  {id:'k2',kind:'line',pts:[[300,240],[660,240]],v:0},
  {id:'k6',kind:'line',pts:[[300,150],[660,240]],v:0},
  {id:'k7',kind:'line',pts:[[300,240],[660,330]],v:0},
  {id:'k4',kind:'line',pts:[[300,240],[660,150]],v:0},
  {id:'nt',kind:'text',x:480,y:430,size:15,o:0,text:''},
  {id:'jn',kind:'box',x:480,y:470,w:420,h:44,text:'Enrolment: (1,101) (1,102) (2,101)',size:14,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'<b>One-to-one</b>: each customer has exactly one profile, and each profile belongs to one customer. Useful for keeping confidential data in a separate table.',
   to:{k1:{v:1,d:.2},k2:{v:1,d:.4},nt:{o:1,text:'each row matches exactly one row on the other side',d:.7}}},
  {cap:'<b>One-to-many</b>: one customer places many orders, but each order belongs to one customer. The foreign key goes in the child table (Order). This is the most common type.',
   to:{title:{text:'One-to-many (1:N)'},L1:{text:'Susan'},L2:{text:'Raj'},R1:{text:'Ord103'},R2:{text:'Ord104'},R3:{o:1,text:'Ord105'},k1:{v:1},k2:{v:0},k6:{v:1,d:.3},k7:{v:1,d:.5},nt:{text:'Susan → Ord103 + Ord104 · Raj → Ord105'}}},
  {cap:'<b>Many-to-many</b>: a student takes many courses and a course has many students. It needs a <b>junction table</b> with foreign keys to both sides.',
   to:{title:{text:'Many-to-many (M:N)'},L1:{text:'Student 1'},L2:{text:'Student 2'},L3:{o:0},R1:{text:'Course 101'},R2:{text:'Course 102'},R3:{o:0},k1:{v:1},k6:{v:1},k7:{v:0},k4:{v:1,d:.3},nt:{text:'Student 1 → 101 + 102 · Student 2 → 101'},jn:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Pick a relationship type. See example data and where the link is stored.',
 inputs:[{id:'t',label:'Relationship',type:'select',options:['1:1 Customer – Customer_Profile','1:N Customer – Order','M:N Student – Course'],value:1}],
 compute:v=>{let html,where;
  if(v.t===0){html=tb(['Customer_ID','Name'],[[1,'Peter'],[2,'Susan McLain'],[3,'Rosales']])+tb(['Profile_ID','Customer_ID (FK, UNIQUE)'],[['Profile101',1],['Profile102',2],['Profile103',3]]);where='FK in either table, made UNIQUE';}
  else if(v.t===1){html=tb(['Customer_ID (PK)','Name'],[[1,'Peter'],[2,'Susan McLain'],[3,'Rosales'],[4,'Bob Jones']])+tb(['Order_ID','Customer_ID (FK)'],[['Ord102',1],['Ord103',2],['Ord104',2],['Ord105',3],['Ord107',3],['Ord108',4]],(ri,ci)=>ci===1?'#cfe0ea':null);where='FK in the child (Order) table';}
  else{html=tb(['Student_ID','Name'],[[1,'John'],[2,'Mary']])+tb(['Course_ID','Title'],[[101,'Database Systems'],[102,'Networking']])+tb(['Student_ID (FK)','Course_ID (FK)'],[[1,101],[1,102],[2,101]],()=>'#e9d6b0');where='separate junction table with two FKs';}
  return{svg:html,outs:[['Type',['One-to-one','One-to-many (most common)','Many-to-many'][v.t],''],['Link stored as',where,'']],note:['Used to split sensitive or rarely used columns into another table.','Each order has exactly one customer; a customer can have many orders.','Enrolment turns M:N into two 1:N relationships.'][v.t]};}},
example:{title:'The book\'s summary table',
 html:`${tb(['Type','Description','Example'],[['1:1','each record in one table relates to only one record in another','a customer and their customer profile'],['1:N','a single record relates to multiple records in another','a customer placing multiple orders'],['M:N','multiple records relate to multiple records','students enrolled in multiple courses']])}<pre>CREATE TABLE Enrolment (
  Student_ID INT REFERENCES Student(Student_ID),
  Course_ID  INT REFERENCES Course(Course_ID),
  PRIMARY KEY (Student_ID, Course_ID) );</pre>`},
compare:{title:'1:N vs M:N implementation',intro:'Where does the foreign key go?',
 items:[{label:'1:N',html:'<p>FK goes in the <mark class="d">"many" (child) table</mark>.</p>',effect:'Order.Customer_ID.'},
  {label:'M:N',html:'<p>FKs go in a <mark class="d">new junction table</mark>.</p>',effect:'Enrolment(Student_ID, Course_ID).'}],
 rule:'1:N: key in the child. M:N: a table in the middle.'},
quiz:[{q:'A Customer can place many Orders; each Order has one Customer. This is:',options:['1:N','1:1','M:N','N:1 only'],answer:0,explain:'Book.',miss:{1:'No.',2:'Orders have one customer.',3:'Seen from Customer it is 1:N.'},hint:'One customer.'},
 {q:'A many-to-many relationship is implemented using:',options:['a junction table','one foreign key in either table','a primary key only','a view'],answer:0,explain:'Book.',miss:{1:'Works for 1:N.',2:'No.',3:'No.'},hint:'Middle table.'},
 {q:'Which relationship is the most common?',options:['One-to-many','One-to-one','Many-to-many','None'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Parent-child.'},
 {q:'Why split a table into a 1:1 pair?',options:['security, modularity or performance','to create duplicates','to break keys','to avoid SQL'],answer:0,explain:'E.g. confidential data separately.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Confidential.'}],
exam:[{q:'Q. Explain the types of relationships with examples.',marks:'5 marks',a:'<p><b>One-to-one (1:1):</b> each record in A relates to exactly one in B and vice versa (Customer – Customer_Profile); used to split tables for security/performance.</p><p><b>One-to-many (1:N):</b> one record in A relates to many in B, each B to one A (Customer – Orders); FK in the child table; most common.</p><p><b>Many-to-many (M:N):</b> many records on both sides (Students – Courses); implemented with a junction table holding FKs to both, e.g. Enrolment(Student_ID, Course_ID).</p>'}]});

L({id:'dbms:2.1.11',source:'Introduction to DBMS, Module II, 2.1.11',
core:`<b>Role and structural constraints</b> are rules on relationships in an ER model, for integrity and correctness. <b>Role</b>: the part an entity plays in a relationship ("Teacher teaches Student": Teacher = Instructor, Student = Learner); roles distinguish an entity that takes part twice in the same relationship (<b>Employee as Manager and as Subordinate</b>: a recursive relationship). <b>Structural constraints</b> = <b>cardinality ratio</b> + <b>participation constraint</b>. <b>Cardinality ratio (mapping constraint)</b>: maximum number of entities associated through relationship R, written as numbers (1, M, N) above the lines: <b>1:1</b>, <b>1:N</b>, <b>N:1</b>, <b>M:N</b>. <b>Participation (existence dependency)</b>: <b>total</b> (mandatory: every instance takes part in at least one relationship, e.g. every student must enrol in a course; drawn with a <b>double line</b>) or <b>partial</b> (optional: some professors teach no course; <b>single line</b>). <b>Min-max notation (m, n)</b> on the line: m = minimum, n = maximum participations; <b>m = 0 → partial</b>, <b>m ≥ 1 → total</b>. A library book may or may not be borrowed by a member: partial.`,
terms:[['Role','part an entity plays (Instructor, Learner)'],['Recursive relationship','entity related to itself (Manager–Subordinate)'],['Cardinality ratio','max association: 1:1, 1:N, N:1, M:N'],['Total participation','every instance must take part; double line'],['Partial participation','some take part; single line'],['(min, max)','min 0 = partial, min ≥ 1 = total']],
analogy:{title:'students, hostel rooms and the mess',
 story:`<p>Rule: every hosteller must be given a room (total participation of Hosteller in "Allotted"), but some rooms stay empty (partial participation of Room). One room holds up to 3 students and each student has 1 room (cardinality 1:N). In the mess committee, one student is "Head" and others are "Members" of the same Student entity: roles tell them apart.</p>`,
 map:[['Every hosteller must get a room','total participation (double line)'],['Some rooms empty','partial participation (single line)'],['Room holds up to 3, student has 1','cardinality ratio 1:N'],['(1,1) for student, (0,3) for room','min-max notation'],['Head vs member','roles in a recursive relationship']],
 limit:'min-max numbers sit next to the entity whose participation they describe; different textbooks place them differently, so label clearly in exams.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Roles, cardinality ratio, and total vs partial participation in an ER diagram.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Roles in a relationship'},
  {id:'t',kind:'box',x:200,y:200,w:170,h:56,text:'Teacher',size:17,fill:'#e4edf6'},
  {id:'r',kind:'box',x:480,y:200,w:150,h:56,text:'teaches',size:16,fill:'#fdf3d8'},
  {id:'s',kind:'box',x:760,y:200,w:170,h:56,text:'Student',size:17,fill:'#e4edf6'},
  {id:'l1',kind:'line',pts:[[285,200],[405,200]],v:1},
  {id:'l2',kind:'line',pts:[[555,200],[675,200]],v:1},
  {id:'ro1',kind:'text',x:200,y:250,size:14,o:0,text:'role: Instructor'},
  {id:'ro2',kind:'text',x:760,y:250,size:14,o:0,text:'role: Learner'},
  {id:'rc',kind:'text',x:480,y:310,size:14,o:0,text:'recursive: Employee manages Employee (Manager vs Subordinate)'},
  {id:'c1',kind:'text',x:345,y:180,size:18,o:0,text:'1'},
  {id:'c2',kind:'text',x:615,y:180,size:18,o:0,text:'N'},
  {id:'cr',kind:'text',x:480,y:310,size:15,o:0,text:'cardinality ratio: 1:1 · 1:N · N:1 · M:N'},
  {id:'p1',kind:'box',x:250,y:400,w:380,h:70,text:'Total (double line)',sub:'every student must enrol · min ≥ 1',size:15,fill:'#eaf2e6',o:0},
  {id:'p2',kind:'box',x:710,y:400,w:380,h:70,text:'Partial (single line)',sub:'some professors teach nothing · min = 0',size:15,fill:'#f3eadb',o:0},
  {id:'mm',kind:'text',x:480,y:470,size:14,o:0,text:'min-max (m, n) on the line: m = 0 partial, m ≥ 1 total'}
 ],
 steps:[
  {cap:'A <b>role</b> is the part an entity plays: in "Teacher teaches Student" the teacher is the instructor and the student the learner.',to:{ro1:{o:1,d:.2},ro2:{o:1,d:.4}}},
  {cap:'Roles matter most in a <b>recursive</b> relationship, where the same entity appears twice: an employee manages other employees.',to:{rc:{o:1,d:.2}}},
  {cap:'<b>Cardinality ratio</b> is the maximum number of entities linked: one teacher teaches many students (1:N).',
   to:{title:{text:'Structural constraints'},ro1:{o:0},ro2:{o:0},rc:{o:0},c1:{o:1,d:.2},c2:{o:1,d:.4},cr:{o:1,d:.7}}},
  {cap:'<b>Participation</b> is the minimum: <b>total</b> means every entity must take part (double line), <b>partial</b> means some may not (single line).',
   to:{p1:{o:1,d:.2},p2:{o:1,d:.5},mm:{o:1,d:.9}}}
 ]},
tryit:{sim:'model',intro:'Set the rules for Student – Enrols – Course, then check a sample of data against them.',
 inputs:[{id:'sp',label:'Every student must enrol (Student total)',type:'toggle',value:true},{id:'cp',label:'Every course must have a student (Course total)',type:'toggle',value:false},{id:'card',label:'Cardinality',type:'select',options:['1:1','1:N (student 1, course many)','N:1 (student many, course 1)','M:N'],value:3}],
 compute:v=>{const enr=[['Asha','DBMS'],['Asha','Java'],['Bilal','DBMS']];const students=['Asha','Bilal','Chitra'],courses=['DBMS','Java','Stats'];
  const sc=s=>enr.filter(e=>e[0]===s).length,cc=c=>enr.filter(e=>e[1]===c).length;const errs=[];
  if(v.sp)students.forEach(s=>{if(!sc(s))errs.push(s+' has no course (total participation)');});
  if(v.cp)courses.forEach(c=>{if(!cc(c))errs.push(c+' has no student (total participation)');});
  const maxS=[1,1,99,99][v.card],maxC=[1,99,1,99][v.card];
  students.forEach(s=>{if(sc(s)>maxS)errs.push(s+' enrols '+sc(s)+' times (max '+maxS+')');});courses.forEach(c=>{if(cc(c)>maxC)errs.push(c+' has '+cc(c)+' students (max '+maxC+')');});
  const mm=(t,mx)=>'('+(t?1:0)+','+(mx===1?1:'N')+')';
  const er=ER([['e',140,80,'Student'],['r',380,80,'Enrols'],['e',620,80,'Course']],[[0,1,mm(v.sp,maxS),v.sp],[1,2,mm(v.cp,maxC),v.cp]],{h:130});
  return{svg:er+tb(['Student','Course'],enr),outs:[['Student (min,max)',mm(v.sp,maxS),''],['Course (min,max)',mm(v.cp,maxC),''],['Data valid?',errs.length?'no':'yes',''],['Problems',errs.join('; ')||'none','']],note:'Double line = total participation. Chitra (no course) and Stats (no student) are the test cases.'};}},
example:{title:'Roles in a recursive relationship',
 html:`${ER([['e',200,120,'Employee'],['r',560,120,'Supervises'],['x',380,45,''],['x',380,195,'']],[[0,2,'Manager (1)'],[2,1],[0,3,'Subordinate (N)'],[3,1]],{h:220})}${tb(['Emp_ID','Name','Manager_ID'],[[1,'Ravi','NULL'],[2,'Sara',1],[3,'Tom',1]])}<p>Employee appears twice in Supervises, so roles name each side: Ravi is a <b>Manager</b>, Sara and Tom are <b>Subordinates</b>. Each subordinate has one manager, a manager many subordinates (1:N). Ravi has no manager, so participation in the Subordinate role is partial.</p><p><i>Book note:</i> it writes "Many-to-many (N:N)"; the usual notation is <b>M:N</b>, because the two "many" numbers need not be equal.</p>`},
compare:{title:'Total vs partial participation',intro:'The second half of structural constraints.',
 items:[{label:'Total',html:'<p><mark class="d">Every</mark> instance must take part; min ≥ 1; <mark class="d">double line</mark>.</p>',effect:'every student enrols in at least one course.'},
  {label:'Partial',html:'<p><mark class="d">Some</mark> instances take part; min = 0; <mark class="d">single line</mark>.</p>',effect:'some professors teach nothing.'}],
 rule:'Must = total (double); may = partial (single).'},
quiz:[{q:'In min-max notation, (0, N) means the entity\'s participation is:',options:['partial','total','one-to-one','derived'],answer:0,explain:'Min 0.',miss:{1:'Needs min ≥ 1.',2:'No.',3:'No.'},hint:'Zero.'},
 {q:'Cardinality ratio and participation constraint together are called:',options:['structural constraints','role constraints','domain constraints','key constraints'],answer:0,explain:'Book.',miss:{1:'Roles name parts.',2:'No.',3:'No.'},hint:'Structure.'},
 {q:'Total participation is drawn with a:',options:['double line','dashed line','single line','arrow'],answer:0,explain:'Standard ER notation.',miss:{1:'Derived attribute oval.',2:'Partial.',3:'No.'},hint:'Two lines.'},
 {q:'An Employee who is both Manager and Subordinate in one relationship needs:',options:['roles','a weak entity','a derived attribute','a junction table only'],answer:0,explain:'Roles distinguish the two sides.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Parts played.'},
 {q:'If every student must enrol in at least one course, Student\'s participation is:',options:['total','partial','zero','optional'],answer:0,explain:'Book example.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Every.'}],
exam:[{q:'Q. Explain role and structural constraints in the ER model.',marks:'5 marks',a:'<p><b>Role:</b> the part an entity plays in a relationship (Teacher = Instructor, Student = Learner); needed when an entity takes part twice (Employee as Manager and Subordinate).</p><p><b>Structural constraints</b> = cardinality ratio + participation.</p><p><b>Cardinality ratio:</b> maximum number of entities associated: 1:1, 1:N, N:1, M:N.</p><p><b>Participation:</b> total (every instance participates; double line; e.g. every student enrols) or partial (only some; single line; some professors teach no course).</p><p><b>Min-max (m, n):</b> m = 0 partial, m ≥ 1 total; n = maximum.</p>'}]});
})();
(function(){
const tb=window.dTb,ER=window.dER;
const hier=(sup,subs,sym,o)=>{o=o||{};const n=[['e',380,95,sup],['ci',380,170,sym||'d']];const l=[[0,1,'',o.total]];const k=subs.length;subs.forEach((s,i)=>{const x=k===1?380:120+i*(520/(k-1));n.push(['e',x,265,s]);l.push([1,n.length-1,'⊂']);});(o.attrs||[]).forEach(a=>{n.push(['a',a[1],a[3]===0?30:a[2]+50,a[0]]);l.push([a[3],n.length-1]);});return ER(n,l,{h:(o.h||260)+50,hi:o.hi});};
window.dHier=hier;
L({id:'dbms:2.2.1',source:'Introduction to DBMS, Module II, Unit 2.2 introduction + 2.2.1',
core:`<b>Unit idea:</b> the <b>Enhanced Entity-Relationship (EER) model</b> extends the ER model to represent more complex real-world data. The basic ER model shows entities, attributes and relationships, but cannot express <b>inheritance, categorisation</b> and related constraints; EER adds these semantic concepts.<br><b>2.2.1:</b> EER diagrams look like ER diagrams plus: <b>subclasses and superclasses</b>, <b>specialisation and generalisation</b>, and <b>union/category</b> (the book groups <b>aggregation</b> here too). <b>Definition</b>: a diagram technique for advanced relationships: <b>inheritance, classification hierarchies and aggregation</b>. In simple terms it adds real-world <b>hierarchy</b> (parent-child, super-sub class), shared relationships and complex associations/constraints. <b>Example</b>: in a university, <b>Person</b> can be divided into <b>Student</b> and <b>Teacher</b> (specialisation), and Student and Teacher can be combined into Person (generalisation). <b>Purpose</b>: represent complex real data accurately, show inheritance and shared features, and <b>bridge conceptual design and object-oriented databases</b>.`,
terms:[['EER model','ER model + inheritance, specialisation, categories'],['Superclass','general entity (Person)'],['Subclass','specific entity (Student)'],['Specialisation','divide general → specific'],['Generalisation','combine specific → general'],['Category / union','subclass of several different superclasses']],
analogy:{title:'family surname and individual names',
 story:`<p>Everyone in the Sharma family shares the surname, address and family doctor (superclass features). Each person also has their own things: Riya has a school, her father has an office (subclass features). An ER diagram can only list each person separately and repeat the shared details; an EER diagram draws the family once and shows each member branching from it, inheriting the shared details automatically.</p>`,
 map:[['Sharma family','superclass (Person)'],['Riya, her father','subclasses (Student, Teacher)'],['Shared surname, address','inherited attributes'],['Riya\'s school','subclass-only attribute'],['Branching family chart','EER hierarchy']],
 limit:'real families do not need constraints like "disjoint"; EER adds such rules (2.2.5).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Why plain ER is not enough, and what the Enhanced ER (EER) model adds.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'ER is not always enough'},
  {id:'p',kind:'box',x:480,y:140,w:200,h:56,text:'Person',sub:'Name · Age · Address',size:17,fill:'#e4edf6'},
  {id:'s',kind:'box',x:280,y:330,w:200,h:56,text:'Student',sub:'+ Roll_No · Course',size:17,fill:'#fdf3d8',o:0},
  {id:'t',kind:'box',x:680,y:330,w:200,h:56,text:'Teacher',sub:'+ Emp_ID · Subject',size:17,fill:'#fdf3d8',o:0},
  {id:'l1',kind:'line',pts:[[480,170],[280,300]],v:0},
  {id:'l2',kind:'line',pts:[[480,170],[680,300]],v:0},
  {id:'dn',kind:'flow',x0:860,y0:140,x1:860,y1:330,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'dnt',kind:'text',x:860,y:100,size:14,o:0,text:'specialisation ↓'},
  {id:'up',kind:'flow',x0:100,y0:330,x1:100,y1:140,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'upt',kind:'text',x:100,y:100,size:14,o:0,text:'↑ generalisation'},
  {id:'ad',kind:'text',x:480,y:440,size:15,o:0,text:'EER adds: superclass / subclass · specialisation · generalisation · union (category) · aggregation'}
 ],
 steps:[
  {cap:'A plain ER diagram shows entities, attributes and relationships. But it cannot show that a Student and a Teacher are both kinds of <b>Person</b>.',to:{s:{o:1,d:.3},t:{o:1,d:.5}}},
  {cap:'The <b>Enhanced ER (EER)</b> model adds hierarchy: Person is the <b>superclass</b>, Student and Teacher are <b>subclasses</b> that inherit Person\'s attributes.',to:{l1:{v:1,d:.2},l2:{v:1,d:.4}}},
  {cap:'Splitting Person into Student and Teacher is <b>specialisation</b>; combining them into Person is <b>generalisation</b>. EER also adds union types and aggregation.',
   to:{dn:{o:1,d:.2},dnt:{o:1,d:.2},up:{o:1,d:.7},upt:{o:1,d:.7},ad:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Draw a university hierarchy. Choose the view: plain ER (repeated attributes) or EER (shared superclass).',
 inputs:[{id:'v',label:'Model',type:'select',options:['Basic ER','EER'],value:1}],
 compute:v=>{if(v.v===0){const svg=ER([['e',200,120,'Student'],['e',560,120,'Teacher'],['a',90,40,'Name'],['a',200,40,'Age'],['a',310,40,'Roll_No'],['a',450,40,'Name'],['a',560,40,'Age'],['a',670,40,'Subject']],[[2,0],[3,0],[4,0],[5,1],[6,1],[7,1]],{h:170,hi:[2,3,5,6]});return{svg,outs:[['Attributes drawn',6,''],['Repeated (Name, Age)',4,'']],note:'Name and Age appear twice: no way to say both are "persons".'};}
  return{svg:hier('Person',['Student','Teacher'],'d',{attrs:[['Name',180,40,0],['Age',580,40,0],['Roll_No',120,295,2],['Subject',640,295,3]],h:330}),outs:[['Attributes drawn',4,''],['Repeated','none (inherited)','']],note:'Student and Teacher inherit Name and Age from Person and add their own.'};}},
example:{title:'Where EER helps: a hospital',
 html:`${hier('Staff',['Doctor','Nurse','Technician'],'d',{attrs:[['Staff_ID',250,40,0],['Name',510,40,0]],h:270})}<p>All staff share Staff_ID and Name; Doctor adds Specialisation, Nurse adds Ward, Technician adds Lab. EER shows this in one picture; plain ER would repeat Staff_ID and Name three times.</p>`},
compare:{title:'ER vs EER',intro:'EER is ER plus extra concepts.',
 items:[{label:'ER',html:'<p>Entities, attributes, <mark class="d">relationships</mark>.</p>',effect:'no inheritance or hierarchy.'},
  {label:'EER',html:'<p>Adds <mark class="d">super/subclasses, specialisation, generalisation, categories</mark>.</p>',effect:'models complex real-world data, links to OO databases.'}],
 rule:'EER = ER + inheritance.'},
quiz:[{q:'What does the EER model add to the ER model?',options:['inheritance, specialisation, generalisation, categories','primary keys','SQL syntax','physical storage'],answer:0,explain:'Book.',miss:{1:'ER already has keys.',2:'No.',3:'No.'},hint:'Hierarchy.'},
 {q:'Dividing Person into Student and Teacher is:',options:['specialisation','generalisation','aggregation','normalisation'],answer:0,explain:'Top-down.',miss:{1:'Opposite.',2:'No.',3:'No.'},hint:'Divide.'},
 {q:'EER helps bridge conceptual design and:',options:['object-oriented databases','file systems','spreadsheets','networks'],answer:0,explain:'Book purpose.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Inheritance.'}],
exam:[{q:'Q. What is the EER model? Explain its concepts.',marks:'5 marks',a:'<p>The <b>Enhanced ER model</b> extends the ER model to represent complex real-world data, adding inheritance, classification hierarchies and aggregation.</p><p><b>Concepts:</b> superclasses and subclasses; specialisation (top-down: Person → Student, Teacher) and generalisation (bottom-up: Student, Teacher → Person); union/category; inheritance of attributes and relationships.</p><p><b>Purpose:</b> accurate modelling, showing shared characteristics, bridging conceptual design and object-oriented databases.</p>'}]});

L({id:'dbms:2.2.2',source:'Introduction to DBMS, Module II, 2.2.2',
core:`Subclasses, superclasses and inheritance model <b>hierarchies</b> where entity types share common properties but also have unique ones; drawn with a special symbol such as a <b>circle or triangle</b>. <b>Subclass</b>: a <b>subset</b> of a superclass's entities with specific characteristics; inherits <b>all properties and relationships</b> of the superclass and adds its own (GraduateStudent and UndergraduateStudent under Student inherit Name, Roll_No, Age; add Thesis_Title or Year_of_Study). <b>Superclass</b>: the generalised parent/base entity type defining common attributes (Vehicle → Car, Truck, Motorcycle share Speed, Colour, Fuel_Type; subclasses add Number_of_Wheels or Load_Capacity). <b>Inheritance</b>: a subclass automatically acquires the superclass's attributes and relationships; supports generalisation and specialisation. Key points: <b>reusability</b>, <b>data abstraction</b> (detail hidden at higher levels), <b>hierarchical classification</b>. Example: Person(Name, Age, Gender) → Student (+Roll_No), Teacher (+Subject_Taught).`,
terms:[['Superclass','general parent entity type'],['Subclass','subset with extra attributes'],['Inheritance','subclass gets superclass attributes + relationships'],['Reusability','define common attributes once'],['Data abstraction','details hidden at higher levels']],
analogy:{title:'vehicles in a showroom',
 story:`<p>Every vehicle in the showroom has a colour, a top speed and a fuel type (superclass Vehicle). Cars also have a number of doors; trucks have a load capacity; motorcycles have a kick-start or not (subclass extras). A salesperson describing "any vehicle" talks only about colour and speed (abstraction); describing a truck, they talk about everything a vehicle has PLUS load capacity (inheritance).</p>`,
 map:[['Vehicle','superclass'],['Car, Truck, Motorcycle','subclasses'],['Colour, speed, fuel','inherited attributes'],['Load capacity','subclass-specific attribute'],['Talking about "any vehicle"','abstraction at the higher level']],
 limit:'an entity in a subclass is the SAME real object as in the superclass, not a copy.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Superclasses, subclasses and inheritance, shown with a Vehicle hierarchy.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Superclass and subclasses'},
  {id:'v',kind:'box',x:480,y:130,w:300,h:70,text:'Vehicle (superclass)',sub:'Speed · Colour · Fuel_Type',size:17,fill:'#e4edf6'},
  {id:'c',kind:'box',x:190,y:340,w:220,h:90,text:'Car',sub:'Speed · Colour · Fuel_Type',size:17,fill:'#fdf3d8',o:0},
  {id:'tr',kind:'box',x:480,y:340,w:220,h:90,text:'Truck',sub:'Speed · Colour · Fuel_Type',size:17,fill:'#fdf3d8',o:0},
  {id:'m',kind:'box',x:770,y:340,w:220,h:90,text:'Motorcycle',sub:'Speed · Colour · Fuel_Type',size:17,fill:'#fdf3d8',o:0},
  {id:'l1',kind:'line',pts:[[480,165],[190,295]],v:0},
  {id:'l2',kind:'line',pts:[[480,165],[480,295]],v:0},
  {id:'l3',kind:'line',pts:[[480,165],[770,295]],v:0},
  {id:'i1',kind:'flow',x0:430,y0:170,x1:220,y1:300,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'i2',kind:'flow',x0:480,y0:170,x1:480,y1:300,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'i3',kind:'flow',x0:530,y0:170,x1:740,y1:300,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'it',kind:'text',x:480,y:450,size:15,o:0,text:'inheritance: reuse · abstraction · hierarchy'}
 ],
 steps:[
  {cap:'A <b>superclass</b> is the general parent entity. Vehicle defines what every vehicle has: speed, colour and fuel type.',to:{}},
  {cap:'<b>Subclasses</b> are subsets with something special: Car, Truck and Motorcycle.',to:{l1:{v:1,d:.1},l2:{v:1,d:.2},l3:{v:1,d:.3},c:{o:1,d:.5},tr:{o:1,d:.6},m:{o:1,d:.7}}},
  {cap:'Through <b>inheritance</b> each subclass automatically gets all the superclass\'s attributes and relationships...',to:{i1:{o:1,d:.1},i2:{o:1,d:.1},i3:{o:1,d:.1}}},
  {cap:'...and adds its own: wheels for a car, load capacity for a truck. Common data is defined once and reused.',
   to:{i1:{o:0},i2:{o:0},i3:{o:0},c:{sub:'+ Number_of_Wheels'},tr:{sub:'+ Load_Capacity'},m:{sub:'+ Engine_CC'},it:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Pick a subclass. See every attribute it has: inherited (blue) and its own (yellow).',
 inputs:[{id:'s',label:'Entity',type:'select',options:['Student (superclass)','GraduateStudent','UndergraduateStudent'],value:1}],
 compute:v=>{const base=['Name','Roll_No','Age'];const own=[[],['Thesis_Title'],['Year_of_Study']][v.s];const cols=base.concat(own);
  const row=[['Asha',101,19],['Bilal',202,24,'Query optimisation'],['Chitra',303,19,2]][v.s];
  return{svg:tb(cols,[row],(ri,ci)=>ci<3?'#cfe0ea':'#e9d6b0'),outs:[['Inherited attributes',v.s?base.join(', '):'(it is the superclass)',''],['Own attributes',own.join(', ')||'none','']],note:'A subclass has everything its superclass has, plus its own extras.'};}},
example:{title:'Person → Student, Teacher',
 html:`${hier('Person',['Student','Teacher'],'o',{attrs:[['Name',170,40,0],['Age',300,40,0],['Gender',590,40,0],['Roll_No',120,295,2],['Subject_Taught',640,295,3]],h:330})}<p>Student = Name, Age, Gender (inherited) + Roll_No. Teacher = Name, Age, Gender + Subject_Taught. The ⊂ mark on each line means "is a subset of".</p>`},
compare:{title:'Superclass vs subclass',intro:'Two ends of one hierarchy.',
 items:[{label:'Superclass',html:'<p><mark class="d">General</mark>; defines common attributes.</p>',effect:'Vehicle, Person, Student.'},
  {label:'Subclass',html:'<p><mark class="d">Specific subset</mark>; inherits all + adds own.</p>',effect:'Truck, Teacher, GraduateStudent.'}],
 rule:'Superclass shares; subclass inherits and adds.'},
quiz:[{q:'A subclass inherits from its superclass:',options:['all attributes and relationships','only the key','nothing','only relationships'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Everything.'},
 {q:'Load_Capacity in a Vehicle hierarchy belongs to:',options:['the Truck subclass','the Vehicle superclass','every vehicle','Motorcycle'],answer:0,explain:'Specific attribute.',miss:{1:'Only common ones.',2:'No.',3:'No.'},hint:'Specific.'},
 {q:'Which benefit of inheritance means common attributes are defined once?',options:['reusability','redundancy','fragmentation','aggregation'],answer:0,explain:'Book.',miss:{1:'Opposite.',2:'No.',3:'No.'},hint:'Reuse.'}],
exam:[{q:'Q. Explain superclass, subclass and inheritance with examples.',marks:'5 marks',a:'<p><b>Superclass:</b> generalised entity type defining common attributes (Vehicle: Speed, Colour, Fuel_Type). <b>Subclass:</b> subset of the superclass that inherits all its attributes and relationships and adds its own (Truck: Load_Capacity; GraduateStudent: Thesis_Title). <b>Inheritance:</b> the subclass automatically acquires superclass properties; gives reusability, data abstraction and hierarchical classification. Example: Person(Name, Age, Gender) → Student(+Roll_No), Teacher(+Subject_Taught).</p>'}]});

L({id:'dbms:2.2.3',source:'Introduction to DBMS, Module II, 2.2.3',
core:`<b>Generalisation</b> combines <b>two or more lower-level entities with common attributes</b> into <b>one higher-level entity</b>, removing redundancy and highlighting shared features. Key points: <b>bottom-up approach</b>; <b>opposite of specialisation</b>; defines a <b>common entity type</b> from merged common properties; <b>minimises differences</b> by focusing on shared features. <b>Example</b>: Tiger, Lion and Elephant share Species, Habitat and Diet → generalised into <b>Animal</b>; the three are lower-level entities, Animal the higher-level entity. <b>Advantages</b>: eliminates redundancy, simplifies structure, clearer representation, supports inheritance.`,
terms:[['Generalisation','specific entities → one general entity'],['Bottom-up','start from specific, move up'],['Lower-level entity','Tiger, Lion, Elephant'],['Higher-level entity','Animal']],
analogy:{title:'sorting fruits into a basket label',
 story:`<p>You have separate lists for mangoes, apples and bananas, each with "price per kg", "season" and "colour". You notice all three share these columns, so you make one list called Fruit with those columns, and keep only the special bits (mango variety, apple origin) separately. You went from specific to general: bottom-up.</p>`,
 map:[['Mango, apple, banana lists','lower-level entities'],['Shared columns','common attributes'],['One Fruit list','higher-level (generalised) entity'],['Starting from specific items','bottom-up']],
 limit:'you only generalise if the entities really share attributes; "Tiger" and "Invoice" should not be merged.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Generalisation: merging Tiger, Lion and Elephant into Animal, from the bottom up.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Generalisation (bottom-up)'},
  {id:'t',kind:'box',x:190,y:360,w:220,h:80,text:'Tiger',sub:'Species · Habitat · Diet',size:17,fill:'#fdf3d8'},
  {id:'l',kind:'box',x:480,y:360,w:220,h:80,text:'Lion',sub:'Species · Habitat · Diet',size:17,fill:'#fdf3d8'},
  {id:'e',kind:'box',x:770,y:360,w:220,h:80,text:'Elephant',sub:'Species · Habitat · Diet',size:17,fill:'#fdf3d8'},
  {id:'a',kind:'box',x:480,y:140,w:300,h:80,text:'Animal',sub:'Species · Habitat · Diet',size:18,fill:'#e4edf6',o:0,s:.6},
  {id:'f1',kind:'flow',x0:220,y0:315,x1:430,y1:185,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'f2',kind:'flow',x0:480,y0:315,x1:480,y1:185,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'f3',kind:'flow',x0:740,y0:315,x1:530,y1:185,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'hl',kind:'text',x:480,y:470,size:15,o:0,text:'same three attributes repeated three times'},
  {id:'ad',kind:'text',x:480,y:470,size:15,o:0,text:'removes redundancy · simpler structure · supports inheritance · opposite of specialisation'}
 ],
 steps:[
  {cap:'Three lower-level entities, Tiger, Lion and Elephant, all store Species, Habitat and Diet.',to:{hl:{o:1,d:.4}}},
  {cap:'<b>Generalisation</b> pulls the shared attributes up into one higher-level entity, <b>Animal</b>. It works <b>bottom-up</b>.',
   to:{hl:{o:0},f1:{o:1,d:.1},f2:{o:1,d:.1},f3:{o:1,d:.1},a:{o:1,s:1,d:.6}}},
  {cap:'The common part is now stored once. This removes redundancy and makes the structure clearer. It is the opposite of specialisation.',
   to:{f1:{o:0},f2:{o:0},f3:{o:0},t:{sub:'inherits from Animal'},l:{sub:'inherits from Animal'},e:{sub:'inherits from Animal'},ad:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Tick the attributes each entity has. Generalisation moves the common ones up.',
 inputs:[{id:'c',label:'Entities to generalise',type:'select',options:['Car, Truck','Savings, Current account','Tiger, Lion, Elephant'],value:0}],
 compute:v=>{const D=[[['Car',['Reg_No','Colour','Seats']],['Truck',['Reg_No','Colour','Load_Capacity']]],[['Savings',['Acc_No','Balance','Interest_Rate']],['Current',['Acc_No','Balance','Overdraft_Limit']]],[['Tiger',['Species','Habitat','Diet','Stripes']],['Lion',['Species','Habitat','Diet','Mane']],['Elephant',['Species','Habitat','Diet','Trunk_Length']]]][v.c];
  const common=D[0][1].filter(a=>D.every(d=>d[1].includes(a)));const gen=['Vehicle','Account','Animal'][v.c];
  const svg=hier(gen,D.map(d=>d[0]),'d',{h:240})+tb(['Entity','Keeps only'],D.map(d=>[d[0],d[1].filter(a=>!common.includes(a)).join(', ')]));
  return{svg,outs:[['General entity',gen,''],['Moved up (common)',common.join(', '),''],['Repeated attributes removed',common.length*(D.length-1),'']],note:'Bottom-up: specific entities → one general entity.'};}},
example:{title:'Bank accounts',
 html:`<p>Before: Savings(Acc_No, Balance, Interest_Rate) and Current(Acc_No, Balance, Overdraft_Limit).</p><p>After generalisation:</p>${hier('Account',['Savings','Current'],'d',{attrs:[['Acc_No',250,40,0],['Balance',510,40,0],['Interest_Rate',200,295,2],['Overdraft_Limit',560,295,3]],h:330})}`},
compare:{title:'Generalisation vs specialisation',intro:'Same hierarchy, opposite direction.',
 items:[{label:'Generalisation',html:'<p><mark class="d">Bottom-up</mark>: specific → general.</p>',effect:'Tiger, Lion, Elephant → Animal.'},
  {label:'Specialisation',html:'<p><mark class="d">Top-down</mark>: general → specific.</p>',effect:'Employee → Developer, Tester.'}],
 rule:'Up = generalise; down = specialise.'},
quiz:[{q:'Generalisation follows which approach?',options:['bottom-up','top-down','left-right','random'],answer:0,explain:'Book.',miss:{1:'Specialisation.',2:'No.',3:'No.'},hint:'Up.'},
 {q:'Tiger, Lion and Elephant combined into Animal is:',options:['generalisation','specialisation','aggregation','category'],answer:0,explain:'Book example.',miss:{1:'Opposite.',2:'No.',3:'No.'},hint:'Combine.'},
 {q:'A main advantage of generalisation is:',options:['eliminates redundancy','adds duplicate attributes','removes keys','needs no attributes'],answer:0,explain:'Shared attributes stored once.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Once.'}],
exam:[{q:'Q. Explain generalisation with an example.',marks:'3 marks',a:'<p><b>Generalisation</b> is a bottom-up process that combines two or more lower-level entities with common attributes into a single higher-level entity. Example: Tiger, Lion and Elephant share Species, Habitat, Diet → generalised to Animal. It is the opposite of specialisation. Advantages: removes redundancy, simplifies structure, clarity, supports inheritance.</p>'}]});

L({id:'dbms:2.2.4',source:'Introduction to DBMS, Module II, 2.2.4',
core:`<b>Specialisation</b> is a <b>top-down</b> approach that divides a high-level entity into two or more sub-entities based on unique characteristics or roles, capturing differences among members. It creates a <b>superclass-subclass hierarchy</b>. Example: <b>Employee</b> (superclass) → <b>Developer, Tester</b> (subclasses). The book adds two related concepts here. <b>Category (union)</b>: a subclass related to <b>more than one superclass</b>; e.g. in vehicle registration, <b>Owner</b> is a union of <b>Person, Bank, Company</b>; an Owner instance must belong to <b>at least one</b> of them. <b>Aggregation</b>: a <b>relationship between relationships</b> or whole-part relationship; it <b>treats a relationship as an entity</b>: the College-offers-Course relationship acts as an entity that is related to Student.`,
terms:[['Specialisation','general entity → specific sub-entities'],['Top-down','start general, move down'],['Category (union)','subclass of several different superclasses'],['Aggregation','a relationship treated as an entity']],
analogy:{title:'job roles in a software company',
 story:`<p>HR first records everyone as "Employee". Later the company notices developers need a programming language field and testers need a test tool field, so it splits Employee into Developer and Tester: specialisation (top-down). A car's "owner" on the RC book can be a person, a bank or a company: a category. And "Amity offers BCA" is itself a thing a student can enrol in: aggregation.</p>`,
 map:[['Employee','superclass'],['Developer, Tester','specialised subclasses'],['RC book owner: person/bank/company','category (union)'],['"College offers Course" + Student','aggregation']],
 limit:'specialise only when subgroups really have different attributes or relationships.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Specialisation from the top down, then category (union) and aggregation.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Specialisation (top-down)'},
  {id:'em',kind:'box',x:480,y:140,w:280,h:70,text:'Employee',sub:'Emp_ID · Name · Salary',size:18,fill:'#e4edf6'},
  {id:'d',kind:'box',x:300,y:350,w:240,h:70,text:'Developer',sub:'+ Language',size:17,fill:'#fdf3d8',o:0,s:.6},
  {id:'t',kind:'box',x:660,y:350,w:240,h:70,text:'Tester',sub:'+ Test_Tool',size:17,fill:'#fdf3d8',o:0,s:.6},
  {id:'f1',kind:'flow',x0:440,y0:180,x1:320,y1:310,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'f2',kind:'flow',x0:520,y0:180,x1:640,y1:310,art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'u1',kind:'box',x:200,y:140,w:170,h:50,text:'Person',size:15,fill:'#e4edf6',o:0},
  {id:'u2',kind:'box',x:480,y:140,w:170,h:50,text:'Bank',size:15,fill:'#e4edf6',o:0},
  {id:'u3',kind:'box',x:760,y:140,w:170,h:50,text:'Company',size:15,fill:'#e4edf6',o:0},
  {id:'ow',kind:'box',x:480,y:340,w:200,h:60,text:'Owner',sub:'a category (union)',size:17,fill:'#eaf2e6',o:0},
  {id:'gl1',kind:'line',pts:[[200,165],[440,312]],v:0},
  {id:'gl2',kind:'line',pts:[[480,165],[480,310]],v:0},
  {id:'gl3',kind:'line',pts:[[760,165],[520,312]],v:0},
  {id:'g1',kind:'flow',x0:200,y0:170,x1:440,y1:310,art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'g2',kind:'flow',x0:480,y0:170,x1:480,y1:310,art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'g3',kind:'flow',x0:760,y0:170,x1:520,y1:310,art:'dot',n:1,period:1.4,arc:0,o:0},
  {id:'ag',kind:'text',x:480,y:450,size:14,o:0,text:'aggregation: the relationship "College offers Course" is treated as an entity linked to Student'}
 ],
 steps:[
  {cap:'<b>Specialisation</b> starts from one high-level entity and splits it by role. Employee becomes <b>Developer</b> and <b>Tester</b>. It works <b>top-down</b>.',
   to:{f1:{o:1,d:.1},f2:{o:1,d:.1},d:{o:1,s:1,d:.5},t:{o:1,s:1,d:.7}}},
  {cap:'A <b>category</b> (union) is a subclass with more than one superclass: a vehicle\'s Owner can be a Person, a Bank or a Company.',
   to:{title:{text:'Category (union)'},em:{o:0},d:{o:0},t:{o:0},f1:{o:0},f2:{o:0},u1:{o:1,d:.1},u2:{o:1,d:.2},u3:{o:1,d:.3},gl1:{v:1,d:.4},gl2:{v:1,d:.4},gl3:{v:1,d:.4},g1:{o:1,d:.5},g2:{o:1,d:.5},g3:{o:1,d:.5},ow:{o:1,d:.8}}},
  {cap:'<b>Aggregation</b> treats a relationship as an entity, so it can take part in another relationship.',to:{ag:{o:1,d:.2}}}
 ]},
tryit:{sim:'model',intro:'Compare the three structures from this section.',
 inputs:[{id:'k',label:'Structure',type:'select',options:['Specialisation: Employee → Developer, Tester','Category: Person, Bank, Company → Owner','Aggregation: (College offers Course) ← Student'],value:0}],
 compute:v=>{let svg,outs,note;
  if(v.k===0){svg=hier('Employee',['Developer','Tester'],'d',{attrs:[['Emp_ID',250,40,0],['Language',120,295,2],['Test_Tool',640,295,3]],h:330});outs=[['Direction','top-down',''],['Superclasses','1 (Employee)',''],['Instance belongs to','Employee and its subclass','']];note='One general entity split into specific ones.';}
  else if(v.k===1){svg=ER([['e',140,40,'Person'],['e',380,40,'Bank'],['e',620,40,'Company'],['ci',380,130,'U'],['e',380,220,'Owner']],[[0,3],[1,3],[2,3],[3,4,'⊂']],{h:260});outs=[['Direction','many superclasses → one subclass',''],['Superclasses','3 different types',''],['Instance belongs to','at least one of them (union)','']];note='Category = subset of the UNION of different superclasses.';}
  else{svg=ER([['e',150,70,'College'],['r',380,70,'Offers'],['e',610,70,'Course'],['r',380,200,'Enrols'],['e',620,200,'Student'],['x',380,110,'']],[[0,1],[1,2],[5,3],[3,4]],{h:250})+'<p style="font-size:12px;margin:0">The box (College–Offers–Course) is treated as one entity.</p>';outs=[['Direction','relationship used as an entity',''],['Superclasses','none',''],['Use','relationship between relationships','']];note='Aggregation lets a relationship take part in another relationship.';}
  return{svg,outs,note};}},
example:{title:'Employee specialised',
 html:`${tb(['Emp_ID','Name','Type'],[[1,'Ravi','Developer'],[2,'Sara','Tester']])}${tb(['Emp_ID','Language'],[[1,'Java']])}${tb(['Emp_ID','Test_Tool'],[[2,'Selenium']])}<p>Every developer and tester is an Employee (same Emp_ID), with extra attributes in the subclass tables.</p><p><i>Book note:</i> 2.2.1 lists "Union or Category (Aggregation)" as if they were the same thing. They are different: a <b>category</b> is a subclass of several superclasses; <b>aggregation</b> treats a relationship as an entity. This section explains both separately.</p>`},
compare:{title:'Specialisation vs category',intro:'Both create subclasses.',
 items:[{label:'Specialisation',html:'<p><mark class="d">One superclass</mark> → several subclasses.</p>',effect:'Employee → Developer, Tester.'},
  {label:'Category (union)',html:'<p><mark class="d">Several different superclasses</mark> → one subclass.</p>',effect:'Person / Bank / Company → Owner.'}],
 rule:'One-to-many split vs many-to-one union.'},
quiz:[{q:'Specialisation is:',options:['top-down','bottom-up','a relationship between relationships','a union'],answer:0,explain:'Book.',miss:{1:'Generalisation.',2:'Aggregation.',3:'Category.'},hint:'Down.'},
 {q:'Owner as a subclass of Person, Bank and Company is a:',options:['category (union)','specialisation','aggregation','weak entity'],answer:0,explain:'Book example.',miss:{1:'One superclass.',2:'No.',3:'No.'},hint:'Union.'},
 {q:'Treating a relationship as an entity is:',options:['aggregation','generalisation','specialisation','inheritance'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Box around it.'},
 {q:'An instance of a category must belong to:',options:['at least one of its superclasses','all its superclasses','none','exactly two'],answer:0,explain:'Book.',miss:{1:'Shared subclass (intersection).',2:'No.',3:'No.'},hint:'Union.'}],
exam:[{q:'Q. Explain specialisation, category and aggregation.',marks:'5 marks',a:'<p><b>Specialisation:</b> top-down; divides a higher-level entity into sub-entities with unique features; Employee → Developer, Tester.</p><p><b>Category (union):</b> a subclass related to more than one superclass; Owner = union of Person, Bank, Company; each owner belongs to at least one.</p><p><b>Aggregation:</b> a relationship between relationships; a relationship is treated as an entity, e.g. (College offers Course) related to Student.</p>'}]});
})();
(function(){
const tb=window.dTb,ER=window.dER,hier=window.dHier;
L({id:'dbms:2.2.5',source:'Introduction to DBMS, Module II, 2.2.5',
core:`EER models apply constraints on superclass-subclass links. <b>A. Constraints on specialisation/generalisation</b>: (1) <b>Membership constraint</b> (the book also calls it "club"): whether every superclass entity must belong to a subclass or some may exist only in the superclass. (2) <b>Disjoint</b>: an entity can be in <b>only one</b> subclass (a Student is Postgraduate <i>or</i> Undergraduate), symbol <b>"d"</b>; <b>overlapping</b>: an entity can be in <b>several</b> subclasses at once (a person is both Scholar and Staff), symbol <b>"o"</b>. (3) <b>Completeness</b>: <b>total (mandatory)</b>: every superclass entity is in at least one subclass (every Student is UG or PG), drawn with a <b>double line</b>; <b>partial (optional)</b>: some may be in none (some university people are neither students nor staff), single line. Disjointness and completeness combine: e.g. <b>disjoint + total</b> (Student → UG/PG) or <b>overlapping + partial</b> (Member → Student/Staff). <b>B. Mapping to tables</b>: <b>Approach 1</b>: a table for every entity: Student(regno, name), PostGrad(regno, supervisor), UnderGrad(regno, points). <b>Approach 2</b>: tables for subclasses only, superclass attributes copied in each: PostGrad(regno, name, supervisor), UnderGrad(regno, name, points); best when <b>disjoint and complete</b>. <b>Approach 3</b>: one superclass table with all attributes: Student(regno, name, supervisor, points), giving <b>NULLs</b> (UG supervisor = NULL, PG points = NULL). <b>C. Symbols</b>: entity, relationship, attribute symbols. <b>D. A good EERD</b>: stability, breadth, flexibility, efficiency, accessibility, conformity. <b>E. Characteristics</b>: precise real-world constraints, extends all ER capabilities, specialisation/generalisation/inheritance, diagrammatic, unions of several entity types.`,
terms:[['Disjoint (d)','entity in at most one subclass'],['Overlapping (o)','entity may be in several subclasses'],['Total completeness','every superclass entity in some subclass; double line'],['Partial completeness','some in none; single line'],['Approach 1/2/3','all tables / subclass tables / one superclass table']],
analogy:{title:'college clubs and streams',
 story:`<p>Every BCA student must pick exactly one specialisation, AI or Cloud, never both (disjoint + total). Club membership is different: a student can join both Music and Drama, or no club at all (overlapping + partial). When the office builds its registers, it can keep one master list plus one list per stream (approach 1), only stream lists with names copied in (approach 2), or one big list with empty columns for things that don't apply (approach 3).</p>`,
 map:[['Exactly one stream','disjoint'],['Must pick a stream','total (mandatory)'],['Music and Drama both','overlapping'],['No club is fine','partial (optional)'],['Master + stream lists','approach 1'],['Only stream lists','approach 2'],['One list with blanks','approach 3 (NULLs)']],
 limit:'"disjoint" and "total" are separate choices; all four combinations are possible.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Disjoint vs overlapping, total vs partial, and three ways to turn a hierarchy into tables.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Disjoint vs overlapping'},
  {id:'sp',kind:'box',x:480,y:120,w:220,h:50,text:'Student',size:17,fill:'#e4edf6'},
  {id:'a',kind:'box',x:280,y:300,w:200,h:50,text:'Undergraduate',size:15,fill:'#fdf3d8'},
  {id:'b',kind:'box',x:680,y:300,w:200,h:50,text:'Postgraduate',size:15,fill:'#fdf3d8'},
  {id:'l1',kind:'line',pts:[[480,145],[280,275]],v:1},
  {id:'l2',kind:'line',pts:[[480,145],[680,275]],v:1},
  {id:'l1b',kind:'line',pts:[[488,145],[288,275]],v:1,o:0},
  {id:'l2b',kind:'line',pts:[[472,145],[672,275]],v:1,o:0},
  {id:'sym',kind:'box',x:480,y:210,w:44,h:44,text:'d',size:18,fill:'#ffffff'},
  {id:'p',art:'person',x:280,y:400,s:.6,label:'Asha',ly:62},
  {id:'nt',kind:'text',x:480,y:490,size:15,text:'disjoint (d): in only one subclass'},
  {id:'t1',kind:'box',x:480,y:120,w:600,h:50,text:'1 every entity its own table: Student(regno, name) · PostGrad(regno, supervisor)',size:13,fill:'#ffffff',o:0},
  {id:'t2',kind:'box',x:480,y:200,w:600,h:50,text:'2 subclasses only: PostGrad(regno, name, supervisor) · UnderGrad(regno, name, points)',size:13,fill:'#ffffff',o:0},
  {id:'t3',kind:'box',x:480,y:280,w:600,h:50,text:'3 one table: Student(regno, name, supervisor, points) → NULLs',size:13,fill:'#ffffff',o:0}
 ],
 steps:[
  {cap:'<b>Disjoint</b> (d): an entity can be in only one subclass. Asha is an undergraduate or a postgraduate, never both.',to:{}},
  {cap:'<b>Overlapping</b> (o): an entity can be in several subclasses. A person can be both a Scholar and Staff.',
   to:{sp:{text:'Member'},a:{text:'Scholar'},b:{text:'Staff'},sym:{text:'o'},p:{x:480,m:1},nt:{text:'overlapping (o): in more than one subclass'}}},
  {cap:'<b>Completeness</b>: <b>total</b> (double line) means every superclass entity is in some subclass; <b>partial</b> (single line) means some are in none.',
   to:{title:{text:'Total vs partial'},sp:{text:'Student'},a:{text:'Undergraduate'},b:{text:'Postgraduate'},sym:{text:'d'},p:{o:0},l1b:{o:1,d:.4},l2b:{o:1,d:.4},nt:{text:'double line = total: every Student is UG or PG → disjoint + total'}}},
  {cap:'Three ways to map the hierarchy to tables: a table per entity, tables for subclasses only, or one big table with NULLs.',
   to:{title:{text:'Mapping to tables'},sp:{o:0},a:{o:0},b:{o:0},l1:{o:0},l2:{o:0},l1b:{o:0},l2b:{o:0},sym:{o:0},nt:{text:'approach 2 is best when disjoint + total'},t1:{o:1,d:.2},t2:{o:1,d:.4},t3:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Choose the constraints and a mapping approach for Student → UnderGrad / PostGrad.',
 inputs:[{id:'dj',label:'Disjointness',type:'select',options:['Disjoint (d)','Overlapping (o)'],value:0},{id:'cp',label:'Completeness',type:'select',options:['Total (mandatory)','Partial (optional)'],value:0},{id:'ap',label:'Mapping approach',type:'select',options:['1: table for every entity','2: subclass tables only','3: one superclass table'],value:1}],
 compute:v=>{const svg=hier('Student',['UnderGrad','PostGrad'],v.dj?'o':'d',{total:v.cp===0,h:220});
  const data=[['S1','Asha','UG'],['S2','Bilal','PG']];if(v.cp===1)data.push(['S3','Chitra','none']);if(v.dj===1)data.push(['S4','Dev','UG+PG']);
  let html,warn='';
  if(v.ap===0)html=tb(['regno','name'],data.map(d=>[d[0],d[1]]))+tb(['regno','points'],data.filter(d=>d[2].includes('UG')).map(d=>[d[0],80]))+tb(['regno','supervisor'],data.filter(d=>d[2].includes('PG')).map(d=>[d[0],'Dr. Rao']));
  else if(v.ap===1){html=tb(['regno','name','points'],data.filter(d=>d[2].includes('UG')).map(d=>[d[0],d[1],80]))+tb(['regno','name','supervisor'],data.filter(d=>d[2].includes('PG')).map(d=>[d[0],d[1],'Dr. Rao']));
   if(v.cp===1)warn+='Chitra (no subclass) has no table to live in! ';if(v.dj===1)warn+='Dev\'s name is stored twice (overlap). ';}
  else html=tb(['regno','name','supervisor','points'],data.map(d=>[d[0],d[1],d[2].includes('PG')?'Dr. Rao':'NULL',d[2].includes('UG')?80:'NULL']),(ri,ci,c)=>c==='NULL'?'#f4c7c3':null);
  return{svg:svg+html,outs:[['Constraints',(v.dj?'overlapping':'disjoint')+' + '+(v.cp?'partial':'total'),''],['Problem with this approach',warn||(v.ap===2?'NULLs for attributes that do not apply':'none here'),'']],note:'Approach 2 is preferred only when the specialisation is disjoint AND complete (total).'};}},
example:{title:'The book\'s three mapping approaches side by side',
 html:`${tb(['Approach','Tables'],[['1. All entities','Student(regno, name), PostGrad(regno, supervisor), UnderGrad(regno, points)'],['2. Subclasses only','PostGrad(regno, name, supervisor), UnderGrad(regno, name, points)'],['3. Superclass only','Student(regno, name, supervisor, points), with NULLs']])}<p><b>Good EERD checklist:</b> stability, breadth, flexibility, efficiency, accessibility, conformity.</p>`},
compare:{title:'Disjoint vs overlapping',intro:'Can one entity be in two subclasses?',
 items:[{label:'Disjoint (d)',html:'<p>At most <mark class="d">one</mark> subclass.</p>',effect:'Student is UG or PG, not both.'},
  {label:'Overlapping (o)',html:'<p>May be in <mark class="d">several</mark> subclasses.</p>',effect:'a person is both Scholar and Staff.'}],
 rule:'d = one only; o = one or more.'},
quiz:[{q:'A Student who is either UG or PG but never both shows a:',options:['disjoint constraint','overlapping constraint','partial completeness','category'],answer:0,explain:'Book.',miss:{1:'Allows both.',2:'About membership in any subclass.',3:'No.'},hint:'d.'},
 {q:'Total completeness means:',options:['every superclass entity is in at least one subclass','some entities are in no subclass','entities are in all subclasses','no subclasses'],answer:0,explain:'Mandatory.',miss:{1:'Partial.',2:'No.',3:'No.'},hint:'Every.'},
 {q:'Which mapping approach produces NULLs?',options:['Approach 3: one superclass table','Approach 1','Approach 2','none'],answer:0,explain:'Columns that do not apply stay NULL.',miss:{1:'No.',2:'No.',3:'No.'},hint:'One big table.'},
 {q:'Approach 2 (subclass tables only) is preferred when the specialisation is:',options:['disjoint and complete','overlapping and partial','overlapping only','partial only'],answer:0,explain:'Book.',miss:{1:'Would duplicate or lose entities.',2:'No.',3:'No.'},hint:'Clean split.'}],
exam:[{q:'Q. Explain constraints on specialisation and generalisation.',marks:'5 marks',a:'<p><b>Membership constraint:</b> whether every superclass entity must belong to a subclass.</p><p><b>Disjoint (d):</b> an entity belongs to only one subclass (Student: UG or PG). <b>Overlapping (o):</b> may belong to several (Scholar and Staff).</p><p><b>Completeness:</b> total/mandatory (every entity in at least one subclass; double line) or partial/optional (some in none).</p><p>They combine, e.g. disjoint + total, overlapping + partial.</p>'},
 {q:'Q. How is a specialisation mapped to relational tables?',marks:'3 marks',a:'<p>(1) Separate table for superclass and each subclass: Student(regno, name), PostGrad(regno, supervisor), UnderGrad(regno, points). (2) Tables for subclasses only, repeating superclass attributes; good when disjoint and complete. (3) One superclass table with all attributes: Student(regno, name, supervisor, points), with NULLs.</p>'}]});

L({id:'dbms:2.2.6',source:'Introduction to DBMS, Module II, 2.2.6',
core:`Usually each subclass has one superclass. A <b>category</b> (<b>union type</b>) is a subclass defined from <b>several superclasses of different entity types</b>: it is a <b>subset of the UNION</b> of the superclasses. Example (vehicle registration): the <b>OWNER</b> of a vehicle can be a <b>PERSON</b>, a <b>BANK</b> (holding a lien) or a <b>COMPANY</b>, so OWNER is a category of PERSON ∪ BANK ∪ COMPANY; also <b>REGISTERED_VEHICLE</b> ⊆ CAR ∪ TRUCK. <b>EER drawing</b>: superclasses connect to a <b>circle with ∪</b>; an arc with the <b>subset symbol ⊆</b> joins the circle to the category; a defining predicate can be written beside a superclass line. <b>Category vs shared subclass</b>: a <b>shared subclass</b> (ENGINEERING_MANAGER) must be in <b>all</b> its superclasses (ENGINEER and MANAGER and SALARIED_EMPLOYEE): a subset of the <b>INTERSECTION</b>; a category member is in <b>one</b> of them: subset of the <b>UNION</b>. <b>Attribute inheritance</b>: a shared subclass inherits <b>all</b> superclasses' attributes; a category entity inherits only the attributes of the <b>superclass it belongs to</b> (selective). <b>vs generalisation</b>: in generalisation every CAR and TRUCK is a VEHICLE; in a category only <b>some</b> cars and trucks (registered ones) are included. <b>Total category</b> (all of the union; <b>double line</b> to the circle) or <b>partial</b> (some; single line). <b>Keys</b>: superclasses may have different keys (OWNER) or the same key (REGISTERED_VEHICLE). A total category may be modelled as total generalisation instead: use generalisation for <b>similar</b> entities with shared attributes, categories for <b>distinct</b> entities.`,
terms:[['Category / union type','subset of the union of different superclasses'],['∪ circle','symbol joining the superclasses'],['Shared subclass','subset of the intersection (in all superclasses)'],['Selective inheritance','category entity inherits only its own superclass\'s attributes'],['Total / partial category','all / some of the union']],
analogy:{title:'who can sign as "guardian"',
 story:`<p>On a school form, the guardian can be a parent, a relative, or an NGO. Guardian is not a kind of parent, nor a kind of NGO: it is a role filled by one of several very different kinds of things (a union). A parent-guardian has a parent's details (name, occupation); an NGO-guardian has registration number and address. That is selective inheritance. Compare: a "teaching assistant" must be both a student AND an employee at once (shared subclass, intersection).</p>`,
 map:[['Guardian','category (OWNER)'],['Parent / relative / NGO','different superclasses (PERSON, BANK, COMPANY)'],['One of them fills the role','union'],['NGO guardian has NGO details only','selective inheritance'],['Teaching assistant = student AND employee','shared subclass (intersection)']],
 limit:'in a total category every parent/relative/NGO in the system would have to be a guardian, which is rarely true; most categories are partial.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A category is a subset of the union of its superclasses; a shared subclass is a subset of their intersection.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Category: subset of a UNION'},
  {id:'u1',kind:'box',x:200,y:120,w:170,h:50,text:'PERSON',size:15,fill:'#e4edf6'},
  {id:'u2',kind:'box',x:480,y:120,w:170,h:50,text:'BANK',size:15,fill:'#e4edf6'},
  {id:'u3',kind:'box',x:760,y:120,w:170,h:50,text:'COMPANY',size:15,fill:'#e4edf6'},
  {id:'cu',kind:'box',x:480,y:240,w:56,h:56,text:'∪',size:22,fill:'#ffffff'},
  {id:'l1',kind:'line',pts:[[200,145],[452,240]],v:1},
  {id:'l2',kind:'line',pts:[[480,145],[480,212]],v:1},
  {id:'l3',kind:'line',pts:[[760,145],[508,240]],v:1},
  {id:'l4',kind:'line',pts:[[480,268],[480,330]],v:1},
  {id:'ow',kind:'box',x:480,y:360,w:300,h:56,text:'OWNER',sub:'is ONE of them',size:17,fill:'#eaf2e6'},
  {id:'ex',kind:'text',x:480,y:430,size:14,text:'a vehicle owner is a person, a bank or a company'},
  {id:'ia',kind:'text',x:480,y:470,size:14,o:0,text:'category member inherits only the attributes of the superclass it belongs to'}
 ],
 steps:[
  {cap:'Usually a subclass has one superclass. A <b>category</b> has several superclasses of different types and is a subset of their <b>union</b> (∪).',to:{}},
  {cap:'An OWNER instance belongs to just one of them, so it inherits only that superclass\'s attributes.',to:{ia:{o:1,d:.2}}},
  {cap:'A <b>shared subclass</b> is different: an ENGINEERING_MANAGER must be an engineer <b>and</b> a manager <b>and</b> salaried, a subset of the <b>intersection</b> (∩).',
   to:{title:{text:'Shared subclass: subset of an INTERSECTION'},u1:{text:'ENGINEER'},u2:{text:'MANAGER'},u3:{text:'SALARIED_EMP'},cu:{text:'∩'},ow:{text:'ENGINEERING_MANAGER',sub:'is ALL of them'},ex:{text:'inherits the attributes of every superclass'},ia:{o:0}}}
 ]},
tryit:{sim:'model',intro:'Choose who owns a vehicle and whether the structure is a category or a shared subclass.',
 inputs:[{id:'k',label:'Structure',type:'select',options:['Category OWNER (union)','Shared subclass ENG_MANAGER (intersection)'],value:0},{id:'w',label:'Entity',type:'select',options:['Ravi (person)','HDFC (bank)','Tata Motors (company)'],value:1}],
 compute:v=>{if(v.k===0){const A=[['Aadhaar','Name'],['IFSC','Bank_Name'],['CIN','Co_Name']][v.w];const svg=ER([['e',130,40,'PERSON'],['e',380,40,'BANK'],['e',630,40,'COMPANY'],['ci',380,130,'∪'],['e',380,220,'OWNER']],[[0,3,'',false,v.w===0],[1,3,'',false,v.w===1],[2,3,'',false,v.w===2],[3,4,'⊆']],{h:260,hi:[v.w,4]});
   return{svg,outs:[['Belongs to','one superclass: '+['PERSON','BANK','COMPANY'][v.w],''],['Inherits',A.join(', '),''],['Set operation','subset of the UNION','']],note:'Category: selective inheritance from the one superclass the entity belongs to.'};}
  const svg=ER([['e',130,40,'ENGINEER'],['e',380,40,'MANAGER'],['e',630,40,'SALARIED_EMP'],['ci',380,130,'∩'],['e',380,220,'ENG_MANAGER']],[[0,3,'',false,true],[1,3,'',false,true],[2,3,'',false,true],[3,4,'⊆']],{h:260,hi:[0,1,2,4]});
  return{svg,outs:[['Belongs to','ALL three superclasses at once',''],['Inherits','every attribute of ENGINEER, MANAGER and SALARIED_EMPLOYEE',''],['Set operation','subset of the INTERSECTION','']],note:'Shared subclass: must be in all superclasses; the entity choice does not matter here.'};}},
example:{title:'REGISTERED_VEHICLE vs VEHICLE',
 html:`${tb(['Vehicle','Generalisation VEHICLE','Category REGISTERED_VEHICLE'],[['Car MH01 (registered)','yes','yes'],['Truck KA05 (registered)','yes','yes'],['New car in factory (not registered)','yes','no'],['Motorcycle (could be added)','yes, if added to the generalisation','only if listed in the union']])}<p>In generalisation every car and truck is a vehicle; in the category only registered ones are included. CAR and TRUCK share a key (registration/VIN), while PERSON, BANK and COMPANY have different keys.</p>`},
compare:{title:'Category vs shared subclass',intro:'Both have several superclasses.',
 items:[{label:'Category (OWNER)',html:'<p>Subset of the <mark class="d">UNION</mark>: member of <mark class="d">one</mark> superclass.</p>',effect:'inherits only that superclass\'s attributes.'},
  {label:'Shared subclass (ENG_MANAGER)',html:'<p>Subset of the <mark class="d">INTERSECTION</mark>: member of <mark class="d">all</mark>.</p>',effect:'inherits attributes of all superclasses.'}],
 rule:'Union = one of them; intersection = all of them.'},
quiz:[{q:'OWNER as PERSON or BANK or COMPANY is a subset of the:',options:['union of its superclasses','intersection','difference','product'],answer:0,explain:'Book.',miss:{1:'Shared subclass.',2:'No.',3:'No.'},hint:'One of.'},
 {q:'An ENGINEERING_MANAGER must be an ENGINEER, a MANAGER and a SALARIED_EMPLOYEE. This is a:',options:['shared subclass','category','weak entity','partial category'],answer:0,explain:'Intersection.',miss:{1:'Union.',2:'No.',3:'No.'},hint:'All.'},
 {q:'A category entity inherits attributes from:',options:['only the superclass it belongs to','all superclasses','no superclass','the circle'],answer:0,explain:'Selective inheritance.',miss:{1:'Shared subclass.',2:'No.',3:'No.'},hint:'Its own.'},
 {q:'A total category is drawn with:',options:['a double line between category and circle','a dashed oval','a diamond','no line'],answer:0,explain:'Book.',miss:{1:'Derived attribute.',2:'Relationship.',3:'No.'},hint:'Double.'},
 {q:'When should you prefer a category over generalisation?',options:['when the superclasses are distinct entity types','when they share most attributes','always','never'],answer:0,explain:'Book.',miss:{1:'Use generalisation.',2:'No.',3:'No.'},hint:'Different things.'}],
exam:[{q:'Q. Explain modelling of UNION types using categories.',marks:'5 marks',a:'<p>A <b>category (union type)</b> is a subclass defined from several superclasses of different entity types; it is a subset of their UNION. Example: OWNER ⊆ PERSON ∪ BANK ∪ COMPANY in vehicle registration; REGISTERED_VEHICLE ⊆ CAR ∪ TRUCK.</p><p><b>Diagram:</b> superclasses joined to a circle with ∪; arc with ⊆ to the category.</p><p><b>vs shared subclass:</b> shared subclass (ENGINEERING_MANAGER) is in all superclasses (intersection) and inherits all attributes; a category member is in one superclass and inherits only its attributes.</p><p><b>Total</b> (double line) or <b>partial</b> (single line). Use categories for distinct entities, generalisation for similar ones.</p>'}]});

L({id:'dbms:2.2.7',source:'Introduction to DBMS, Module II, 2.2.7 (case study)',
core:`<b>Case study: University Management System (UMS)</b>. A university's data on students, courses, departments and faculty is scattered across paper and spreadsheets, so reports are hard and data inconsistent; it builds a <b>centralised database</b>, starting with an <b>E-R model</b> (Peter Chen, 1976). <b>Objectives</b>: identify entities and relationships; set constraints (cardinality, participation); consistency, less redundancy, better access; foundation for relational design. <b>Entities</b>: <b>Student</b>(Student_ID PK, Name, Gender, Date_of_Birth, Address, Contact_No); <b>Faculty</b>(Faculty_ID PK, Name, Designation, Department_ID FK, Email); <b>Course</b>(Course_ID PK, Course_Name, Credits, Department_ID FK); <b>Department</b>(Department_ID PK, Department_Name, HOD_ID FK); <b>Enrollment</b>(Enrollment_ID PK, Student_ID FK, Course_ID FK, Grade). <b>Relationships</b>: Student-<b>Registers</b>-Course <b>M:N</b>; Faculty-<b>Teaches</b>-Course <b>1:N</b> (one faculty per course, many courses per faculty); Course-<b>Belongs_To</b>-Department <b>N:1</b>; Faculty-<b>Manages</b>-Department <b>1:1</b> (HOD). <b>Diagram</b>: rectangles, diamonds, ovals, underlined keys, cardinalities near lines. <b>Constraints</b>: every student registers for at least one course (total); a faculty belongs to one department; every department has an HOD; no student enrols in the same course twice in a semester. <b>Benefits</b>: clarity, helps normalisation, scalability (add Hostel, Library), foundation for relational design.`,
terms:[['UMS','University Management System'],['Registers (M:N)','Student–Course via Enrollment'],['Teaches (1:N)','Faculty–Course'],['Belongs_To (N:1)','Course–Department'],['Manages (1:1)','Faculty (HOD)–Department']],
analogy:{title:'planning a new college office from scratch',
 story:`<p>Before buying cupboards, the new office lists what it must track (students, faculty, courses, departments), how they connect (who teaches what, who heads which department), and the rules (every student must take a course, every department needs a head). Only then does it design registers. The ER model is that planning sheet.</p>`,
 map:[['List of things to track','entities'],['How they connect','relationships'],['Office rules','constraints'],['Registers designed afterwards','relational tables']],
 limit:'a real university would add many more entities (Hostel, Library, Fees) later; the model is built to allow this.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Building the ER model for a University Management System, step by step.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Case study: university database'},
  {id:'pp',art:'paper',x:480,y:230,s:1.2,label:'paper files + spreadsheets',ly:66},
  {id:'st',kind:'box',x:160,y:150,w:180,h:50,text:'Student',size:16,fill:'#e4edf6',o:0},
  {id:'co',kind:'box',x:480,y:150,w:180,h:50,text:'Course',size:16,fill:'#e4edf6',o:0},
  {id:'fa',kind:'box',x:800,y:150,w:180,h:50,text:'Faculty',size:16,fill:'#e4edf6',o:0},
  {id:'de',kind:'box',x:480,y:370,w:180,h:50,text:'Department',size:16,fill:'#e4edf6',o:0},
  {id:'r1',kind:'line',pts:[[250,150],[390,150]],v:0},
  {id:'r2',kind:'line',pts:[[570,150],[710,150]],v:0},
  {id:'r3',kind:'line',pts:[[480,175],[480,345]],v:0},
  {id:'r4',kind:'line',pts:[[800,175],[570,370]],v:0},
  {id:'t1',kind:'text',x:320,y:130,size:13,o:0,text:'registers M:N'},
  {id:'t2',kind:'text',x:640,y:130,size:13,o:0,text:'teaches 1:N'},
  {id:'t3',kind:'text',x:420,y:260,size:13,o:0,text:'belongs to N:1'},
  {id:'t4',kind:'text',x:740,y:280,size:13,o:0,text:'HOD manages 1:1'},
  {id:'en',kind:'box',x:175,y:300,w:310,h:60,text:'Enrollment',sub:'Student_ID FK · Course_ID FK · Grade',size:15,fill:'#fdf3d8',o:0},
  {id:'cs',kind:'text',x:480,y:470,size:14,o:0,text:'rules: every student in at least 1 course (total) · every department has an HOD'}
 ],
 steps:[
  {cap:'A university keeps student, course and faculty data on paper and in spreadsheets. Reports are hard and the data disagrees, so it plans one central database.',to:{}},
  {cap:'Step 1: find the <b>entities</b>: Student, Course, Faculty and Department, each with a primary key.',
   to:{pp:{o:0},st:{o:1,d:.1},co:{o:1,d:.2},fa:{o:1,d:.3},de:{o:1,d:.4}}},
  {cap:'Step 2: add the <b>relationships</b> with their cardinality: registers (M:N), teaches (1:N), belongs to (N:1) and manages (1:1).',
   to:{r1:{v:1,d:.1},t1:{o:1,d:.3},r2:{v:1,d:.5},t2:{o:1,d:.7},r3:{v:1,d:.9},t3:{o:1,d:1.1},r4:{v:1,d:1.3},t4:{o:1,d:1.5}}},
  {cap:'The M:N link needs an <b>Enrollment</b> table. Then add the <b>constraints</b>: total participation for students, one HOD per department.',
   to:{en:{o:1,d:.2},cs:{o:1,d:.7}}}
 ]},
tryit:{sim:'model',intro:'Test the case-study constraints on sample data.',
 inputs:[{id:'a',label:'Add enrolment',type:'select',options:['(none)','Asha – DBMS again, same semester','Chitra – Java'],value:0},{id:'h',label:'Physics department HOD',type:'select',options:['Dr. Rao','(none)'],value:0},{id:'f2',label:'Dr. Iyer belongs to',type:'select',options:['CS only','CS and Physics'],value:0}],
 compute:v=>{const en=[['Asha','DBMS'],['Asha','Java'],['Bilal','DBMS']];if(v.a===1)en.push(['Asha','DBMS']);if(v.a===2)en.push(['Chitra','Java']);
  const errs=[];['Asha','Bilal','Chitra'].forEach(s=>{if(!en.some(e=>e[0]===s))errs.push(s+' has no course (must register for at least one)');});
  const seen={};en.forEach(e=>{const k=e.join('|');if(seen[k])errs.push(e[0]+' enrolled twice in '+e[1]);seen[k]=1;});
  if(v.h===1)errs.push('Physics has no HOD (every department must have a head)');if(v.f2===1)errs.push('Dr. Iyer in two departments (only one allowed)');
  return{svg:tb(['Student','Course'],en,(ri)=>ri>=3?'#e9d6b0':null),outs:[['Constraints satisfied',errs.length?'no':'yes',''],['Violations',errs.join('; ')||'none','']],note:'These rules come straight from the case study\'s "Constraints and Assumptions".'};}},
example:{title:'The UMS ER diagram and tables',
 html:`${ER([['e',110,60,'Student'],['r',300,60,'Registers'],['e',490,60,'Course'],['r',490,160,'Teaches'],['e',490,250,'Faculty'],['r',660,130,'Belongs_To'],['e',660,250,'Department'],['k',60,140,'Student_ID'],['k',590,10,'Course_ID']],[[0,1,'M',true],[1,2,'N'],[2,3,'N'],[3,4,'1'],[2,5,'N'],[5,6,'1'],[7,0],[8,2]],{h:290})}${tb(['Table','Columns'],[['Student','Student_ID PK, Name, Gender, Date_of_Birth, Address, Contact_No'],['Faculty','Faculty_ID PK, Name, Designation, Department_ID FK, Email'],['Course','Course_ID PK, Course_Name, Credits, Department_ID FK'],['Department','Department_ID PK, Department_Name, HOD_ID FK'],['Enrollment','Enrollment_ID PK, Student_ID FK, Course_ID FK, Grade']])}<p><i>Book notes:</i> the entity table prints "Student (PK)" for the key; it should be <b>Student_ID (PK)</b>. Its example line "Student (1) &lt;Registers&gt; (M) Course" contradicts the relationship table, which says Registers is <b>many-to-many</b>; the diagram above uses M:N. The book also labels Faculty–Teaches–Course "One-to-Many" and writes "(1) ... (M)"; both mean 1:N.</p>`},
compare:{title:'Enrollment as entity vs as relationship',intro:'The case study lists Enrollment among entities.',
 items:[{label:'As relationship',html:'<p>Registers is the <mark class="d">M:N diamond</mark> between Student and Course.</p>',effect:'in the ER diagram.'},
  {label:'As table/entity',html:'<p>It becomes a <mark class="d">junction table</mark> with its own key and Grade.</p>',effect:'in the relational design.'}],
 rule:'An M:N relationship with attributes becomes its own table.'},
quiz:[{q:'In the case study, Student–Course is:',options:['many-to-many','one-to-one','one-to-many','many-to-one'],answer:0,explain:'Relationship table.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Many students, many courses.'},
 {q:'Faculty Manages Department (HOD) is:',options:['one-to-one','many-to-many','one-to-many','none'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'One head.'},
 {q:'Which table holds Grade?',options:['Enrollment','Student','Course','Department'],answer:0,explain:'Grade depends on both student and course.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Junction.'},
 {q:'"Every student must register for at least one course" is which kind of constraint?',options:['total participation','partial participation','domain','disjoint'],answer:0,explain:'Every instance must participate.',miss:{1:'Some.',2:'No.',3:'No.'},hint:'Every.'}],
exam:[{q:'Q. Design an ER model for a University Management System.',marks:'10 marks',a:'<p><b>Entities and attributes:</b> Student(Student_ID PK, Name, Gender, DOB, Address, Contact_No); Faculty(Faculty_ID PK, Name, Designation, Department_ID FK, Email); Course(Course_ID PK, Course_Name, Credits, Department_ID FK); Department(Department_ID PK, Department_Name, HOD_ID FK); Enrollment(Enrollment_ID PK, Student_ID FK, Course_ID FK, Grade).</p><p><b>Relationships:</b> Student Registers Course (M:N); Faculty Teaches Course (1:N); Course Belongs_To Department (N:1); Faculty Manages Department (1:1).</p><p><b>Constraints:</b> each student registers for at least one course; a faculty belongs to one department; each department has an HOD; no duplicate enrolment in a semester.</p><p><b>Benefits:</b> clarity, removes redundancy, scalable, foundation for relational tables. (Draw rectangles, diamonds, ovals, underline keys, mark cardinalities.)</p>'}]});
})();
(function(){
const tb=window.dTb,ER=window.dER;
L({id:'dbms:3.1.1',source:'Introduction to DBMS, Module III introduction, Unit 3.1 introduction + 3.1.1',
core:`<b>Module idea:</b> relational model objects: <b>tables (relations)</b> of rows and columns, each table an entity; <b>keys</b> (primary, foreign, composite) identify records and link tables; constraints <b>NOT NULL, UNIQUE, CHECK</b> keep integrity; <b>indexes</b> speed searches; <b>views</b> are virtual tables that show data without storing it. <b>3.1:</b> introduced by <b>Codd in 1970</b>; focuses on data in tables, relationships through keys, and integrity constraints.<br><b>3.1.1 Domain</b>: the <b>set of valid values</b> allowed for an attribute (month_of_year = January ... December; age = positive integers). <b>Domain constraint = data type + constraints</b> (NOT NULL / UNIQUE / PRIMARY KEY / FOREIGN KEY / CHECK / DEFAULT). SQL can create a named domain: <code>CREATE DOMAIN id_value INT CONSTRAINT id_test CHECK (VALUE > 100);</code> then use it as a column type (<code>stu_id id_value PRIMARY KEY</code>); <code>CREATE DOMAIN account_type_domain CHECK (VALUE IN ('checking','saving'))</code>. <b>Relation</b>: a table of rows and columns; the word also means the <b>logical association</b> between tables: a <b>foreign key</b> refers to another table's primary key (STUDENT.branch_code → BRANCH.branch_code), linking data stored separately, reducing redundancy. Relationships are what distinguish relational databases from flat-file or hierarchical systems.`,
terms:[['Domain','set of valid values for an attribute'],['Domain constraint','data type + constraints'],['CREATE DOMAIN','define a reusable named domain'],['Relation','table; also a link between tables'],['View','virtual table, not stored'],['Index','structure that speeds searching']],
analogy:{title:'a multiple-choice answer box',
 story:`<p>An OMR sheet lets you shade only A, B, C or D: that set is the domain of each answer. The roll number box allows exactly 8 digits. Anything else (a tick mark, a letter E) is rejected by the machine. The answer sheet is linked to the student list by the roll number, just as a foreign key links two tables.</p>`,
 map:[['A, B, C, D only','domain of an attribute'],['8-digit roll number box','data type + constraint'],['Machine rejecting "E"','domain constraint check'],['Roll number linking sheet to list','foreign key relation']],
 limit:'a domain says which values are allowed, not which one is correct.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A domain is the set of allowed values for a column; a relation links tables through keys.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Domain: the allowed values'},
  {id:'dm',kind:'box',x:250,y:150,w:360,h:90,text:'month_of_year',sub:'January … December',size:17,fill:'#e4edf6'},
  {id:'v1',kind:'box',x:700,y:120,w:200,h:44,text:'March',size:15,fill:'#ffffff',o:0},
  {id:'v2',kind:'box',x:700,y:190,w:200,h:44,text:'Thirteenth',size:15,fill:'#ffffff',o:0},
  {id:'ok',art:'check',x:840,y:120,s:.5,o:0},
  {id:'no',art:'cross',x:840,y:190,s:.5,o:0},
  {id:'fm',kind:'text',x:480,y:290,size:16,o:0,text:'domain constraint = data type + constraint (NOT NULL, CHECK, DEFAULT …)'},
  {id:'sq',kind:'box',x:480,y:360,w:760,h:50,text:'CREATE DOMAIN id_value INT CONSTRAINT id_test CHECK (VALUE > 100);',size:14,fill:'#ffffff',o:0},
  {id:'st',kind:'box',x:250,y:150,w:340,h:60,text:'STUDENT',sub:'roll · name · branch_code',size:16,fill:'#e4edf6',o:0},
  {id:'br',kind:'box',x:710,y:150,w:300,h:60,text:'BRANCH',sub:'branch_code · branch_name',size:16,fill:'#fdf3d8',o:0},
  {id:'fk',kind:'flow',x0:420,y0:160,x1:560,y1:160,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'rt',kind:'text',x:480,y:260,size:15,o:0,text:'foreign key → primary key: data kept separately, still linked'}
 ],
 steps:[
  {cap:'A <b>domain</b> is the set of valid values for an attribute. For month_of_year it is January to December.',to:{}},
  {cap:'A value inside the domain is accepted; one outside it is rejected.',to:{v1:{o:1,d:.1},ok:{o:1,d:.4},v2:{o:1,d:.7},no:{o:1,d:1}}},
  {cap:'A <b>domain constraint</b> is a data type plus a rule. SQL can even create a named domain and use it as a column type.',to:{fm:{o:1,d:.2},sq:{o:1,d:.6}}},
  {cap:'A <b>relation</b> is a table, but the word also means the link between tables: STUDENT.branch_code refers to BRANCH.branch_code.',
   to:{title:{text:'Relation: tables linked by keys'},dm:{o:0},v1:{o:0},v2:{o:0},ok:{o:0},no:{o:0},fm:{o:0},sq:{o:0},st:{o:1,d:.1},br:{o:1,d:.3},fk:{o:1,d:.6},rt:{o:1,d:.9}}}
 ]},
tryit:{sim:'model',intro:'Pick a column with a domain and a value to insert.',
 inputs:[{id:'c',label:'Column (domain)',type:'select',options:['stu_id: INT > 100','account_type: checking / saving','month_of_year: January..December','age: positive integer'],value:1},{id:'val',label:'Value',type:'select',options:['first valid example','borderline','clearly invalid'],value:2}],
 compute:v=>{const V=[[['150',true],['100',false],['abc',false]],[['saving',true],['Saving (capital S)',false],['current',false]],[['March',true],['December',true],['Thirteenth',false]],[['19',true],['0',false],['-5',false]]][v.c][v.val];
  const why=V[1]?'value is in the domain':({0:['','100 is not > 100','not an integer'],1:['','values are case-sensitive in the CHECK list','not in the allowed list'],2:['','','not a month'],3:['','0 is not positive','negative']}[v.c][v.val]);
  return{svg:tb(['Column','Domain','Value tried','Result'],[[['stu_id','account_type','month_of_year','age'][v.c],['INT, VALUE > 100','IN (\'checking\',\'saving\')','{January..December}','INT > 0'][v.c],V[0],V[1]?'accepted':'rejected']],(ri,ci)=>ci===3?(V[1]?'#cfe3c8':'#f4c7c3'):null),outs:[['Result',V[1]?'INSERT accepted':'INSERT rejected',''],['Why',why,'']],note:'Domain = data type + constraint. The DBMS checks it on every insert and update.'};}},
example:{title:'Both book examples, corrected',
 html:`<pre>CREATE DOMAIN id_value INT
  CONSTRAINT id_test CHECK (VALUE > 100);
CREATE TABLE student_info (
  stu_id   id_value PRIMARY KEY,
  stu_name VARCHAR(30),
  stu_age  INT );

CREATE DOMAIN account_type_domain
  CHECK (VALUE IN ('checking', 'saving'));
CREATE TABLE bank_account (
  account_no   INT PRIMARY KEY,
  account_type account_type_domain );</pre><p><i>Book note:</i> it prints <code>CREATE DOMAIN id_valueint</code>; the name and type need a space: <code>id_value INT</code>. CREATE DOMAIN works in PostgreSQL; in MySQL you would write the CHECK directly on the column.</p>`},
compare:{title:'Relation as table vs relation as link',intro:'The book uses the word both ways.',
 items:[{label:'Relation = table',html:'<p>A <mark class="d">table</mark> of rows and columns.</p>',effect:'STUDENT, BRANCH.'},
  {label:'Relation = association',html:'<p>A <mark class="d">foreign key link</mark> between tables.</p>',effect:'STUDENT.branch_code → BRANCH.'}],
 rule:'In theory a relation is a table; in everyday talk it is also the link.'},
quiz:[{q:'A domain is:',options:['the set of valid values for an attribute','a row','a foreign key','a view'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Allowed values.'},
 {q:'Domain constraint =',options:['data type + constraints','primary key + foreign key','table + view','index + view'],answer:0,explain:'Book formula.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Type +.'},
 {q:'A virtual table that shows data without storing it is a:',options:['view','domain','index','relation schema'],answer:0,explain:'Module intro.',miss:{1:'No.',2:'Speeds search.',3:'No.'},hint:'Virtual.'},
 {q:'What distinguishes relational databases from flat-file systems?',options:['relationships through keys','storing data on disk','having columns','using files'],answer:0,explain:'Book.',miss:{1:'Both.',2:'Both.',3:'Both.'},hint:'Links.'}],
exam:[{q:'Q. Define domain and relation with examples.',marks:'3 marks',a:'<p><b>Domain:</b> the set of valid values an attribute can take (month_of_year = Jan-Dec; age = positive integers). Domain constraint = data type + constraints (NOT NULL, UNIQUE, PK, FK, CHECK, DEFAULT). Example: <code>CREATE DOMAIN id_value INT CHECK (VALUE > 100)</code>.</p><p><b>Relation:</b> a table of rows and columns; also the association between tables through a foreign key referring to a primary key (STUDENT.branch_code → BRANCH).</p>'}]});

const CT=(rows,bad)=>tb(['EID','Name','Phone / DNO'],rows,(ri,ci)=>bad&&bad(ri,ci)?'#f4c7c3':null);
L({id:'dbms:3.1.3',source:'Introduction to DBMS, Module III, 3.1.3',
core:`After the ER diagram is converted to a relational model (Oracle, MySQL, SQL Server), <b>constraints</b> keep data accurate, valid and consistent; they define what values can be inserted, which changes/deletions are allowed, and how relationships are kept. A violation makes the DBMS <b>reject</b> the INSERT, UPDATE or DELETE. <b>Three categories</b>: <b>implicit</b> (built into the model, automatic: unique column names in a table); <b>explicit / schema-based</b> (declared in DDL: NOT NULL, PRIMARY KEY, UNIQUE); <b>application-based / semantic</b> (enforced in application code, e.g. a student must be older than 16 to register). <b>Main constraints</b>: (1) <b>Domain</b>: atomic values from a defined domain; no composite or multi-valued attributes; data types restrict values (one field holding first+last name, or several phones, violates it). (2) <b>Key integrity</b>: every tuple unique; a table may have several <b>candidate keys</b> but one <b>primary key</b>; no NULL in it (EID 01 repeated violates it). (3) <b>Entity integrity</b>: the primary key cannot be NULL (Sony with no EID violates it). (4) <b>Referential integrity</b>: a foreign key must refer to an existing primary key; it <b>may be NULL</b> but not an invalid value (Employee DNO 22 with no Department 22 violates it).`,
terms:[['Implicit constraint','built into the model'],['Explicit constraint','declared in DDL'],['Semantic constraint','enforced by the application'],['Key integrity','no duplicate tuples / keys'],['Entity integrity','primary key not NULL'],['Referential integrity','FK value exists in referenced PK (or is NULL)']],
analogy:{title:'rules for a hostel register',
 story:`<p>The register's printed format already forbids two columns with the same heading (implicit). The warden writes on the cover: "Room number must be filled; no two students with the same ID" (explicit). The college rule "only students over 16 can stay" is checked by the admissions office (semantic). A student with no ID (entity integrity), two entries with the same ID (key integrity), or a room number that does not exist in the building list (referential integrity) are all refused.</p>`,
 map:[['Printed format rules','implicit constraints'],['Rules written on the cover','explicit (DDL) constraints'],['Admissions office rule','application/semantic constraint'],['Entry with no ID','entity integrity violation'],['Same ID twice','key integrity violation'],['Room not in building list','referential integrity violation']],
 limit:'the line between explicit and semantic is soft: many "semantic" rules (age > 16) can also be written as a CHECK constraint.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Constraints are the rules every insert, update and delete must pass. Watch four bad rows get stopped.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Integrity constraints'},
  {id:'g',kind:'box',x:480,y:250,w:70,h:200,text:'rules',size:14,fill:'#fdf3d8'},
  {id:'t',kind:'box',x:790,y:250,w:240,h:120,text:'Employee',sub:'EID · Name · DNO',size:17,fill:'#e4edf6'},
  {id:'in',kind:'box',x:180,y:250,w:280,h:50,text:'',size:14,fill:'#ffffff',o:0},
  {id:'x',art:'cross',x:480,y:130,s:.6,o:0},
  {id:'why',kind:'text',x:480,y:420,size:16,o:0,text:''},
  {id:'ct',kind:'text',x:480,y:470,size:13,o:0,text:'implicit (built in) · explicit (declared in DDL) · application-based (in program code)'}
 ],
 steps:[
  {cap:'<b>Domain</b>: each value must be atomic and of the right type. One field holding several phone numbers is rejected.',
   to:{in:{o:1,text:'Phone: 98…, 97…',d:.1},x:{o:1,d:.6},why:{o:1,text:'domain: not atomic',d:.6}}},
  {cap:'<b>Key integrity</b>: every row must be unique. A second employee with EID 01 is rejected.',
   to:{in:{text:'EID 01 (already exists)'},x:{o:1},why:{text:'key: duplicate primary key'}}},
  {cap:'<b>Entity integrity</b>: the primary key cannot be NULL. Sony with no EID is rejected.',
   to:{in:{text:'EID NULL · Sony'},why:{text:'entity integrity: primary key is NULL'}}},
  {cap:'<b>Referential integrity</b>: a foreign key must match an existing primary key (or be NULL). DNO 22 is rejected when there is no Department 22.',
   to:{in:{text:'EID 05 · DNO 22'},why:{text:'referential: no Department 22'},ct:{o:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'Insert a new employee. Department has DNO 12 (Science) and 14 (English); existing EIDs are 01 and 02.',
 inputs:[{id:'eid',label:'EID',type:'select',options:['03','01 (exists)','NULL'],value:0},{id:'nm',label:'Name',type:'select',options:['Vivian','Vivian, Rose (two names in one field)'],value:0},{id:'dno',label:'DNO',type:'select',options:['14','22 (no such dept)','NULL'],value:0}],
 compute:v=>{const errs=[];if(v.nm)errs.push('Domain: non-atomic value');if(v.eid===1)errs.push('Key integrity: EID 01 repeated');if(v.eid===2)errs.push('Entity integrity: primary key NULL');if(v.dno===1)errs.push('Referential integrity: DNO 22 not in Department');
  const nr=[['03','01','NULL'][v.eid],['Vivian','Vivian, Rose'][v.nm],['14','22','NULL'][v.dno]];
  const rows=[['01','Divine','12'],['02','Dino','14']].concat([nr]);
  return{svg:CT(rows,(ri)=>ri===2&&errs.length)+tb(['DNO','DeptName'],[[12,'Science'],[14,'English']]),outs:[['Result',errs.length?'REJECTED':'accepted',''],['Constraint(s) violated',errs.join('; ')||'none','']],note:v.dno===2&&!errs.length?'A NULL foreign key is allowed: the employee simply has no department yet.':'Any one violation rejects the whole INSERT.'};}},
example:{title:'The book\'s four violation examples',
 html:`<p><b>Domain:</b> Name = "Vikas Dutta" in one field meant to be atomic, or two phone numbers in Phone.</p>${CT([['01','Vikas','6000000009'],['02','Paul','9000000009'],['01','Tuhin','9234567892']],(ri,ci)=>ri===2&&ci===0)}<p><b>Key integrity:</b> EID 01 repeated.</p>${CT([['01','Vikas','8000900099'],['02','Paul','6000000009'],['NULL','Sony','9234567890']],(ri,ci)=>ri===2&&ci===0)}<p><b>Entity integrity:</b> primary key missing.</p>${CT([['01','Divine','12'],['02','Dino','22'],['04','Vivian','14']],(ri,ci)=>ri===1&&ci===2)}<p><b>Referential integrity:</b> DNO 22 does not exist in Department(12, 14).</p>`},
compare:{title:'Key integrity vs entity integrity',intro:'Both are about the primary key.',
 items:[{label:'Key integrity',html:'<p>Key values must be <mark class="d">unique</mark>.</p>',effect:'no repeated EID.'},
  {label:'Entity integrity',html:'<p>Primary key must <mark class="d">not be NULL</mark>.</p>',effect:'every row has an EID.'}],
 rule:'Key: no duplicates. Entity: no blanks.'},
quiz:[{q:'An Employee row with DNO 22 when Department has only 12 and 14 violates:',options:['referential integrity','entity integrity','domain constraint','key integrity'],answer:0,explain:'FK must exist.',miss:{1:'PK NULL.',2:'Type/atomic.',3:'Duplicate key.'},hint:'Reference.'},
 {q:'A primary key value missing (NULL) violates:',options:['entity integrity','referential integrity','implicit constraint','none'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Entity.'},
 {q:'NOT NULL and PRIMARY KEY written in CREATE TABLE are:',options:['explicit (schema-based) constraints','implicit constraints','semantic constraints','views'],answer:0,explain:'Declared in DDL.',miss:{1:'Built-in.',2:'Application level.',3:'No.'},hint:'Written by user.'},
 {q:'Can a foreign key be NULL?',options:['Yes, but it cannot hold an invalid value','No, never','Only if it is also the primary key','Only in views'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Allowed.'}],
exam:[{q:'Q. Explain the constraints of the relational model.',marks:'10 marks',a:'<p>Constraints keep data accurate and consistent; violating operations are rejected. <b>Categories:</b> implicit (built-in, e.g. unique column names), explicit/schema-based (declared in DDL: NOT NULL, PK, UNIQUE), application-based/semantic (enforced by programs, e.g. age > 16).</p><p><b>1. Domain:</b> atomic values from a defined domain; no composite/multi-valued attributes. <b>2. Key integrity:</b> every tuple unique; one primary key chosen from candidate keys; no NULL. Example: EID 01 repeated violates it. <b>3. Entity integrity:</b> primary key cannot be NULL. <b>4. Referential integrity:</b> foreign key must match an existing primary key (may be NULL). Example: Employee DNO 22 with no Department 22 violates it.</p>'}]});

L({id:'dbms:3.1.4',source:'Introduction to DBMS, Module III, 3.1.4',
core:`<b>Domain constraints</b> are user-defined rules restricting the <b>type of values</b> a column can hold; each column has a domain (numbers, characters, dates, strings). A value that does not fit gives an <b>error</b>, keeping data accurate and consistent; domain constraints also guarantee <b>atomic</b> values. <b>Formula</b>: domain constraint = <b>data type</b> (integer / character / date / time / string ...) + <b>constraint</b> (NOT NULL / UNIQUE / PRIMARY KEY / FOREIGN KEY / CHECK / DEFAULT). <b>Two main types</b>: (1) <b>NOT NULL</b>: the column cannot be NULL; used for essential fields like employee name or roll number: <code>employee_name VARCHAR(30) NOT NULL</code>. (2) <b>CHECK</b>: a condition every row must satisfy; restricts range or specific values; violating rows are rejected: <code>roll_no INT CHECK (roll_no > 0)</code>.`,
terms:[['NOT NULL','value must be present'],['CHECK','condition every row must satisfy'],['Data type','INT, VARCHAR, DATE...'],['Atomic','single indivisible value']],
analogy:{title:'an online exam registration form',
 story:`<p>The "Name" box has a red star: you cannot submit it empty (NOT NULL). The "Age" box accepts only numbers (data type) and only 17 to 25 (CHECK). If you type "twenty" or 40, the form shows an error and does not submit.</p>`,
 map:[['Red star field','NOT NULL'],['Numbers only','data type'],['Age 17 to 25 only','CHECK constraint'],['Error message, no submit','DBMS rejects the row']],
 limit:'a web form can be bypassed; a database constraint cannot, which is why both are used.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Domain constraints: a data type plus a rule. NOT NULL and CHECK in action.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Domain constraints'},
  {id:'fm',kind:'box',x:480,y:120,w:700,h:50,text:'domain constraint = data type + constraint',size:17,fill:'#e4edf6'},
  {id:'sq',kind:'box',x:480,y:210,w:700,h:46,text:'employee_name VARCHAR(30) NOT NULL',size:15,fill:'#ffffff'},
  {id:'a',kind:'box',x:300,y:310,w:260,h:46,text:'name = \'Ravi\'',size:15,fill:'#ffffff',o:0},
  {id:'b',kind:'box',x:660,y:310,w:260,h:46,text:'name = NULL',size:15,fill:'#ffffff',o:0},
  {id:'ok',art:'check',x:300,y:380,s:.55,o:0},
  {id:'no',art:'cross',x:660,y:380,s:.55,o:0},
  {id:'nt',kind:'text',x:480,y:460,size:14,o:0,text:'a value that does not fit gives an error, so data stays accurate and atomic'}
 ],
 steps:[
  {cap:'Every column has a <b>domain</b>: numbers, characters, dates. A domain constraint is the <b>data type</b> plus a <b>rule</b>.',to:{}},
  {cap:'<b>NOT NULL</b>: the column must always have a value. Use it for essential fields such as the employee\'s name.',
   to:{a:{o:1,d:.1},ok:{o:1,d:.4},b:{o:1,d:.7},no:{o:1,d:1}}},
  {cap:'<b>CHECK</b>: every row must satisfy a condition. roll_no must be greater than 0, so −3 is rejected.',
   to:{sq:{text:'roll_no INT CHECK (roll_no > 0)'},a:{text:'roll_no = 12'},b:{text:'roll_no = −3'},nt:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Choose the column rules, then a row to insert.',
 inputs:[{id:'nn',label:'employee_name NOT NULL',type:'toggle',value:true},{id:'ck',label:'CHECK (roll_no > 0)',type:'toggle',value:true},{id:'name',label:'employee_name',type:'select',options:['Riya','(empty / NULL)'],value:1},{id:'roll',label:'roll_no',type:'select',options:['7','0','-3','\'seven\''],value:2}],
 compute:v=>{const errs=[];if(v.roll===3)errs.push('data type: \'seven\' is not an INT');if(v.nn&&v.name===1)errs.push('NOT NULL: employee_name is NULL');if(v.ck&&(v.roll===1||v.roll===2))errs.push('CHECK: roll_no > 0 is false');
  const ddl='CREATE TABLE employee (\n  roll_no INT'+(v.ck?' CHECK (roll_no > 0)':'')+',\n  employee_name VARCHAR(30)'+(v.nn?' NOT NULL':'')+' );';
  return{svg:'<pre style="font-size:13px">'+ddl+'</pre>'+tb(['roll_no','employee_name','result'],[[['7','0','-3','\'seven\''][v.roll],['Riya','NULL'][v.name],errs.length?'rejected':'stored']],(ri,ci)=>ci===2?(errs.length?'#f4c7c3':'#cfe3c8'):null),outs:[['Errors',errs.join('; ')||'none','']],note:!v.ck&&(v.roll===1||v.roll===2)?'Without the CHECK, a meaningless roll number got in. That is why domain constraints matter.':'Domain constraint = data type + constraint.'};}},
example:{title:'Book examples',
 html:`<pre>CREATE TABLE employee (
  employee_id   VARCHAR(30),
  employee_name VARCHAR(30) NOT NULL,
  salary        NUMBER );

CREATE TABLE student (
  roll_no INT CHECK (roll_no > 0),
  name    VARCHAR(50) );

INSERT INTO student VALUES (-4, 'Amit');
-- ERROR: check constraint violated</pre>`},
compare:{title:'NOT NULL vs CHECK',intro:'The two domain constraint types in the book.',
 items:[{label:'NOT NULL',html:'<p>Value must <mark class="d">exist</mark>.</p>',effect:'blocks empty fields.'},
  {label:'CHECK',html:'<p>Value must satisfy a <mark class="d">condition</mark>.</p>',effect:'blocks out-of-range values.'}],
 rule:'NOT NULL: is it there? CHECK: is it sensible?'},
quiz:[{q:'Which constraint stops a roll number of -4?',options:['CHECK (roll_no > 0)','NOT NULL','UNIQUE','DEFAULT'],answer:0,explain:'Condition on values.',miss:{1:'Only stops empty values.',2:'Only stops duplicates.',3:'Gives a default.'},hint:'Condition.'},
 {q:'Domain constraint is made of:',options:['data type + constraint','table + view','row + column','PK + FK only'],answer:0,explain:'Book formula.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Type +.'},
 {q:'employee_name VARCHAR(30) NOT NULL means:',options:['every employee must have a name','names must be unique','names default to blank','name is the primary key'],answer:0,explain:'No NULLs.',miss:{1:'UNIQUE.',2:'No.',3:'No.'},hint:'Must exist.'}],
exam:[{q:'Q. What are domain constraints? Explain NOT NULL and CHECK.',marks:'5 marks',a:'<p><b>Domain constraints</b> restrict the type of values a column can hold; each column has a domain and values must be atomic. Domain constraint = data type + constraint (NOT NULL, UNIQUE, PK, FK, CHECK, DEFAULT).</p><p><b>NOT NULL:</b> the column cannot have NULL; e.g. <code>employee_name VARCHAR(30) NOT NULL</code>.</p><p><b>CHECK:</b> a condition every row must satisfy; e.g. <code>roll_no INT CHECK (roll_no > 0)</code> rejects non-positive roll numbers.</p>'}]});

L({id:'dbms:3.1.5',source:'Introduction to DBMS, Module III, 3.1.5',
core:`<b>Key constraints</b> ensure each tuple can be <b>uniquely identified</b>, keeping uniqueness, validity and integrity. A table may have several <b>candidate keys</b>; one is chosen as the <b>primary key</b>, preferably the one with the <b>fewest attributes</b>. NULL is not allowed in a primary key, so NOT NULL is part of key constraints. <b>Six types</b>: (1) <b>NOT NULL</b>: no NULLs (ID, NAME NOT NULL). (2) <b>UNIQUE</b>: all values in the column distinct; a table can have <b>many</b> UNIQUE columns. (3) <b>PRIMARY KEY</b> = <b>NOT NULL + UNIQUE</b>; <b>only one</b> per table. (4) <b>FOREIGN KEY</b>: column referring to another table's primary key; keeps referential integrity (<code>FOREIGN KEY (C_ID) REFERENCES Customers(C_ID)</code>: every order belongs to an existing customer). (5) <b>CHECK</b>: values must satisfy a condition (<code>AGE INT CHECK (AGE >= 18)</code>). (6) <b>DEFAULT</b>: value used when none is given (<code>AGE INT DEFAULT 18</code>).`,
terms:[['Candidate key','any minimal unique identifier'],['Primary key','chosen candidate key; NOT NULL + UNIQUE'],['UNIQUE','no duplicates; many per table'],['FOREIGN KEY','refers to another table\'s PK'],['CHECK','condition'],['DEFAULT','value if none supplied']],
analogy:{title:'the college ID card office',
 story:`<p>Every card must show a name (NOT NULL). No two students can share an email (UNIQUE), and no two can share a phone either (a second UNIQUE). The enrolment number is THE official identifier: always filled, never repeated, only one such number (PRIMARY KEY). The course code printed on the card must be a real course (FOREIGN KEY). Age must be at least 18 (CHECK). If you leave "Nationality" blank, it prints "Indian" (DEFAULT).</p>`,
 map:[['Name must be printed','NOT NULL'],['Email and phone not shared','UNIQUE (many allowed)'],['Enrolment number','PRIMARY KEY (one only)'],['Course code must exist','FOREIGN KEY'],['Age ≥ 18','CHECK'],['Blank nationality → Indian','DEFAULT']],
 limit:'UNIQUE columns may still contain NULL in most databases; a primary key never can.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The six key constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK and DEFAULT.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Key constraints'},
  {id:'c1',kind:'box',x:250,y:130,w:380,h:60,text:'NOT NULL',sub:'ID, NAME must have a value',size:16,fill:'#e4edf6',o:0},
  {id:'c2',kind:'box',x:710,y:130,w:380,h:60,text:'UNIQUE',sub:'all values different · many per table',size:16,fill:'#e4edf6',o:0},
  {id:'c3',kind:'box',x:480,y:230,w:520,h:60,text:'PRIMARY KEY = NOT NULL + UNIQUE',sub:'only one per table · fewest attributes preferred',size:16,fill:'#eaf2e6',o:0},
  {id:'p1',kind:'text',x:250,y:195,size:20,o:0,text:'+'},
  {id:'c4',kind:'box',x:480,y:330,w:620,h:60,text:'FOREIGN KEY (C_ID) REFERENCES Customers(C_ID)',sub:'every order belongs to a real customer',size:15,fill:'#fdf3d8',o:0},
  {id:'c5',kind:'box',x:250,y:430,w:380,h:60,text:'CHECK',sub:'AGE INT CHECK (AGE >= 18)',size:16,fill:'#f3eadb',o:0},
  {id:'c6',kind:'box',x:710,y:430,w:380,h:60,text:'DEFAULT',sub:'AGE INT DEFAULT 18',size:16,fill:'#f3eadb',o:0}
 ],
 steps:[
  {cap:'<b>NOT NULL</b> forbids empty values. <b>UNIQUE</b> forbids repeats, and a table can have many unique columns.',to:{c1:{o:1,d:.1},c2:{o:1,d:.4}}},
  {cap:'Put them together and you get the <b>PRIMARY KEY</b>: not null and unique. Only one per table.',to:{c3:{o:1,d:.2}}},
  {cap:'A <b>FOREIGN KEY</b> must refer to another table\'s primary key, so no order points to a missing customer.',to:{c4:{o:1,d:.2}}},
  {cap:'<b>CHECK</b> enforces a condition, and <b>DEFAULT</b> fills in a value when none is given.',to:{c5:{o:1,d:.2},c6:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Student(ID PRIMARY KEY, EMAIL UNIQUE, AGE CHECK (AGE >= 18) DEFAULT 18, COURSE FOREIGN KEY → Course). Existing: ID 1, email a@x.in. Courses: BCA, MCA.',
 inputs:[{id:'id',label:'ID',type:'select',options:['2','1 (taken)','NULL'],value:0},{id:'em',label:'EMAIL',type:'select',options:['b@x.in','a@x.in (taken)'],value:0},{id:'ag',label:'AGE',type:'select',options:['20','16','(not given)'],value:2},{id:'co',label:'COURSE',type:'select',options:['BCA','PhD (no such course)'],value:0}],
 compute:v=>{const errs=[];if(v.id===1)errs.push('PRIMARY KEY: duplicate ID');if(v.id===2)errs.push('PRIMARY KEY: NULL not allowed');if(v.em===1)errs.push('UNIQUE: email already used');if(v.ag===1)errs.push('CHECK: AGE >= 18 false');if(v.co===1)errs.push('FOREIGN KEY: course not found');
  const age=['20','16','18 (DEFAULT)'][v.ag];
  return{svg:tb(['ID','EMAIL','AGE','COURSE'],[[1,'a@x.in',19,'BCA'],[['2','1','NULL'][v.id],['b@x.in','a@x.in'][v.em],age,['BCA','PhD'][v.co]]],(ri)=>ri===1?(errs.length?'#f4c7c3':'#cfe3c8'):null),outs:[['Result',errs.length?'rejected':'inserted',''],['Constraint(s) fired',errs.join('; ')||'none',''],['AGE stored',errs.length?'-':age,'']],note:v.ag===2?'No AGE given, so DEFAULT 18 was used (and it passes the CHECK).':'PRIMARY KEY = NOT NULL + UNIQUE.'};}},
example:{title:'All six key constraints in one script',
 html:`<pre>CREATE TABLE Customers (
  C_ID INT PRIMARY KEY,
  NAME VARCHAR(20) NOT NULL );
CREATE TABLE Student (
  ID      INT PRIMARY KEY,
  NAME    VARCHAR(20) NOT NULL,
  EMAIL   VARCHAR(40) UNIQUE,
  AGE     INT DEFAULT 18 CHECK (AGE >= 18) );
CREATE TABLE Orders (
  O_ID INT PRIMARY KEY,
  C_ID INT,
  FOREIGN KEY (C_ID) REFERENCES Customers(C_ID) );</pre>`},
compare:{title:'UNIQUE vs PRIMARY KEY',intro:'Both stop duplicates.',
 items:[{label:'UNIQUE',html:'<p>No duplicates; <mark class="d">many per table</mark>; NULL usually allowed.</p>',effect:'email, phone.'},
  {label:'PRIMARY KEY',html:'<p>No duplicates <mark class="d">and no NULL</mark>; <mark class="d">one per table</mark>.</p>',effect:'the official identifier.'}],
 rule:'PRIMARY KEY = UNIQUE + NOT NULL, once per table.'},
quiz:[{q:'PRIMARY KEY is a combination of:',options:['NOT NULL and UNIQUE','CHECK and DEFAULT','UNIQUE and FOREIGN KEY','NOT NULL and DEFAULT'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Present + distinct.'},
 {q:'How many UNIQUE columns can a table have?',options:['many','only one','none','exactly two'],answer:0,explain:'Book.',miss:{1:'That is PK.',2:'No.',3:'No.'},hint:'More than one.'},
 {q:'AGE INT DEFAULT 18 means:',options:['if no age is given, 18 is stored','age must be 18','age cannot be 18','age is the key'],answer:0,explain:'Book.',miss:{1:'That would be CHECK.',2:'No.',3:'No.'},hint:'Default.'},
 {q:'Which candidate key should become the primary key, as a rule of thumb?',options:['the one with the fewest attributes','the longest one','a random one','the foreign key'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Minimal.'}],
exam:[{q:'Q. Explain key constraints with SQL examples.',marks:'5 marks',a:'<p>Key constraints ensure every tuple is uniquely identifiable. One candidate key (fewest attributes) is chosen as primary key.</p><p><b>NOT NULL:</b> <code>NAME VARCHAR(10) NOT NULL</code>. <b>UNIQUE:</b> <code>ID INT UNIQUE</code>; many per table. <b>PRIMARY KEY:</b> NOT NULL + UNIQUE, one per table: <code>ID INT PRIMARY KEY</code>. <b>FOREIGN KEY:</b> <code>FOREIGN KEY (C_ID) REFERENCES Customers(C_ID)</code>. <b>CHECK:</b> <code>AGE INT CHECK (AGE >= 18)</code>. <b>DEFAULT:</b> <code>AGE INT DEFAULT 18</code>.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:3.1.6',source:'Introduction to DBMS, Module III, 3.1.6',
core:`<b>Referential key constraint</b>: enforces a link between two tables through a <b>foreign key</b>. A value in the <b>referencing table</b> (child, holds the FK) must correspond to an existing value in the <b>referenced table</b> (parent, holds the PK). The referenced table must define its primary key <b>before</b> the FK relationship can be created. This preserves <b>referential integrity</b>. <b>Purpose:</b> data consistency between related tables; prevent <b>orphan records</b> (child rows that point to non-existent parents); enforce logical relationships. <b>Example:</b> Manufacturer(Manufacturer_No PK, Name, Telephone) is referenced; Product(Product_No PK, Manufacturer_No FK, Product_Name) is referencing. <code>FOREIGN KEY (Manufacturer_No) REFERENCES Manufacturer(Manufacturer_No)</code> means every product belongs to a valid manufacturer. <b>Key points:</b> an FK value must match a PK value in the referenced table <b>or be NULL</b>; if a referenced PK is deleted or updated, actions such as <b>ON DELETE CASCADE</b> keep integrity automatically.`,
terms:[['Referenced table','parent; holds the primary key'],['Referencing table','child; holds the foreign key'],['Foreign key','child column that points to the parent PK'],['Referential integrity','every FK value matches a PK or is NULL'],['Orphan record','child row whose parent does not exist'],['ON DELETE CASCADE','deleting the parent deletes its children']],
analogy:{title:'a library issue register',
 story:`<p>The library keeps a <b>member list</b> (each member has a card number) and an <b>issue register</b> where each line says which card number borrowed which book. The librarian will not write a line for card 999 if no such member exists, otherwise nobody could be fined for that book. If a member leaves, the librarian must decide: refuse until the books come back, or strike out all their lines too.</p>`,
 map:[['Member list','referenced (parent) table'],['Issue register','referencing (child) table'],['Card number in the register','foreign key'],['Line for a card that does not exist','orphan record (blocked)'],['Strike out their lines when they leave','ON DELETE CASCADE']],
 limit:'A real register might allow a blank card number for a walk-in; in SQL that is an FK set to NULL, which is allowed.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A foreign key must point to a real row in the parent table. No orphans allowed.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Referential integrity'},
  {id:'pl',kind:'text',x:240,y:95,size:15,text:'Manufacturer (parent, PK)'},
  {id:'p1',kind:'box',x:240,y:140,w:300,h:40,text:'M1 | Tata | 022…',size:14,fill:'#e4edf6'},
  {id:'p2',kind:'box',x:240,y:182,w:300,h:40,text:'M2 | Bajaj | 020…',size:14,fill:'#e4edf6'},
  {id:'cl',kind:'text',x:720,y:95,size:15,text:'Product (child, FK)'},
  {id:'c1',kind:'box',x:720,y:140,w:300,h:40,text:'P1 | M1 | Truck',size:14,fill:'#fdf3d8'},
  {id:'c2',kind:'box',x:720,y:182,w:300,h:40,text:'P2 | M2 | Scooter',size:14,fill:'#fdf3d8'},
  {id:'k1',kind:'flow',x0:570,y0:140,x1:390,y1:140,art:'dot',n:1,period:1.3,arc:0},
  {id:'k2',kind:'flow',x0:570,y0:182,x1:390,y1:182,art:'dot',n:1,period:1.3,arc:0},
  {id:'c3',kind:'box',x:720,y:224,w:300,h:40,text:'P3 | M9 | Car',size:14,fill:'#f8e3dc',o:0},
  {id:'x',art:'cross',x:510,y:224,s:.55,o:0},
  {id:'or',kind:'text',x:480,y:300,size:15,o:0,text:'no Manufacturer M9 → orphan row → rejected'},
  {id:'sq',kind:'box',x:480,y:380,w:780,h:46,text:'FOREIGN KEY (Manufacturer_No) REFERENCES Manufacturer(Manufacturer_No)',size:14,fill:'#ffffff',o:0},
  {id:'cs',kind:'text',x:480,y:450,size:14,o:0,text:'delete M1 with ON DELETE CASCADE → P1 is deleted too'}
 ],
 steps:[
  {cap:'Product (the <b>child</b>) holds a foreign key that points to Manufacturer (the <b>parent</b>). The parent must define its primary key first.',to:{}},
  {cap:'Inserting a product for manufacturer M9, which does not exist, would create an <b>orphan</b> record. The DBMS rejects it.',to:{c3:{o:1,d:.1},x:{o:1,d:.6},or:{o:1,d:.8}}},
  {cap:'An FK value must match a parent PK or be NULL. Actions like <b>ON DELETE CASCADE</b> keep things consistent when a parent row is deleted.',
   to:{c3:{o:0},x:{o:0},or:{o:0},sq:{o:1,d:.1},p1:{o:.3,d:.6},c1:{o:.3,d:.9},k1:{o:0,d:.6},cs:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Insert a row into Product. Manufacturer holds 1111 (Apex) and 2222 (Deluxe).',
 inputs:[{id:'mn',label:'Manufacturer_No in new Product row',type:'select',options:['1111','2222','3333','NULL'],value:0}],
 compute:v=>{const val=['1111','2222','3333','NULL'][v.mn];const ok=v.mn!==2;
  return{svg:tb(['Product_No','Manufacturer_No','Product_Name'],[[210,1111,'Curtain'],[311,1111,'Carpet'],[410,2222,'Tray (Office Use)'],[420,2222,'Chair (Office Use)'],[500,val,'Desk']],(ri,ci)=>ri===4?(ok?'#cfe3c8':'#f4c7c3'):(ci===1&&String(ri<2?1111:2222)===val?'#fbe9b7':null)),outs:[['Result',ok?'inserted':'rejected',''],['Why',v.mn===2?'3333 is not in Manufacturer: orphan':v.mn===3?'FK may be NULL':'value matches a parent PK','']],note:'Rule: FK must match a parent PK value, or be NULL.'};}},
example:{title:'Manufacturer and Product in SQL',
 html:`<pre>CREATE TABLE Manufacturer (
  Manufacturer_No   INT PRIMARY KEY,
  Manufacturer_Name VARCHAR(50),
  Telephone_Number  VARCHAR(15) );

CREATE TABLE Product (
  Product_No      INT PRIMARY KEY,
  Manufacturer_No INT,
  Product_Name    VARCHAR(50),
  FOREIGN KEY (Manufacturer_No)
    REFERENCES Manufacturer(Manufacturer_No) );

INSERT INTO Product VALUES (210, 1111, 'Curtain');  -- ok
INSERT INTO Product VALUES (999, 3333, 'Lamp');     -- error: no parent 3333</pre><p>Manufacturer must be created first, because Product refers to it.</p>`},
compare:{title:'Referenced table vs referencing table',intro:'Same link, seen from each end.',
 items:[{label:'Referenced (parent)',html:'<p>Holds the <mark class="d">primary key</mark> (Manufacturer). Created <mark class="d">first</mark>. Deleting a row here may break children.</p>',effect:'source of valid values.'},
  {label:'Referencing (child)',html:'<p>Holds the <mark class="d">foreign key</mark> (Product). Created <mark class="d">second</mark>. Inserting a row here may create an orphan.</p>',effect:'must point to a real parent.'}],
 rule:'Parent has the PK, child has the FK; the child must point to a parent that exists (or NULL).'},
quiz:[{q:'In Manufacturer/Product, which is the referencing table?',options:['Product','Manufacturer','both','neither'],answer:0,explain:'Product holds the foreign key.',miss:{1:'Manufacturer holds the PK: it is referenced.',2:'Only one side holds the FK.',3:'No.'},hint:'Who holds the FK?'},
 {q:'An orphan record is:',options:['a child row referring to a parent that does not exist','a parent with no children','a row with NULL in every column','a duplicate primary key'],answer:0,explain:'Book: rows in a child table referencing non-existent parent rows.',miss:{1:'That is normal and allowed.',2:'No.',3:'That is a key violation.'},hint:'Child without parent.'},
 {q:'A foreign key value must be:',options:['a matching parent PK value or NULL','always NULL','unique in the child table','greater than the PK'],answer:0,explain:'Book key point.',miss:{1:'No.',2:'Many products can share one manufacturer.',3:'No.'},hint:'Match or NULL.'},
 {q:'Which table must define its primary key before the FK can be created?',options:['the referenced table','the referencing table','either','neither'],answer:0,explain:'Book.',miss:{1:'No, the child refers to it.',2:'No.',3:'No.'},hint:'Parent first.'}],
exam:[{q:'Q. What is a referential key constraint? Explain with an example.',marks:'5 marks',a:'<p>A referential key constraint enforces a link between two tables using a foreign key. The foreign key in the referencing (child) table points to the primary key of the referenced (parent) table, and every FK value must match an existing PK value or be NULL. This keeps referential integrity, prevents orphan records and enforces logical relationships.</p><p><b>Example:</b> Manufacturer(Manufacturer_No PK, Name, Phone) and Product(Product_No PK, Manufacturer_No FK, Product_Name). <code>FOREIGN KEY (Manufacturer_No) REFERENCES Manufacturer(Manufacturer_No)</code>. A product with Manufacturer_No 3333 is rejected because no such manufacturer exists. If a manufacturer is deleted, ON DELETE CASCADE can remove its products automatically.</p>'}]});

L({id:'dbms:3.1.7',source:'Introduction to DBMS, Module III, 3.1.7',
core:`Three <b>update operations</b>: <b>Insert, Delete, Update (modify)</b>. The DBMS checks that no <b>domain, key, entity integrity or referential integrity</b> constraint is violated. <b>Insert</b> can violate: domain (wrong type/value), key (duplicate PK), entity integrity (PK NULL), referential integrity (FK points to a missing row). Usually the DBMS <b>rejects</b> the insert with an error. <b>Delete</b> can violate only <b>referential integrity</b> (others refer to the deleted row). Options: <b>RESTRICT</b> (reject), <b>CASCADE</b> (delete referencing rows too), <b>SET NULL / SET DEFAULT</b> (change the referencing FKs). <b>Update</b>: changing a <b>non-key</b> attribute is usually safe (only domain checked); changing a <b>primary key</b> is risky (entity integrity, cascading updates); changing a <b>foreign key</b> can violate referential integrity if the new value does not exist (new Dept_ID must exist in Department). <b>Transaction</b>: one or more operations executed as a single logical unit; <b>atomicity</b> means all changes or none (fund transfer: debit sender and credit receiver together).`,
terms:[['Insert','add tuples; may violate all four constraints'],['Delete','remove tuples; may violate referential integrity'],['Update','modify attribute values'],['RESTRICT','reject the violating operation'],['CASCADE','propagate delete/update to dependents'],['SET NULL / DEFAULT','set referencing FKs to NULL or default'],['Transaction','operations as one unit; all or none']],
analogy:{title:'a class attendance register',
 story:`<p>Adding a new student line with no roll number, or a roll number already used, is refused (insert: entity/key). Writing "age = blue" is refused (domain). Writing section "Z" when only A and B exist is refused (referential). If section B is closed, the office can refuse to close it while students are in it (restrict), remove those students too (cascade), or mark their section as blank (set null). Moving a student from section A to B is a single entry that must be fully done, never half done (transaction).</p>`,
 map:[['Blank or repeated roll number','entity integrity / key violation'],['Age = blue','domain violation'],['Section Z','referential violation'],['Refuse / remove / blank','RESTRICT / CASCADE / SET NULL'],['Section change fully or not at all','transaction (atomicity)']],
 limit:'A register clerk can bend rules; a DBMS enforces them every time, automatically.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What can go wrong on insert, delete and update, and what the DBMS does about it.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Insert: four ways to fail'},
  {id:'i1',kind:'box',x:250,y:130,w:380,h:50,text:'domain: wrong type or value',size:14,fill:'#f8e3dc',o:0},
  {id:'i2',kind:'box',x:710,y:130,w:380,h:50,text:'key: duplicate primary key',size:14,fill:'#f8e3dc',o:0},
  {id:'i3',kind:'box',x:250,y:200,w:380,h:50,text:'entity integrity: PK is NULL',size:14,fill:'#f8e3dc',o:0},
  {id:'i4',kind:'box',x:710,y:200,w:380,h:50,text:'referential: FK points nowhere',size:14,fill:'#f8e3dc',o:0},
  {id:'ir',kind:'text',x:480,y:270,size:15,o:0,text:'usual result: the insert is rejected with an error'},
  {id:'d',kind:'box',x:250,y:150,w:300,h:56,text:'Department 5',sub:'3 employees refer to it',size:15,fill:'#e4edf6',o:0},
  {id:'o1',kind:'box',x:700,y:110,w:360,h:44,text:'RESTRICT: refuse the delete',size:14,fill:'#ffffff',o:0},
  {id:'o2',kind:'box',x:700,y:165,w:360,h:44,text:'CASCADE: delete the employees too',size:14,fill:'#ffffff',o:0},
  {id:'o3',kind:'box',x:700,y:220,w:360,h:44,text:'SET NULL / SET DEFAULT on their FK',size:14,fill:'#ffffff',o:0},
  {id:'u',kind:'text',x:480,y:330,size:15,o:0,text:'update: non-key safe · PK risky · new FK value must exist'},
  {id:'tr',kind:'box',x:480,y:300,w:620,h:60,text:'Transaction: debit A + credit B together',sub:'atomicity: all changes or none',size:15,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'An <b>insert</b> can break any of four constraints: domain, key, entity integrity or referential integrity. Usually the DBMS rejects it.',
   to:{i1:{o:1,d:.1},i2:{o:1,d:.3},i3:{o:1,d:.5},i4:{o:1,d:.7},ir:{o:1,d:1}}},
  {cap:'A <b>delete</b> can only break referential integrity, when other rows still point to the deleted one. Three choices: <b>restrict</b>, <b>cascade</b> or <b>set null/default</b>.',
   to:{title:{text:'Delete: who still points here?'},i1:{o:0},i2:{o:0},i3:{o:0},i4:{o:0},ir:{o:0},d:{o:1,d:.1},o1:{o:1,d:.4},o2:{o:1,d:.6},o3:{o:1,d:.8}}},
  {cap:'An <b>update</b> to a non-key column is usually safe. Changing a primary key or a foreign key needs the same checks. A <b>transaction</b> groups changes so all happen or none do.',
   to:{title:{text:'Update and transactions'},d:{o:0},o1:{o:0},o2:{o:0},o3:{o:0},u:{o:1,y:200,d:.2},tr:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Employee(Emp_ID PK, Dept_ID FK → Department). Department holds D1, D2. Works_On references Emp_ID 7. Pick an operation and the action rule.',
 inputs:[{id:'op',label:'Operation',type:'select',options:['INSERT Emp 8, Dept D1','INSERT Emp NULL, Dept D1','INSERT Emp 7 (exists), Dept D2','UPDATE Emp 7 Dept → D9','DELETE Emp 7'],value:4},{id:'ac',label:'On delete',type:'select',options:['RESTRICT','CASCADE','SET NULL'],value:0}],
 compute:v=>{const r=[['accepted','no constraint broken'],['rejected','entity integrity: PK NULL'],['rejected','key constraint: duplicate PK'],['rejected','referential: D9 not in Department'],null][v.op];
  let res,why,wo=[['7','P1'],['7','P2']];
  if(r){res=r[0];why=r[1];}else{if(v.ac===0){res='rejected';why='RESTRICT: Works_On still refers to Emp 7';}else if(v.ac===1){res='deleted';why='CASCADE: Works_On rows for 7 also deleted';wo=[];}else{res='deleted';why='SET NULL: Works_On.Emp_ID set to NULL';wo=[['NULL','P1'],['NULL','P2']];}}
  return{svg:'<p><b>Works_On after</b></p>'+tb(['Emp_ID','Project'],wo.length?wo:[['(empty)','']],(ri)=>v.op===4&&v.ac>0?'#fbe9b7':null),outs:[['Result',res,''],['Reason',why,'']],note:'Insert can break any of the four constraints; delete can break only referential integrity.'};}},
example:{title:'Book examples, with the result of each',
 html:`<pre>-- Insert: entity integrity (PK NULL)
INSERT INTO Employee VALUES ('Cecilia','F','Kolonsky', NULL,
  '1960-04-05','6537 Windy Lane, TX', 28000, NULL);
-- rejected: primary key cannot be NULL

-- Insert: key constraint (duplicate SSN)
INSERT INTO Employee VALUES ('Alicia','Z','Zelaya','999887777',
  '1960-04-05','6537 Windy Lane, TX', 28000,'987654321', 4);
-- rejected: SSN 999887777 already exists

-- Delete with a rule chosen at design time
FOREIGN KEY (Emp_ID) REFERENCES Employee(Emp_ID)
  ON DELETE CASCADE      -- or ON DELETE SET NULL / RESTRICT

-- Transaction: fund transfer, all or nothing
BEGIN;
UPDATE Account SET bal = bal - 500 WHERE no = 'A';
UPDATE Account SET bal = bal + 500 WHERE no = 'B';
COMMIT;</pre><p>Note: the book's two Employee inserts have different numbers of values (8 and 9). Both rows need the same column count as the table; the point of each example is the constraint it breaks.</p>`},
compare:{title:'RESTRICT vs CASCADE vs SET NULL',intro:'Deleting Employee 7, who is referenced in Works_On.',
 items:[{label:'RESTRICT',html:'<p>The delete is <mark class="d">rejected</mark>; nothing changes.</p>',effect:'safest; user must clean up children first.'},
  {label:'CASCADE',html:'<p>Employee 7 <mark class="d">and all Works_On rows for 7</mark> are deleted.</p>',effect:'automatic, but can delete a lot.'},
  {label:'SET NULL / DEFAULT',html:'<p>Employee 7 is deleted; Works_On rows stay with Emp_ID <mark class="d">NULL (or default)</mark>.</p>',effect:'keeps child rows, loses the link.'}],
 rule:'Restrict refuses, cascade spreads, set null keeps the child but blanks the link.'},
quiz:[{q:'Inserting a row whose primary key is NULL violates:',options:['entity integrity','referential integrity','domain constraint only','nothing'],answer:0,explain:'Book: PK cannot be NULL.',miss:{1:'That is about foreign keys.',2:'No.',3:'It is rejected.'},hint:'Entity = PK.'},
 {q:'Which constraint can a DELETE violate?',options:['referential integrity','domain','key','entity integrity'],answer:0,explain:'Book: delete can violate referential integrity when others reference the row.',miss:{1:'Deleting does not create a bad value.',2:'Deleting cannot create a duplicate.',3:'Deleting cannot create a NULL PK.'},hint:'Others point at it.'},
 {q:'CASCADE on delete means:',options:['referencing rows are deleted too','the delete is refused','FKs become NULL','the PK is changed'],answer:0,explain:'Book.',miss:{1:'That is RESTRICT.',2:'That is SET NULL.',3:'No.'},hint:'Spreads.'},
 {q:'Changing an employee\'s Dept_ID to D9 (not in Department) violates:',options:['referential integrity','entity integrity','key constraint','nothing'],answer:0,explain:'Book: new FK value must exist.',miss:{1:'PK unchanged.',2:'No duplicate.',3:'It is rejected.'},hint:'FK update.'},
 {q:'Atomicity of a transaction means:',options:['all changes happen or none','only the first change happens','changes happen one per day','no constraint checks'],answer:0,explain:'Book: fund transfer example.',miss:{1:'No.',2:'No.',3:'No.'},hint:'All or nothing.'}],
exam:[{q:'Q. Explain update operations and how constraint violations are handled.',marks:'10 marks',a:'<p>Relational databases have three update operations; the DBMS ensures none of them violate domain, key, entity integrity or referential integrity constraints.</p><p><b>1. Insert:</b> adds new tuples. It can violate domain (wrong type), key (duplicate PK), entity integrity (PK NULL) or referential integrity (FK to a missing row). Example: inserting an employee with SSN NULL is rejected; inserting SSN 999887777 again is rejected. The DBMS rejects the insert with an error.</p><p><b>2. Delete:</b> removes tuples. It can violate referential integrity if other tuples reference the deleted one. Options: RESTRICT (reject), CASCADE (delete referencing tuples), SET NULL/SET DEFAULT (change referencing FKs).</p><p><b>3. Update:</b> changing non-key attributes is usually safe (domain check only); changing a PK is risky (entity integrity, cascading); changing an FK fails if the new value does not exist in the referenced table (e.g. new Dept_ID must exist in Department).</p><p><b>Transaction:</b> a set of operations executed as one logical unit with atomicity: all or none, e.g. debit sender and credit receiver together.</p>'}]});
})();
(function(){
const tb=window.dTb;
const LOAN=[['Downtown','L-17',1000],['Redwood','L-23',2000],['Ferry','L-15',1500],['Downtown','L-14',1500],['Mian','L-13',500],['Round','L-11',900],['Perry','L-16',1300]];
const CUST=[['J','M','Harrison'],['S','N','Rye'],['H','M','Harrison'],['C','N','Rye'],['J','A','Brooklyn'],['B','S','Brooklyn']];
L({id:'dbms:3.2.1',source:'Introduction to DBMS, Module III, Unit 3.2 introduction + 3.2.1',
core:`<b>3.2 overview:</b> relational model operations come from <b>relational algebra</b>: <b>relational operators</b> (SELECT σ rows, PROJECT π columns, JOIN ⋈ combine tables), <b>set operations</b> (UNION, INTERSECTION, DIFFERENCE/MINUS, CARTESIAN PRODUCT ×) and <b>join operations</b> (INNER, LEFT, RIGHT, FULL). <b>SQL</b> is the standard language for these in MySQL, Oracle, PostgreSQL: <b>DDL</b> (CREATE, ALTER, DROP, TRUNCATE), <b>DML</b> (SELECT, INSERT, UPDATE, DELETE), <b>DCL</b> (GRANT, REVOKE), <b>TCL</b> (COMMIT, ROLLBACK, SAVEPOINT); plus string functions (UPPER, LOWER, CONCAT, SUBSTRING) and <b>views</b> (virtual tables for simpler queries and security).<br><b>3.2.1 Relational operators:</b> mathematical operations on relations; the base of SQL queries. <b>Selection σ</b> (sigma): <b>unary</b>, picks <b>rows</b> that satisfy a condition; result is a subset of rows. Syntax <code>σ &lt;condition&gt; (Relation)</code>; <code>σ Branch_name="Ferry" (LOAN)</code> → one row (Ferry, L-15, 1500). <b>Projection ∏</b> (pi): <b>unary</b>, picks <b>columns</b>; syntax <code>∏ A1, A2 (Relation)</code>; <code>∏ Name, City (CUSTOMER)</code> drops Street.`,
terms:[['Relational algebra','mathematical operations on tables'],['Selection σ','choose rows by a condition'],['Projection ∏','choose columns'],['Unary','works on one relation'],['DDL / DML / DCL / TCL','define / manipulate / control access / control transactions'],['View','virtual table from a query']],
analogy:{title:'a photocopy of the class marks sheet',
 story:`<p>The teacher has one big marks sheet. <b>Selection</b> is using a highlighter to keep only the rows of students who failed, every column still there. <b>Projection</b> is folding the sheet so only the Name and Total columns show, every student still there. Both work on one sheet (unary) and give you a new, smaller sheet; the original is untouched.</p>`,
 map:[['Keep only failed students','σ (rows)'],['Fold to show Name and Total','∏ (columns)'],['One sheet in, one sheet out','unary operator, result is a relation'],['Original sheet unchanged','operators derive new relations']],
 limit:'A folded sheet still shows repeated names; in pure relational algebra ∏ removes duplicate rows (SQL needs DISTINCT for that).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Selection picks rows, projection picks columns. Both come from relational algebra.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Selection σ: pick rows'},
  {id:'q',kind:'box',x:480,y:105,w:520,h:44,text:'σ Branch_name = "Ferry" (LOAN)',size:16,fill:'#fdf3d8'},
  {id:'h',kind:'box',x:480,y:170,w:480,h:40,text:'Branch_name | Loan_no | Amount',size:14,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:212,w:480,h:38,text:'Downtown | L-17 | 1000',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:252,w:480,h:38,text:'Ferry | L-15 | 1500',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:292,w:480,h:38,text:'Redwood | L-23 | 2000',size:14,fill:'#ffffff'},
  {id:'res',kind:'text',x:480,y:370,size:15,o:0,text:'result: 1 row · same columns'},
  {id:'ph',kind:'box',x:270,y:170,w:380,h:40,text:'Name | Street | City',size:14,fill:'#e4edf6',o:0},
  {id:'p1',kind:'box',x:270,y:212,w:380,h:38,text:'Asha | MG Road | Delhi',size:14,fill:'#ffffff',o:0},
  {id:'p2',kind:'box',x:270,y:252,w:380,h:38,text:'Ravi | Ring Road | Agra',size:14,fill:'#ffffff',o:0},
  {id:'q0',kind:'box',x:740,y:170,w:260,h:40,text:'Name | City',size:14,fill:'#eaf2e6',o:0},
  {id:'q1',kind:'box',x:740,y:212,w:260,h:38,text:'Asha | Delhi',size:14,fill:'#ffffff',o:0},
  {id:'q2',kind:'box',x:740,y:252,w:260,h:38,text:'Ravi | Agra',size:14,fill:'#ffffff',o:0},
  {id:'pf',kind:'flow',x0:470,y0:210,x1:600,y1:210,art:'dot',n:2,period:1.1,arc:0,o:0},
  {id:'ov',kind:'text',x:480,y:470,size:14,o:0,text:'relational operators σ π ⋈ · set operations ∪ ∩ − × · then SQL does the same jobs'}
 ],
 steps:[
  {cap:'<b>Selection σ</b> (sigma) is a unary operator that keeps only the <b>rows</b> that meet a condition.',to:{}},
  {cap:'σ Branch_name = "Ferry" (LOAN) keeps one row: Ferry, L-15, 1500. The columns stay the same.',
   to:{r1:{o:.2,d:.2},r3:{o:.2,d:.4},r2:{fill:'#eaf2e6',d:.6},res:{o:1,d:.9}}},
  {cap:'<b>Projection π</b> keeps only the <b>columns</b> you name. π Name, City (CUSTOMER) drops the Street column.',
   to:{title:{text:'Projection π: pick columns'},q:{text:'π Name, City (CUSTOMER)'},h:{o:0},r1:{o:0},r2:{o:0},r3:{o:0},ph:{o:1},p1:{o:1},p2:{o:1},pf:{o:1,d:.5},q0:{o:1,d:.8},q1:{o:1,d:.9},q2:{o:1,d:1},res:{text:'result: every row · fewer columns',d:1}}},
  {cap:'Together with join ⋈ and the set operations, these form <b>relational algebra</b>, the maths behind every SQL query.',to:{ov:{o:1,d:.2}}}
 ]},
tryit:{sim:'model',intro:'Build a σ or ∏ on LOAN and see the result table.',
 inputs:[{id:'op',label:'Operator',type:'select',options:['σ Branch_name = ...','σ Amount > ...','∏ columns'],value:0},{id:'br',label:'Branch (for σ Branch)',type:'select',options:['Ferry','Downtown','Redwood'],value:0},{id:'am',label:'Amount > (for σ Amount)',type:'select',options:['1000','1400','500'],value:0},{id:'cols',label:'Columns (for ∏)',type:'select',options:['Branch_name, Amount','Loan_no','Branch_name'],value:0}],
 compute:v=>{let cols=['Branch_name','Loan_no','Amount'],rows=LOAN,expr;
  if(v.op===0){const b=['Ferry','Downtown','Redwood'][v.br];rows=LOAN.filter(r=>r[0]===b);expr='σ Branch_name = "'+b+'" (LOAN)';}
  else if(v.op===1){const a=[1000,1400,500][v.am];rows=LOAN.filter(r=>r[2]>a);expr='σ Amount > '+a+' (LOAN)';}
  else{const pick=[[0,2],[1],[0]][v.cols];cols=pick.map(i=>cols[i]);let rs=LOAN.map(r=>pick.map(i=>r[i]));const seen={};rows=rs.filter(r=>{const k=r.join('|');if(seen[k])return false;seen[k]=1;return true;});expr='∏ '+cols.join(', ')+' (LOAN)';}
  return{svg:tb(cols,rows.length?rows:[cols.map(()=>'-')],()=>null),outs:[['Expression',expr,''],['Rows',rows.length,''],['Columns',cols.length,'']],note:v.op===2&&v.cols===2?'Downtown appears twice in LOAN but once here: ∏ removes duplicate rows in relational algebra.':'σ changes the number of rows; ∏ changes the number of columns.'};}},
example:{title:'Book examples worked out',
 html:`<p><b>σ Branch_name = "Ferry" (LOAN)</b></p>${tb(['Branch_name','Loan_no','Amount'],[['Ferry','L-15',1500]],()=> '#cfe3c8')}<p><b>∏ Name, City (CUSTOMER)</b> from CUSTOMER(Name, Street, City):</p>${tb(['Name','City'],CUST.map(r=>[r[0],r[2]]),()=>null)}<p>SQL equivalents: <code>SELECT * FROM LOAN WHERE Branch_name='Ferry';</code> and <code>SELECT DISTINCT Name, City FROM CUSTOMER;</code></p><p>Note: the book prints the first LOAN amount as "000"; it is 1000 in the standard version of this table, used here.</p>`},
compare:{title:'Selection σ vs Projection ∏',intro:'Both are unary and both return a relation.',
 items:[{label:'Selection σ',html:'<p>Picks <mark class="d">rows</mark> using a <mark class="d">condition</mark>. Columns stay the same. SQL: WHERE.</p>',effect:'fewer rows.'},
  {label:'Projection ∏',html:'<p>Picks <mark class="d">columns</mark> by <mark class="d">name</mark>. Rows stay (duplicates removed). SQL: SELECT column list.</p>',effect:'fewer columns.'}],
 rule:'σ cuts horizontally (rows), ∏ cuts vertically (columns).'},
quiz:[{q:'Which operator selects columns?',options:['∏ projection','σ selection','⋈ join','∪ union'],answer:0,explain:'Book.',miss:{1:'σ selects rows.',2:'Join combines tables.',3:'Union combines relations.'},hint:'Pi.'},
 {q:'σ is called unary because:',options:['it works on a single relation','it returns one row','it has one condition only','it is used once'],answer:0,explain:'Book.',miss:{1:'It can return many rows.',2:'No.',3:'No.'},hint:'Input count.'},
 {q:'GRANT and REVOKE belong to:',options:['DCL','DDL','DML','TCL'],answer:0,explain:'Book: Data Control Language.',miss:{1:'DDL defines structure.',2:'DML manages data.',3:'TCL manages transactions.'},hint:'Control access.'},
 {q:'σ Branch_name="Ferry" (LOAN) returns how many rows in the book table?',options:['1','2','7','0'],answer:0,explain:'Only L-15.',miss:{1:'Downtown has two; Ferry one.',2:'That is the whole table.',3:'Ferry exists.'},hint:'Count Ferry.'},
 {q:'TRUNCATE is a ___ command.',options:['DDL','DML','DCL','TCL'],answer:0,explain:'Book lists TRUNCATE under DDL.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Book list.'}],
exam:[{q:'Q. Explain selection and projection operators with examples.',marks:'5 marks',a:'<p>Relational operators are mathematical operations on relations and form the base of SQL.</p><p><b>Selection (σ):</b> unary operator that selects rows satisfying a condition. Syntax: σ &lt;condition&gt; (R). Example: σ Branch_name="Ferry" (LOAN) gives only (Ferry, L-15, 1500).</p><p><b>Projection (∏):</b> unary operator that selects columns. Syntax: ∏ A1, A2 (R). Example: ∏ Name, City (CUSTOMER) shows only Name and City; Street is removed.</p><p>σ reduces rows, ∏ reduces columns.</p>'},
 {q:'Q. List the categories of SQL commands.',marks:'3 marks',a:'<p><b>DDL:</b> CREATE, ALTER, DROP, TRUNCATE. <b>DML:</b> SELECT, INSERT, UPDATE, DELETE. <b>DCL:</b> GRANT, REVOKE. <b>TCL:</b> COMMIT, ROLLBACK, SAVEPOINT.</p>'}]});
})();
(function(){
const tb=window.dTb;
const BOR=['J','S','H','J','C','S','W'],DEP=['J','S','M','T','J','J','L'];
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
function venn(A,B,mode){const a=uniq(A),b=uniq(B),both=a.filter(x=>b.includes(x)),onlyA=a.filter(x=>!b.includes(x)),onlyB=b.filter(x=>!a.includes(x));
 const on={u:[1,1,1],i:[0,1,0],d:[1,0,0],r:[0,0,1]}[mode];const f=k=>on[k]?'#cfe3c8':'none';
 return `<svg viewBox="0 0 420 220" width="100%" style="max-width:420px">
 <circle cx="160" cy="110" r="90" fill="${f(0)}" stroke="#2b2b2b" stroke-width="2" fill-opacity=".7"/>
 <circle cx="260" cy="110" r="90" fill="${f(2)}" stroke="#2b2b2b" stroke-width="2" fill-opacity=".7"/>
 <path d="M210 35 A90 90 0 0 1 210 185 A90 90 0 0 1 210 35Z" fill="${on[1]?'#8fc27e':(on[0]||on[2]?'#ffffff':'none')}" stroke="#2b2b2b" stroke-width="2"/>
 <text x="120" y="20" font-size="14" font-weight="bold">BORROW</text><text x="250" y="20" font-size="14" font-weight="bold">DEPOSITOR</text>
 <text x="130" y="115" font-size="16" text-anchor="middle">${onlyA.join(' ')}</text><text x="210" y="115" font-size="16" text-anchor="middle">${both.join(' ')}</text><text x="290" y="115" font-size="16" text-anchor="middle">${onlyB.join(' ')}</text></svg>`;}
L({id:'dbms:3.2.2',source:'Introduction to DBMS, Module III, 3.2.2',
core:`Set operations combine or compare tuples of two relations, treating relations as mathematical sets. They need <b>union-compatible</b> relations: <b>same number of attributes</b> and <b>same data types</b> in corresponding attributes. <b>Union ∪</b> (R ∪ S): tuples in R, in S, or in both; <b>duplicates removed</b>. <b>Intersection ∩</b>: tuples in <b>both</b>. <b>Difference −</b> (R − S): tuples in R <b>but not</b> in S. <b>Cartesian product ×</b> (cross product): every row of R paired with <b>every</b> row of S; foundation of JOIN (3 EMP × 3 DEPT = 9 rows). <b>Rename ρ</b> (rho): <code>ρ (New_Name, Existing_Relation)</code>, e.g. ρ(STUDENT1, STUDENT); simplifies queries and avoids name clashes in joins. Book example: ∏C_NAME(BORROW) ∪ ∏C_NAME(DEPOSITOR) = J S H T L C W M; ∩ = J S; BORROW − DEPOSITOR = H W C (borrowed but not deposited).`,
terms:[['Union-compatible','same number of columns, same types'],['∪ Union','in either; no duplicates'],['∩ Intersection','in both'],['− Difference','in R not in S'],['× Cartesian product','every row with every row'],['ρ Rename','give a relation/attribute a new name']],
analogy:{title:'two club member lists',
 story:`<p>The cricket club and the music club each hand you a list of names. <b>Union</b>: everyone in at least one club, each name once. <b>Intersection</b>: students in both clubs. <b>Difference</b> cricket − music: cricket players who are not in music. You can only compare lists of the same kind (both lists of names, not one of names and one of phone numbers): union-compatible. <b>Cartesian product</b>: every cricket player paired with every music member, for a "meet everyone" schedule. <b>Rename</b>: calling the music list "Band" for short.</p>`,
 map:[['Names in at least one club','∪'],['Names in both clubs','∩'],['Cricket but not music','−'],['Lists must be same kind','union-compatible'],['Everyone meets everyone','×'],['Call it "Band"','ρ']],
 limit:'Club lists may repeat a name by mistake; set operations always treat each tuple once.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Union, intersection, difference and Cartesian product, on the book\'s BORROW and DEPOSITOR names.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Set operations'},
  {id:'A',kind:'frame',x:370,y:240,w:340,h:230,text:'BORROW',fill:'rgba(47,111,176,.10)',stroke:'#2f6fb0'},
  {id:'B',kind:'frame',x:590,y:240,w:340,h:230,text:'DEPOSITOR',fill:'rgba(201,162,39,.12)',stroke:'#c9a227'},
  {id:'a1',kind:'text',x:280,y:220,size:17,text:'H  W  C'},
  {id:'ab',kind:'text',x:480,y:240,size:17,text:'J  S'},
  {id:'b1',kind:'text',x:680,y:220,size:17,text:'T  L  M'},
  {id:'res',kind:'box',x:480,y:420,w:560,h:50,text:'',size:16,fill:'#eaf2e6',o:0},
  {id:'uc',kind:'text',x:480,y:100,size:14,text:'needs union-compatible relations: same number of attributes, same types'},
  {id:'cp',kind:'text',x:480,y:480,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'Set operations treat relations as sets. Here are customer names who <b>borrowed</b> (left) and who <b>deposited</b> (right). J and S did both.',to:{}},
  {cap:'<b>Union ∪</b>: names in either or both, duplicates removed.',to:{res:{o:1,text:'∪ = J S H T L C W M'},a1:{color:'#2f6fb0'},ab:{color:'#2f6fb0'},b1:{color:'#2f6fb0'}}},
  {cap:'<b>Intersection ∩</b>: names in both.',to:{res:{text:'∩ = J S'},a1:{color:'#bbb'},b1:{color:'#bbb'},ab:{color:'#2f6fb0'}}},
  {cap:'<b>Difference −</b>: BORROW − DEPOSITOR = names that borrowed but never deposited.',to:{res:{text:'BORROW − DEPOSITOR = H W C'},a1:{color:'#2f6fb0'},ab:{color:'#bbb'},b1:{color:'#bbb'}}},
  {cap:'<b>Cartesian product ×</b> pairs every row with every row (3 EMP × 3 DEPT = 9 rows): the base of a join. <b>Rename ρ</b> gives a relation a new name.',
   to:{res:{text:'3 rows × 3 rows = 9 rows',fill:'#fdf3d8'},a1:{color:'#2a2a2a'},ab:{color:'#2a2a2a'},b1:{color:'#2a2a2a'},cp:{o:1,text:'ρ(STUDENT1, STUDENT) renames STUDENT to STUDENT1'}}}
 ]},
tryit:{sim:'model',intro:'Pick a set operation on the customer names from BORROW and DEPOSITOR. Shaded part = result.',
 inputs:[{id:'op',label:'Operation',type:'select',options:['BORROW ∪ DEPOSITOR','BORROW ∩ DEPOSITOR','BORROW − DEPOSITOR','DEPOSITOR − BORROW'],value:0}],
 compute:v=>{const a=uniq(BOR),b=uniq(DEP);let r;if(v.op===0)r=uniq(a.concat(b));else if(v.op===1)r=a.filter(x=>b.includes(x));else if(v.op===2)r=a.filter(x=>!b.includes(x));else r=b.filter(x=>!a.includes(x));
  return{svg:venn(BOR,DEP,['u','i','d','r'][v.op])+tb(['C_NAME'],r.map(x=>[x]),()=>'#cfe3c8'),outs:[['Result',r.join(', '),''],['Count',r.length,'']],note:v.op>=2?'Difference is not symmetric: R − S ≠ S − R.':'Union and intersection give the same answer whichever side comes first.'};}},
example:{title:'EMP × DEPT (Cartesian product)',
 html:`<p>EMP has 3 rows, DEPT has 3 rows, so EMP × DEPT has 3 × 3 = <b>9 rows</b> and 3 + 2 = 5 columns.</p>${tb(['E_ID','E_NAME','E_DEPT','D_NO','D_NAME'],(()=>{const E=[[1,'S','A'],[2,'H','C'],[3,'J','B']],D=[['A','M'],['B','S'],['C','L']],o=[];E.forEach(e=>D.forEach(d=>o.push(e.concat(d))));return o;})(),(ri,ci,c)=>{const E=['A','C','B'][Math.floor(ri/3)],D=['A','B','C'][ri%3];return E===D?'#cfe3c8':null;})}<p>The green rows are where E_DEPT = D_NO: picking only those (σ) is exactly what a JOIN does. That is why × is the foundation of joins.</p><p><b>Rename:</b> ρ(STUDENT1, STUDENT) gives the same table the name STUDENT1.</p>`},
compare:{title:'Union vs Intersection vs Difference',intro:'Same two inputs, three questions.',
 items:[{label:'∪ Union',html:'<p>In R <mark class="d">or</mark> S (or both). Duplicates removed.</p>',effect:'biggest result.'},
  {label:'∩ Intersection',html:'<p>In R <mark class="d">and</mark> S.</p>',effect:'only common tuples.'},
  {label:'− Difference',html:'<p>In R <mark class="d">but not</mark> S. Order matters.</p>',effect:'tuples unique to R.'}],
 rule:'or = ∪, and = ∩, but not = −; all three need union-compatible relations.'},
quiz:[{q:'Union-compatible means:',options:['same number of attributes with matching data types','same number of rows','same table name','same primary key'],answer:0,explain:'Book.',miss:{1:'Row count can differ.',2:'No.',3:'No.'},hint:'Columns.'},
 {q:'∏C_NAME(BORROW) − ∏C_NAME(DEPOSITOR) gives:',options:['H, W, C','J, S','M, T, L','all names'],answer:0,explain:'Borrowed but not deposited.',miss:{1:'That is intersection.',2:'That is DEPOSITOR − BORROW.',3:'That is union.'},hint:'In BORROW only.'},
 {q:'R has 4 rows, S has 5 rows. R × S has:',options:['20 rows','9 rows','5 rows','1 row'],answer:0,explain:'Every row with every row: 4 × 5.',miss:{1:'That adds; × multiplies.',2:'No.',3:'No.'},hint:'Multiply.'},
 {q:'Which symbol renames a relation?',options:['ρ','σ','∏','×'],answer:0,explain:'rho.',miss:{1:'selection',2:'projection',3:'product'},hint:'rho.'}],
exam:[{q:'Q. Explain set operations in relational algebra with examples.',marks:'10 marks',a:'<p>Set operations combine or compare tuples of two relations. The relations must be union-compatible: same number of attributes and same data types.</p><p><b>Union (R ∪ S):</b> tuples in R or S or both, duplicates removed. ∏C_NAME(BORROW) ∪ ∏C_NAME(DEPOSITOR) = J, S, H, T, L, C, W, M.</p><p><b>Intersection (R ∩ S):</b> tuples in both. Result: J, S.</p><p><b>Difference (R − S):</b> tuples in R not in S. BORROW − DEPOSITOR = H, W, C (borrowed but not deposited).</p><p><b>Cartesian product (R × S):</b> each row of R with every row of S; EMP (3 rows) × DEPT (3 rows) = 9 rows. It is the basis of joins.</p><p><b>Rename (ρ):</b> ρ(STUDENT1, STUDENT) renames STUDENT to STUDENT1; avoids name conflicts in joins.</p>'}]});
})();
(function(){
const tb=window.dTb;
const EMPW={name:'EMP',cols:['E_NAME','STREET','CITY'],rows:[['R','C','Mumbai'],['S','P','Kolkata'],['Ravi','M','Delhi'],['H','N','Hyderabad']]};
const FW={name:'FACT_WORKERS',cols:['E_NAME','BRANCH','SAL'],rows:[['R','Infosys',10000],['S','Wipro',20000],['K','HCL',30000],['H','TCS',50000]]};
L({id:'dbms:3.2.3',source:'Introduction to DBMS, Module III, 3.2.3',
core:`<b>Join ⋈</b> (bowtie) combines related tuples from two or more relations <b>only when a condition is satisfied</b>; the joining attribute must match in both. EMP(E_CODE, E_NAME) ⋈ SAL(E_CODE, SALARY) gives E_CODE, E_NAME, SALARY for 101, 102, 103. <b>Types:</b> <b>1. Natural join</b> R ⋈ S: matches on attributes with the <b>same name</b> and keeps that common attribute <b>once</b> (duplicate column removed). <b>2. Outer joins</b> keep unmatched rows, filling NULL: <b>Left outer ⟕</b> all rows of the left table + matches (unmatched left → NULL on right side); <b>Right outer ⟖</b> all rows of the right table + matches; <b>Full outer ⟗</b> all rows of both. <b>3. Equi join (inner join)</b>: combines tuples with an <b>equality (=)</b> condition, returns only matching rows (CUSTOMER.CLASS_ID = PRODUCT.PRODUCT_ID).`,
terms:[['⋈ Join','combine rows of two tables that satisfy a condition'],['Natural join','match on same-named columns; keep that column once'],['⟕ Left outer','all left rows, NULLs when no match'],['⟖ Right outer','all right rows'],['⟗ Full outer','all rows of both'],['Equi / inner join','= condition, only matches']],
analogy:{title:'matching admit cards with the fee register',
 story:`<p>The admit-card list has names and addresses; the fee register has names and amounts paid. Matching name to name and stapling the two slips together is a <b>join</b>. If you staple only the pairs that match, that is an <b>inner join</b>. If the principal wants <b>every</b> admit card, with "no fee record" where missing, that is a <b>left outer join</b>. Every fee record, even for unknown names: <b>right outer</b>. Everyone from both piles: <b>full outer</b>.</p>`,
 map:[['Stapling matching slips','join on E_NAME'],['Only matched pairs','inner / equi join'],['Every admit card kept','left outer ⟕'],['Every fee slip kept','right outer ⟖'],['Both piles kept','full outer ⟗'],['"No record" written','NULL']],
 limit:'Two different students with the same name would wrongly match; real joins use keys, not names.'},
watch:{sim:'join',left:EMPW,right:FW,lkey:'E_NAME',rkey:'E_NAME',types:['INNER','LEFT','RIGHT','FULL'],type:'LEFT',
 show:[['E_NAME','L','E_NAME'],['CITY','L','CITY'],['E_NAME (FW)','R','E_NAME'],['BRANCH','R','BRANCH'],['SAL','R','SAL']],
 query:'EMP {TYPE} FACT_WORKERS\n  ON EMP.E_NAME = FACT_WORKERS.E_NAME'},
tryit:{sim:'model',intro:'Choose a join between EMP and FACT_WORKERS (matched on E_NAME) and count what survives.',
 inputs:[{id:'t',label:'Join',type:'select',options:['Inner (equi) ⋈','Left outer ⟕','Right outer ⟖','Full outer ⟗'],value:1}],
 compute:v=>{const L=EMPW.rows,R=FW.rows,out=[];const usedR=new Set();
  L.forEach(l=>{const m=R.filter(r=>r[0]===l[0]);m.forEach(r=>{usedR.add(r[0]);out.push([l[0],l[1],l[2],r[1],r[2]]);});if(!m.length&&(v.t===1||v.t===3))out.push([l[0],l[1],l[2],null,null]);});
  if(v.t===2||v.t===3)R.forEach(r=>{if(!usedR.has(r[0]))out.push([r[0],null,null,r[1],r[2]]);});
  const show=out.map(r=>r.map(c=>c==null?'NULL':c));
  return{svg:tb(['E_NAME','STREET','CITY','BRANCH','SAL'],show,(ri,ci,c)=>c==='NULL'?'#fbe9b7':null),outs:[['Rows',out.length,''],['Rows with NULL',out.filter(r=>r.includes(null)).length,'']],note:['Ravi (no branch) and K (no address) are both dropped.','Ravi is kept with NULL BRANCH and SAL.','K is kept with NULL STREET and CITY.','Both Ravi and K are kept.'][v.t]};}},
example:{title:'Natural join and equi join from the book',
 html:`<p><b>EMP ⋈ SAL</b> (natural join on E_CODE):</p>${tb(['E_CODE','E_NAME','SAL'],[[101,'S',50000],[102,'J',30000],[103,'H',25000]],()=>null)}<p>E_CODE appears <b>once</b>: that is the "duplicate attribute removed". (The book's second output table drops E_CODE completely; a natural join keeps one copy of it, as in the book's first example.)</p><p><b>Equi join</b> CUSTOMER ⋈<sub>CLASS_ID = PRODUCT_ID</sub> PRODUCT:</p>${tb(['CLASS_ID','NAME','PRODUCT_ID','CITY'],[[1,'J',1,'Delhi'],[2,'H',2,'Mumbai'],[3,'J',3,'Noida']],()=>null)}<p>Both ID columns stay, because the column names differ and the condition is written explicitly.</p><p>Book fix: the EMP table for the outer joins prints the Delhi employee as "R", the same as the Mumbai one, but the full-outer output calls them "Ravi". This lesson uses <b>Ravi</b>, otherwise R would match Infosys twice.</p><pre>SELECT * FROM EMP LEFT OUTER JOIN FACT_WORKERS
  ON EMP.E_NAME = FACT_WORKERS.E_NAME;</pre>`},
compare:{title:'Natural join vs equi join vs outer join',intro:'All three start from matching values.',
 items:[{label:'Natural join',html:'<p>Matches on <mark class="d">same-named</mark> columns automatically; shows the common column <mark class="d">once</mark>.</p>',effect:'EMP ⋈ SAL on E_CODE.'},
  {label:'Equi (inner) join',html:'<p>Explicit <mark class="d">=</mark> condition, any column names; both columns kept; only matches.</p>',effect:'CLASS_ID = PRODUCT_ID.'},
  {label:'Outer join',html:'<p>Also keeps <mark class="d">unmatched</mark> rows from left, right or both, with <mark class="d">NULL</mark>.</p>',effect:'Ravi with NULL branch.'}],
 rule:'Inner keeps only pairs; outer also keeps the lonely rows and pads them with NULL.'},
quiz:[{q:'Which join keeps all rows of the left table?',options:['Left outer ⟕','Right outer ⟖','Inner','Natural'],answer:0,explain:'Book.',miss:{1:'Keeps the right table.',2:'Only matches.',3:'Only matches.'},hint:'Left.'},
 {q:'In EMP ⟗ FACT_WORKERS, which row has NULL STREET and CITY?',options:['K','Ravi','R','S'],answer:0,explain:'K is only in FACT_WORKERS.',miss:{1:'Ravi has NULL BRANCH and SAL.',2:'R matches.',3:'S matches.'},hint:'Only on the right.'},
 {q:'A natural join matches rows on:',options:['attributes with the same name','any two columns','the first column only','row numbers'],answer:0,explain:'Book.',miss:{1:'That is a general theta/equi join.',2:'No.',3:'No.'},hint:'Common names.'},
 {q:'Another name for equi join in the book is:',options:['inner join','outer join','cross join','self join'],answer:0,explain:'Book.',miss:{1:'No.',2:'That is ×.',3:'Not in this section.'},hint:'Only matches.'}],
exam:[{q:'Q. What is a join? Explain its types with examples.',marks:'10 marks',a:'<p>A join (⋈) combines related tuples from two or more relations when a specified condition holds between them; the joining attribute must match in both. EMP(E_CODE, E_NAME) ⋈ SAL(E_CODE, SALARY) gives each employee with salary.</p><p><b>1. Natural join (R ⋈ S):</b> joins on same-named attributes and removes the duplicate column.</p><p><b>2. Outer joins:</b> include unmatched rows with NULLs. <b>Left (⟕):</b> all left rows; e.g. Ravi of EMP with NULL BRANCH, SAL. <b>Right (⟖):</b> all right rows; K of FACT_WORKERS with NULL STREET, CITY. <b>Full (⟗):</b> all rows from both.</p><p><b>3. Equi / inner join:</b> uses an equality condition and returns only matching rows, e.g. CUSTOMER.CLASS_ID = PRODUCT.PRODUCT_ID.</p>'}]});
})();
(function(){
const tb=window.dTb;
const CMDS=[
 ['CREATE TABLE student (stu_id INT, stu_name VARCHAR(30), age INT);','DDL','structure',s=>({cols:['stu_id','stu_name','age'],rows:[],name:'student'})],
 ['ALTER TABLE student ADD (email VARCHAR(50));','DDL','structure',s=>({cols:s.cols.concat(['email']),rows:s.rows.map(r=>r.concat(['NULL'])),name:s.name})],
 ['RENAME student TO student_info;','DDL','structure',s=>({cols:s.cols,rows:s.rows,name:'student_info'})],
 ['INSERT INTO student (stu_id, stu_name, age) VALUES (1, \'Ravi\', 20);','DML','data',s=>({cols:s.cols,rows:s.rows.concat([[1,'Ravi',20]]),name:s.name})],
 ['UPDATE student SET age = 21 WHERE stu_id = 1;','DML','data',s=>({cols:s.cols,rows:s.rows.map(r=>r[0]===1?[r[0],r[1],21]:r),name:s.name})],
 ['DELETE FROM student WHERE age < 18;','DML','data',s=>({cols:s.cols,rows:s.rows.filter(r=>!(r[2]<18)),name:s.name})],
 ['GRANT SELECT ON student TO user1;','DCL (security)','permissions',s=>s],
 ['COMMIT;','TCL','transaction',s=>s],
 ['DROP TABLE student;','DDL','structure',s=>({cols:[],rows:[],name:'(no table)'})]];
L({id:'dbms:3.2.4',source:'Introduction to DBMS, Module III, 3.2.4',
core:`<b>SQL</b> is the standard language for managing and querying relational data, standardised by <b>ISO and ANSI</b>. Categories: <b>DDL</b> defines structure: <b>CREATE</b> (new table), <b>DROP</b> (delete table with all data and structure), <b>ALTER</b> (add/remove columns), <b>RENAME</b> (rename table). <b>DML</b> manipulates data: <b>INSERT</b>, <b>DELETE</b> (rows by condition), <b>UPDATE</b> (SET ... WHERE). <b>Triggers</b>: automatic actions with three parts: <b>event</b> (insert/delete/update), <b>condition</b>, <b>action</b>. <b>Client-server</b>: client sends SQL, server processes and returns results; many clients share one central database remotely. <b>Security</b>: GRANT / REVOKE control access. <b>Embedded SQL</b>: SQL used inside C, COBOL, Java programs. <b>TCL</b>: <b>COMMIT</b> (save permanently), <b>ROLLBACK</b> (undo to last commit), <b>SAVEPOINT</b> (checkpoint for partial rollback). <b>Advanced</b>: recursive queries, decision-support queries, data mining and OLAP, spatial and XML data.`,
terms:[['ISO / ANSI','bodies that standardised SQL'],['DDL','CREATE, DROP, ALTER, RENAME'],['DML','INSERT, DELETE, UPDATE'],['Trigger','event + condition + action, runs automatically'],['Embedded SQL','SQL inside a host language program'],['TCL','COMMIT, ROLLBACK, SAVEPOINT']],
analogy:{title:'running a school register',
 story:`<p>Printing a new blank register with columns is <b>CREATE</b>; gluing on an extra "Email" column is <b>ALTER</b>; relabelling the cover is <b>RENAME</b>; shredding the whole book is <b>DROP</b>. Writing a new student line is <b>INSERT</b>, correcting age is <b>UPDATE</b>, striking a line is <b>DELETE</b>. Letting the clerk only read the register is <b>GRANT SELECT</b>. Signing at the bottom of the day's entries makes them final (<b>COMMIT</b>); using whitener to undo today's lines is <b>ROLLBACK</b>. A bell that rings whenever an entry is changed is a <b>trigger</b>.</p>`,
 map:[['New blank register','CREATE'],['Glue extra column','ALTER'],['Shred the book','DROP'],['Write / correct / strike a line','INSERT / UPDATE / DELETE'],['Clerk may only read','GRANT SELECT'],['Sign the page / whitener','COMMIT / ROLLBACK'],['Bell on every change','trigger']],
 limit:'Whitener works on any page; ROLLBACK only undoes changes since the last COMMIT.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. SQL: one standard language for structure, data, security and transactions, sent from clients to a server.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'SQL: client and server'},
  {id:'c1',art:'laptop',x:140,y:150,s:.7,label:'client',ly:52},
  {id:'c2',art:'laptop',x:140,y:330,s:.7,label:'client',ly:52},
  {id:'sv',art:'server',x:520,y:240,s:1,label:'DB server',ly:72},
  {id:'db',art:'db',x:800,y:240,s:.9,label:'central database',ly:60},
  {id:'q1',kind:'flow',x0:200,y0:150,x1:470,y1:220,art:'doc',n:1,period:1.6,arc:0},
  {id:'q2',kind:'flow',x0:200,y0:330,x1:470,y1:260,art:'doc',n:1,period:1.6,arc:0},
  {id:'q3',kind:'flow',x0:570,y0:240,x1:750,y1:240,art:'dot',n:2,period:1.2,arc:0},
  {id:'k1',kind:'box',x:250,y:130,w:380,h:60,text:'DDL',sub:'CREATE · DROP · ALTER · RENAME',size:16,fill:'#e4edf6',o:0},
  {id:'k2',kind:'box',x:710,y:130,w:380,h:60,text:'DML',sub:'INSERT · DELETE · UPDATE',size:16,fill:'#fdf3d8',o:0},
  {id:'k3',kind:'box',x:250,y:220,w:380,h:60,text:'Security',sub:'GRANT · REVOKE',size:16,fill:'#eaf2e6',o:0},
  {id:'k4',kind:'box',x:710,y:220,w:380,h:60,text:'TCL',sub:'COMMIT · ROLLBACK · SAVEPOINT',size:16,fill:'#f3eadb',o:0},
  {id:'k5',kind:'box',x:250,y:310,w:380,h:60,text:'Triggers',sub:'event → condition → action',size:16,fill:'#ffffff',o:0},
  {id:'k6',kind:'box',x:710,y:310,w:380,h:60,text:'Embedded SQL',sub:'inside C, COBOL, Java',size:16,fill:'#ffffff',o:0},
  {id:'st',kind:'text',x:480,y:410,size:14,o:0,text:'standardised by ISO and ANSI · advanced: recursive queries, OLAP, spatial + XML data'}
 ],
 steps:[
  {cap:'<b>SQL</b> is the standard language for relational databases. Clients send SQL to a <b>server</b>, which runs it on one central database and returns the result.',to:{}},
  {cap:'SQL has commands for <b>structure</b> (DDL), <b>data</b> (DML), <b>security</b> (GRANT, REVOKE) and <b>transactions</b> (TCL).',
   to:{title:{text:'What SQL covers'},c1:{o:0},c2:{o:0},sv:{o:0},db:{o:0},q1:{o:0},q2:{o:0},q3:{o:0},k1:{o:1,d:.1},k2:{o:1,d:.3},k3:{o:1,d:.5},k4:{o:1,d:.7}}},
  {cap:'<b>Triggers</b> run automatically when an event happens, and <b>embedded SQL</b> lets programs in C or Java talk to the database.',to:{k5:{o:1,d:.1},k6:{o:1,d:.3},st:{o:1,d:.7}}}
 ]},
tryit:{sim:'model',intro:'Run SQL commands in order on an empty database. Pick how many steps of the script to run.',
 inputs:[{id:'n',label:'Run up to step',type:'select',options:CMDS.map((c,i)=>(i+1)+'. '+c[0].split(' ').slice(0,2).join(' ')),value:4}],
 compute:v=>{let s={cols:[],rows:[],name:'(no table)'};for(let i=0;i<=v.n;i++)s=CMDS[i][3](s);const c=CMDS[v.n];
  return{svg:'<p><b>'+s.name+'</b></p>'+(s.cols.length?tb(s.cols,s.rows.length?s.rows:[s.cols.map(()=>'')],()=>null):'<p>(table dropped: structure and data gone)</p>'),outs:[['Last command',c[0],''],['Category',c[1],''],['Changes the',c[2],'']],note:c[1]==='DDL'?'DDL changes the shape of the table.':c[1]==='DML'?'DML changes the rows, not the shape.':'This changes neither rows nor shape.'};}},
example:{title:'Trigger, TCL and embedded SQL from the book',
 html:`<pre>CREATE TRIGGER update_check
AFTER UPDATE ON student          -- event
FOR EACH ROW
BEGIN
  INSERT INTO logs VALUES ('Record Updated', CURRENT_TIMESTAMP);  -- action
END;

INSERT INTO student VALUES (2,'Asha',19);
SAVEPOINT s1;
DELETE FROM student WHERE stu_id = 2;
ROLLBACK TO s1;     -- Asha is back
COMMIT;             -- saved permanently

// Java
Statement stmt = con.createStatement();
ResultSet rs = stmt.executeQuery("SELECT * FROM student");</pre><p>The book's trigger has no explicit condition; adding <code>WHEN (NEW.age &lt;&gt; OLD.age)</code> would be the condition part. <code>RENAME old TO new</code> is Oracle syntax; MySQL uses <code>RENAME TABLE old TO new</code>.</p>`},
compare:{title:'DROP vs DELETE vs TRUNCATE',intro:'All three "remove" something.',
 items:[{label:'DROP TABLE (DDL)',html:'<p>Removes <mark class="d">data and structure</mark>; table no longer exists.</p>',effect:'nothing left.'},
  {label:'DELETE (DML)',html:'<p>Removes <mark class="d">rows matching WHERE</mark>; structure stays; can be rolled back.</p>',effect:'some rows gone.'},
  {label:'TRUNCATE (DDL)',html:'<p>Removes <mark class="d">all rows</mark>; structure stays.</p>',effect:'empty table.'}],
 rule:'DROP kills the table, TRUNCATE empties it, DELETE removes chosen rows.'},
quiz:[{q:'SQL was standardised by:',options:['ISO and ANSI','IEEE','W3C','Oracle only'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Two standards bodies.'},
 {q:'Three components of a trigger:',options:['event, condition, action','select, project, join','commit, rollback, savepoint','client, server, network'],answer:0,explain:'Book.',miss:{1:'Relational operators.',2:'TCL.',3:'No.'},hint:'When, if, then.'},
 {q:'ALTER TABLE student ADD (email VARCHAR(50)); is:',options:['DDL','DML','DCL','TCL'],answer:0,explain:'Changes structure.',miss:{1:'No rows change.',2:'No.',3:'No.'},hint:'Structure.'},
 {q:'Which command allows a partial rollback?',options:['SAVEPOINT','COMMIT','GRANT','DROP'],answer:0,explain:'Book.',miss:{1:'Makes permanent.',2:'Permissions.',3:'Deletes table.'},hint:'Checkpoint.'},
 {q:'Writing SQL inside a Java or C program is called:',options:['embedded SQL','trigger','OLAP','DCL'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Inside a host language.'}],
exam:[{q:'Q. Explain the characteristics of SQL.',marks:'10 marks',a:'<p>SQL is the standard language for relational databases, standardised by ISO and ANSI.</p><p><b>1. DDL:</b> defines structure: CREATE TABLE, DROP TABLE, ALTER TABLE ... ADD, RENAME old TO new.</p><p><b>2. DML:</b> manipulates data: INSERT INTO ... VALUES, DELETE FROM ... WHERE, UPDATE ... SET ... WHERE.</p><p><b>3. Triggers:</b> automatic actions with event, condition and action, e.g. AFTER UPDATE ON student insert into logs.</p><p><b>4. Client-server execution:</b> clients send queries, the server processes them; remote, centralised access.</p><p><b>5. Security:</b> GRANT SELECT ON student TO user1; REVOKE UPDATE ON student FROM user1.</p><p><b>6. Embedded SQL:</b> SQL inside C, COBOL, Java.</p><p><b>7. TCL:</b> COMMIT, ROLLBACK, SAVEPOINT.</p><p><b>8. Advanced features:</b> recursive queries, decision support, data mining/OLAP, spatial and XML data.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:3.2.5',source:'Introduction to DBMS, Module III, 3.2.5',
core:`<b>DDL (Data Definition / Description Language)</b>: the part of SQL that defines, creates and modifies the <b>structure</b> of database objects (tables, schemas, indexes, views). It describes the <b>schema, not the data</b>. DDL statements are <b>auto-committed</b>: changes are permanent and <b>cannot be rolled back</b>. Features: sets up and modifies structure; defines data types, constraints and relationships. <b>Commands:</b> <b>CREATE</b> (<code>CREATE TABLE EMP (EMP_ID INTEGER PRIMARY KEY, FIRST_NAME CHAR(50) NULL, LAST_NAME CHAR(75) NOT NULL)</code>; types INTEGER, CHAR, NUMBER, DATE); <b>ALTER</b> (add/remove columns, change types, add constraints: <code>ALTER TABLE EMP ADD PRIMARY KEY (EMP_ID)</code>); <b>DROP</b> (delete object permanently with all data); <b>TRUNCATE</b> (remove all rows, keep structure); <b>RENAME</b> (<code>RENAME EMP TO EMPLOYEE</code>); <b>COMMENT</b> (<code>COMMENT ON TABLE EMP IS 'Employee details table'</code>; also ON COLUMN).`,
terms:[['DDL','defines structure (schema)'],['Auto-commit','saved immediately, no rollback'],['CREATE / ALTER','make / change an object'],['DROP','remove object and data permanently'],['TRUNCATE','remove all rows, keep structure'],['COMMENT','attach a description to a table or column']],
analogy:{title:'an architect\'s building plan',
 story:`<p>DDL is the architect's plan, not the furniture. Drawing a new floor plan is <b>CREATE</b>; adding a balcony to the plan is <b>ALTER</b>; demolishing the building is <b>DROP</b>; emptying every room but keeping the walls is <b>TRUNCATE</b>; renaming "Block A" to "Admin Block" is <b>RENAME</b>; writing a note on the plan is <b>COMMENT</b>. Once concrete is poured, you cannot press undo: DDL is auto-committed.</p>`,
 map:[['Floor plan','schema'],['New plan','CREATE'],['Add balcony','ALTER'],['Demolish','DROP'],['Empty rooms, keep walls','TRUNCATE'],['Note on plan','COMMENT'],['Concrete poured','auto-commit, no rollback']],
 limit:'Some databases (like PostgreSQL) can roll back DDL inside a transaction; the book follows the common Oracle/MySQL behaviour.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. DDL builds and changes the shape of tables. Watch one EMP table get created, altered, renamed and dropped.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'DDL: the structure'},
  {id:'cmd',kind:'box',x:480,y:110,w:820,h:50,text:'CREATE TABLE EMP (EMP_ID INTEGER PRIMARY KEY, FIRST_NAME CHAR(50) NULL, LAST_NAME CHAR(75) NOT NULL);',size:12,fill:'#ffffff'},
  {id:'tn',kind:'text',x:480,y:185,size:17,o:0,text:'EMP'},
  {id:'hd',kind:'box',x:480,y:225,w:520,h:44,text:'EMP_ID | FIRST_NAME | LAST_NAME',size:15,fill:'#e4edf6',o:0},
  {id:'r1',kind:'box',x:480,y:268,w:520,h:40,text:'1 | Ravi | Kumar',size:14,fill:'#ffffff',o:0},
  {id:'ac',kind:'text',x:480,y:350,size:15,o:0,text:'DDL is auto-committed: it cannot be rolled back'},
  {id:'cm',kind:'text',x:480,y:400,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'DDL describes the <b>schema</b>, not the data. <b>CREATE</b> makes a table with column names, types and constraints.',to:{tn:{o:1,d:.3},hd:{o:1,d:.5},ac:{o:1,d:1}}},
  {cap:'<b>ALTER</b> changes an existing table: add a constraint, add or drop columns, change a type.',
   to:{cmd:{text:'ALTER TABLE EMP ADD PRIMARY KEY (EMP_ID);'},r1:{o:1,d:.2},hd:{fill:'#fdf3d8',d:.4}}},
  {cap:'<b>RENAME</b> gives the table a new name, and <b>COMMENT</b> attaches a note to it.',
   to:{cmd:{text:'RENAME EMP TO EMPLOYEE;'},tn:{text:'EMPLOYEE'},hd:{fill:'#e4edf6'},cm:{o:1,text:'COMMENT ON TABLE EMPLOYEE IS \'Employee details table\';',d:.6}}},
  {cap:'<b>TRUNCATE</b> removes all rows but keeps the table. <b>DROP</b> deletes the table and its data permanently.',
   to:{cmd:{text:'TRUNCATE TABLE EMPLOYEE;   then   DROP TABLE EMPLOYEE;'},r1:{o:0,d:.2},hd:{o:0,d:1.2},tn:{o:0,d:1.2},cm:{o:0}}}
 ]},
tryit:{sim:'model',intro:'EMP has 3 rows. Run one command, then ROLLBACK. Which survive the rollback?',
 inputs:[{id:'c',label:'Command',type:'select',options:['DELETE FROM EMP; (DML)','TRUNCATE TABLE EMP; (DDL)','DROP TABLE EMP; (DDL)','ALTER TABLE EMP ADD DEPT CHAR(10); (DDL)'],value:0},{id:'rb',label:'Then ROLLBACK?',type:'select',options:['yes','no'],value:0}],
 compute:v=>{const rows=[[1,'Asha','Rao'],[2,'Ravi','Sen'],[3,'Neha','Das']];let cols=['EMP_ID','FIRST_NAME','LAST_NAME'],r=rows,exists=true;
  const ddl=v.c>0;if(!(v.c===0&&v.rb===0)){if(v.c<=1)r=[];if(v.c===2)exists=false;if(v.c===3){cols=cols.concat(['DEPT']);r=rows.map(x=>x.concat(['NULL']));}}
  return{svg:exists?tb(cols,r.length?r:[cols.map(()=>'')],()=>null):'<p><b>EMP no longer exists.</b></p>',outs:[['Type',ddl?'DDL (auto-commit)':'DML',''],['Undone by ROLLBACK?',v.rb===1?'no rollback run':ddl?'no: already committed':'yes: rows restored','']],note:'DELETE and TRUNCATE both empty the table, but only DELETE can be rolled back.'};}},
example:{title:'The book\'s DDL script, in a safe order',
 html:`<pre>CREATE TABLE EMP (
  EMP_ID     INTEGER,
  FIRST_NAME CHAR(50) NULL,
  LAST_NAME  CHAR(75) NOT NULL );

ALTER TABLE EMP ADD PRIMARY KEY (EMP_ID);

COMMENT ON TABLE EMP IS 'Employee details table';
COMMENT ON COLUMN EMP.EMP_ID IS 'Unique Employee Identifier';

RENAME EMP TO EMPLOYEE;
TRUNCATE TABLE EMPLOYEE;   -- rows gone, columns stay
DROP TABLE EMPLOYEE;       -- table gone</pre><p>Book fix: the book's CREATE already declares EMP_ID as PRIMARY KEY, then runs ALTER ... ADD PRIMARY KEY again, which would fail (a table can have only one primary key). Here the PK is added only once, by ALTER.</p>`},
compare:{title:'DDL vs DML',intro:'Structure vs contents.',
 items:[{label:'DDL',html:'<p>Works on the <mark class="d">schema</mark>: CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT. <mark class="d">Auto-committed</mark>.</p>',effect:'cannot be rolled back.'},
  {label:'DML',html:'<p>Works on the <mark class="d">rows</mark>: INSERT, UPDATE, DELETE, SELECT. Needs <mark class="d">COMMIT</mark>.</p>',effect:'can be rolled back.'}],
 rule:'DDL changes the shape and is permanent at once; DML changes the data and waits for COMMIT.'},
quiz:[{q:'DDL statements are:',options:['automatically committed','always rolled back','only for data rows','used to grant privileges'],answer:0,explain:'Book.',miss:{1:'No.',2:'That is DML.',3:'That is DCL.'},hint:'Auto.'},
 {q:'Which keeps the table structure but removes all rows?',options:['TRUNCATE','DROP','RENAME','COMMENT'],answer:0,explain:'Book.',miss:{1:'Removes structure too.',2:'Only renames.',3:'Adds a remark.'},hint:'Empty.'},
 {q:'DDL is sometimes called:',options:['Data Description Language','Data Display Language','Direct Data Language','Data Delete Language'],answer:0,explain:'It describes the schema.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Describes.'},
 {q:'COMMENT ON COLUMN EMP.EMP_ID IS ... is used to:',options:['document a column','add a column','delete a column','rename a column'],answer:0,explain:'Book.',miss:{1:'ALTER.',2:'ALTER DROP.',3:'RENAME.'},hint:'Remark.'}],
exam:[{q:'Q. What is DDL? Explain its commands.',marks:'10 marks',a:'<p>DDL (Data Definition or Description Language) is the part of SQL that defines and modifies the structure of database objects such as tables, views, schemas and indexes. It describes the schema, not the data. DDL statements are auto-committed and cannot be rolled back.</p><p><b>CREATE:</b> new table: CREATE TABLE EMP (EMP_ID INTEGER PRIMARY KEY, FIRST_NAME CHAR(50), LAST_NAME CHAR(75) NOT NULL);</p><p><b>ALTER:</b> add/remove columns, change types, add constraints: ALTER TABLE EMP ADD (DEPT CHAR(10));</p><p><b>DROP:</b> DROP TABLE EMP; deletes table and data permanently.</p><p><b>TRUNCATE:</b> TRUNCATE TABLE EMP; removes all rows, keeps structure.</p><p><b>RENAME:</b> RENAME EMP TO EMPLOYEE;</p><p><b>COMMENT:</b> COMMENT ON TABLE EMP IS \'Employee details table\';</p>'}]});
})();
(function(){
const tb=window.dTb;
const EMP0=[[101,'Ravi Kumar','Sales',50000],[102,'Asha Rao','HR',45000],[103,'Neha Das','Sales',52000],[104,'Arjun Sen','IT',61000]];
L({id:'dbms:3.2.6',source:'Introduction to DBMS, Module III, 3.2.6',
core:`<b>DML (Data Manipulation Language)</b>: the part of SQL that handles the <b>content</b> of tables, not their structure: add, retrieve, modify and delete data. <b>Features:</b> data handling (works directly on table data); <b>non-structural</b> (does not change the schema); <b>transactional</b> (works under COMMIT / ROLLBACK); user-oriented (simple commands for users and developers); flexible (single records or bulk). <b>Commands:</b> <b>SELECT</b> (most used; <code>SELECT first_name, last_name FROM employee WHERE department='Sales'</code>); <b>INSERT</b> (<code>INSERT INTO employee (emp_id, emp_name, salary) VALUES (101,'Ravi Kumar',50000)</code>); <b>UPDATE</b> (<code>UPDATE employee SET salary=60000 WHERE emp_id=101</code>); <b>DELETE</b> (<code>DELETE FROM employee WHERE emp_id=101</code>; <b>without WHERE, every row is deleted</b>). <b>DDL vs DML:</b> structure vs data; DDL auto-commits and cannot roll back; DML needs manual COMMIT and can roll back.`,
terms:[['DML','commands on the data (rows)'],['SELECT','retrieve rows'],['INSERT','add rows'],['UPDATE','change values in rows'],['DELETE','remove rows'],['WHERE','which rows are affected']],
analogy:{title:'a shop\'s stock register',
 story:`<p>The register's printed columns (item, price, quantity) are the structure; the handwritten lines are the data. Reading lines for "soap" is <b>SELECT</b>; writing a new item line is <b>INSERT</b>; changing the price of item 101 is <b>UPDATE</b>; striking out item 101 is <b>DELETE</b>. Forgetting to say which item and striking out <b>everything</b> is DELETE without WHERE. Until the owner signs the page (COMMIT), a mistake can be undone.</p>`,
 map:[['Printed columns','structure (DDL\'s job)'],['Handwritten lines','data (DML\'s job)'],['Read / write / correct / strike','SELECT / INSERT / UPDATE / DELETE'],['Which item','WHERE'],['Owner\'s signature','COMMIT']],
 limit:'In the register, a struck line is still visible; in SQL a committed DELETE is really gone.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. DML works on the rows: SELECT, INSERT, UPDATE and DELETE on one employee table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'DML: the data'},
  {id:'cmd',kind:'box',x:480,y:110,w:820,h:50,text:'INSERT INTO employee (emp_id, emp_name, salary) VALUES (101, \'Ravi Kumar\', 50000);',size:13,fill:'#ffffff'},
  {id:'hd',kind:'box',x:480,y:190,w:480,h:44,text:'emp_id | emp_name | salary',size:15,fill:'#e4edf6'},
  {id:'r0',kind:'box',x:480,y:233,w:480,h:40,text:'100 | Meena Rao | 45000',size:14,fill:'#ffffff'},
  {id:'r1',kind:'box',x:480,y:275,w:480,h:40,text:'101 | Ravi Kumar | 50000',size:14,fill:'#eaf2e6',o:0},
  {id:'nt',kind:'text',x:480,y:360,size:15,o:0,text:''},
  {id:'cr',kind:'text',x:480,y:450,size:14,o:0,text:'DML needs COMMIT to save and can be rolled back · DDL auto-commits'}
 ],
 steps:[
  {cap:'<b>INSERT</b> adds a new row.',to:{r1:{o:1,d:.4}}},
  {cap:'<b>UPDATE</b> changes values in rows that match WHERE.',to:{cmd:{text:'UPDATE employee SET salary = 60000 WHERE emp_id = 101;'},r1:{text:'101 | Ravi Kumar | 60000',fill:'#fdf3d8',d:.4}}},
  {cap:'<b>SELECT</b> reads data without changing it. It is the most used command.',to:{cmd:{text:'SELECT emp_name FROM employee WHERE salary > 50000;'},r1:{fill:'#eaf2e6'},r0:{o:.3,d:.3},nt:{o:1,text:'result: Ravi Kumar',d:.6}}},
  {cap:'<b>DELETE</b> removes matching rows. Without WHERE, <b>every</b> row is deleted. DML runs inside transactions, so it can be rolled back.',
   to:{cmd:{text:'DELETE FROM employee WHERE emp_id = 101;'},r0:{o:1},r1:{o:0,d:.4},nt:{text:'1 row deleted'},cr:{o:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'Choose a DML command and a WHERE clause. Green = rows read or changed; red = deleted.',
 inputs:[{id:'cmd',label:'Command',type:'select',options:['SELECT *','UPDATE SET salary = 60000','DELETE'],value:0},{id:'w',label:'WHERE',type:'select',options:["department = 'Sales'",'emp_id = 101','salary > 50000','(no WHERE)'],value:0}],
 compute:v=>{const f=[r=>r[2]==='Sales',r=>r[0]===101,r=>r[3]>50000,r=>true][v.w];const hit=EMP0.map(f);const n=hit.filter(Boolean).length;
  const rows=EMP0.map((r,i)=>v.cmd===1&&hit[i]?[r[0],r[1],r[2],60000]:r);
  return{svg:tb(['emp_id','emp_name','department','salary'],rows,(ri)=>hit[ri]?(v.cmd===2?'#f4c7c3':'#cfe3c8'):null),outs:[['Rows affected',n,''],['Rows left in table',v.cmd===2?4-n:4,'']],note:v.w===3&&v.cmd>0?'No WHERE: every row is affected. Book warning for DELETE.':'WHERE decides the rows; the command decides what happens to them.'};}},
example:{title:'All four DML commands on one table',
 html:`<pre>INSERT INTO employee (emp_id, emp_name, salary)
VALUES (101, 'Ravi Kumar', 50000);

SELECT first_name, last_name
FROM employee WHERE department = 'Sales';

UPDATE employee SET salary = 60000 WHERE emp_id = 101;

DELETE FROM employee WHERE emp_id = 101;
ROLLBACK;     -- the delete is undone (DML is transactional)
COMMIT;</pre><p>Note: the book's SELECT uses first_name/last_name and its INSERT uses emp_name, so they imagine slightly different employee tables; the commands themselves are correct.</p>`},
compare:{title:'DDL vs DML (book table)',intro:'',
 items:[{label:'DDL',html:'<p>Purpose: <mark class="d">structure</mark>. CREATE, ALTER, DROP, TRUNCATE. Affects schema. Auto-commit: <mark class="d">yes</mark>. Rollback: <mark class="d">no</mark>.</p>',effect:'shape of tables.'},
  {label:'DML',html:'<p>Purpose: <mark class="d">data</mark>. SELECT, INSERT, UPDATE, DELETE. Affects content. Auto-commit: <mark class="d">no</mark>. Rollback: <mark class="d">yes</mark>.</p>',effect:'rows inside tables.'}],
 rule:'DDL = shape, permanent at once; DML = rows, needs COMMIT.'},
quiz:[{q:'DELETE FROM employee; (no WHERE) will:',options:['delete all rows','delete the table','do nothing','delete the first row'],answer:0,explain:'Book note.',miss:{1:'That is DROP.',2:'No.',3:'No.'},hint:'No filter.'},
 {q:'Which is NOT a DML command?',options:['ALTER','SELECT','UPDATE','INSERT'],answer:0,explain:'ALTER is DDL.',miss:{1:'DML.',2:'DML.',3:'DML.'},hint:'Structure.'},
 {q:'"Non-structural" as a DML feature means:',options:['it does not change the schema','it has no syntax','it cannot use WHERE','it works without tables'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Not the shape.'},
 {q:'Can DML changes be rolled back before COMMIT?',options:['yes','no','only SELECT','only DDL can'],answer:0,explain:'Book comparison table.',miss:{1:'That is DDL.',2:'SELECT changes nothing.',3:'Reverse.'},hint:'Transactional.'}],
exam:[{q:'Q. What is DML? Explain its commands and compare it with DDL.',marks:'10 marks',a:'<p>DML (Data Manipulation Language) is the part of SQL used to retrieve, insert, update and delete data in tables. It handles the content, not the structure.</p><p><b>Features:</b> data handling, non-structural, transactional (COMMIT/ROLLBACK), user-oriented, flexible (single or bulk).</p><p><b>SELECT:</b> SELECT first_name, last_name FROM employee WHERE department=\'Sales\'; <b>INSERT:</b> INSERT INTO employee (emp_id, emp_name, salary) VALUES (101,\'Ravi Kumar\',50000); <b>UPDATE:</b> UPDATE employee SET salary=60000 WHERE emp_id=101; <b>DELETE:</b> DELETE FROM employee WHERE emp_id=101 (without WHERE all rows are deleted).</p><p><b>DDL vs DML:</b> DDL defines structure (CREATE, ALTER, DROP, TRUNCATE), affects the schema, is auto-committed and cannot be rolled back. DML manipulates data (SELECT, INSERT, UPDATE, DELETE), affects content, needs COMMIT and can be rolled back.</p>'}]});
})();
(function(){
const tb=window.dTb;
const BASE=[['Regno','VARCHAR2','10'],['Name','CHAR','30'],['DateOfBirth','DATE',''],['Address','VARCHAR2','50']];
L({id:'dbms:3.2.7',source:'Introduction to DBMS, Module III, 3.2.7',
core:`DDL commands work at the <b>schema level</b>. <b>CREATE</b>: each column needs a <b>name, data type</b> (CHAR, NUMBER, DATE...) and <b>size</b>; column definitions are separated by commas and the statement ends with a semicolon. <code>CREATE TABLE Student (Regno VARCHAR2(10), Name CHAR(30), DateOfBirth DATE, Address VARCHAR2(50));</code> <b>DROP</b>: <code>DROP TABLE Student;</code> deletes the table and all its data permanently. <b>TRUNCATE</b>: <code>TRUNCATE TABLE Student;</code> deletes all rows but keeps the definition. <b>RENAME</b>: <code>RENAME Student TO Stu;</code> keeps data and structure. <b>ALTER</b> modifies a table without recreating it: (a) <b>ADD</b> <code>ALTER TABLE Student ADD (Age NUMBER(2), Marks NUMBER(3));</code> (b) <b>DROP COLUMN</b> <code>ALTER TABLE Student DROP COLUMN Age;</code> (c) <b>MODIFY</b> <code>ALTER TABLE Student MODIFY (Name VARCHAR2(40));</code>. <b>ALTER cannot:</b> change the table name (use RENAME), change a column name (some databases support RENAME COLUMN), or <b>reduce a column's size when data already exists</b>.`,
terms:[['Column definition','name + data type + size'],['VARCHAR2(n)','variable-length text up to n (Oracle)'],['NUMBER(p)','number with up to p digits'],['ADD / DROP COLUMN / MODIFY','three uses of ALTER'],['RENAME','new table name, data kept'],['ALTER restriction','no shrinking a column that holds data']],
analogy:{title:'a printed admission form',
 story:`<p>Designing the form means deciding each box's label, what goes in it (letters, digits, date) and how many squares it has: name, type, size (<b>CREATE</b>). Later you add boxes for Age and Marks (<b>ALTER ADD</b>), remove Age (<b>DROP COLUMN</b>), or widen the Name box from 30 to 40 squares (<b>MODIFY</b>). You cannot shrink the Name box to 5 squares once forms are filled: names would be cut. Retitling the form is <b>RENAME</b>; throwing away all filled forms but keeping the blank design is <b>TRUNCATE</b>; destroying the design too is <b>DROP</b>.</p>`,
 map:[['Box label / type / squares','column name / data type / size'],['Add a box','ALTER ADD'],['Remove a box','ALTER DROP COLUMN'],['Widen a box','ALTER MODIFY'],['Cannot shrink filled boxes','ALTER restriction'],['New form title','RENAME']],
 limit:'Paper forms can be reprinted; the database changes the existing table in place.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. CREATE, ALTER (ADD, DROP COLUMN, MODIFY), RENAME, TRUNCATE and DROP on a Student table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'DDL commands step by step'},
  {id:'cmd',kind:'box',x:480,y:110,w:840,h:50,text:'CREATE TABLE Student (Regno VARCHAR2(10), Name CHAR(30), DateOfBirth DATE, Address VARCHAR2(50));',size:12,fill:'#ffffff'},
  {id:'tn',kind:'text',x:480,y:185,size:17,text:'Student'},
  {id:'hd',kind:'box',x:480,y:230,w:700,h:46,text:'Regno | Name CHAR(30) | DateOfBirth | Address',size:15,fill:'#e4edf6'},
  {id:'nt',kind:'text',x:480,y:300,size:15,o:0,text:''},
  {id:'no',kind:'text',x:480,y:420,size:14,o:0,text:'ALTER cannot rename the table, rename a column (in most DBs) or shrink a column that has data'}
 ],
 steps:[
  {cap:'<b>CREATE</b>: every column needs a name, a type and a size. Columns are separated by commas, and the statement ends with a semicolon.',to:{}},
  {cap:'<b>ALTER … ADD</b> adds new columns without recreating the table.',
   to:{cmd:{text:'ALTER TABLE Student ADD (Age NUMBER(2), Marks NUMBER(3));'},hd:{text:'Regno | Name CHAR(30) | DateOfBirth | Address | Age | Marks',fill:'#eaf2e6',d:.3}}},
  {cap:'<b>DROP COLUMN</b> removes a column; <b>MODIFY</b> changes a column\'s type or size.',
   to:{cmd:{text:'ALTER TABLE Student DROP COLUMN Age;  ALTER TABLE Student MODIFY (Name VARCHAR2(40));'},hd:{text:'Regno | Name VARCHAR2(40) | DateOfBirth | Address | Marks',fill:'#fdf3d8',d:.3},no:{o:1,d:1}}},
  {cap:'<b>RENAME</b> keeps data and structure. <b>TRUNCATE</b> empties the table. <b>DROP</b> deletes it and all its data.',
   to:{cmd:{text:'RENAME Student TO Stu;'},tn:{text:'Stu'},hd:{fill:'#e4edf6'},no:{o:0},nt:{o:1,text:'TRUNCATE TABLE Stu → rows gone, table kept · DROP TABLE Stu → table gone',d:.6}}}
 ]},
tryit:{sim:'model',intro:'Student already holds data (longest name has 22 characters). Apply one ALTER and see the new structure.',
 inputs:[{id:'op',label:'ALTER TABLE Student ...',type:'select',options:['ADD (Age NUMBER(2), Marks NUMBER(3))','DROP COLUMN Address','MODIFY (Name VARCHAR2(40))','MODIFY (Name CHAR(15))','RENAME COLUMN Name TO FullName'],value:0}],
 compute:v=>{let s=BASE.map(r=>r.slice()),ok=true,msg='';
  if(v.op===0){s.push(['Age','NUMBER','2'],['Marks','NUMBER','3']);msg='two columns added';}
  else if(v.op===1){s=s.filter(r=>r[0]!=='Address');msg='Address and its data removed';}
  else if(v.op===2){s[1]=['Name','VARCHAR2','40'];msg='Name widened';}
  else if(v.op===3){ok=false;msg='rejected: cannot reduce size, existing names are up to 22 characters';}
  else{s[1][0]='FullName';msg='book: not a standard ALTER use; some databases (Oracle 9i+, MySQL 8) support it';}
  return{svg:tb(['Column','Data type','Size'],s,(ri)=>ok?null:(ri===1?'#f4c7c3':null)),outs:[['Result',ok?'done':'error',''],['Detail',msg,'']],note:'ALTER cannot rename the table, may not rename columns, and cannot shrink a column holding data.'};}},
example:{title:'Full Student script',
 html:`<pre>CREATE TABLE Student (
  Regno       VARCHAR2(10),
  Name        CHAR(30),
  DateOfBirth DATE,
  Address     VARCHAR2(50) );

ALTER TABLE Student ADD (Age NUMBER(2), Marks NUMBER(3));
ALTER TABLE Student DROP COLUMN Age;
ALTER TABLE Student MODIFY (Name VARCHAR2(40));
RENAME Student TO Stu;
TRUNCATE TABLE Stu;   -- empty, structure kept
DROP TABLE Stu;       -- gone</pre>${tb(['Column','Type','Size'],[['Regno','VARCHAR2','10'],['Name','VARCHAR2','40'],['DateOfBirth','DATE',''],['Address','VARCHAR2','50'],['Marks','NUMBER','3']],()=>null)}<p>Structure of Stu just before TRUNCATE.</p>`},
compare:{title:'ALTER ADD vs DROP COLUMN vs MODIFY',intro:'Three ways to change columns.',
 items:[{label:'ADD',html:'<p>New column(s); old rows get <mark class="d">NULL</mark> in it.</p>',effect:'more columns.'},
  {label:'DROP COLUMN',html:'<p>Column <mark class="d">and its data</mark> removed.</p>',effect:'fewer columns.'},
  {label:'MODIFY',html:'<p>Same column, new <mark class="d">type or size</mark>; cannot shrink if data exists.</p>',effect:'same count, new definition.'}],
 rule:'ADD grows, DROP COLUMN shrinks, MODIFY redefines.'},
quiz:[{q:'Three things each column needs in CREATE TABLE:',options:['name, data type, size','name, key, index','type, row, value','size, view, trigger'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Book list.'},
 {q:'Which is NOT allowed with ALTER TABLE?',options:['reducing column size when data exists','adding a column','dropping a column','increasing a column size'],answer:0,explain:'Book restriction.',miss:{1:'Allowed.',2:'Allowed.',3:'Allowed.'},hint:'Shrinking.'},
 {q:'To change a table\'s name you use:',options:['RENAME','ALTER MODIFY','UPDATE','TRUNCATE'],answer:0,explain:'Book.',miss:{1:'No.',2:'DML.',3:'Empties table.'},hint:'Name.'},
 {q:'ALTER TABLE Student MODIFY (Name VARCHAR2(40)); changes:',options:['the data type/size of Name','the value of Name in every row','the table name','nothing'],answer:0,explain:'Book.',miss:{1:'That is UPDATE.',2:'RENAME.',3:'No.'},hint:'Definition.'}],
exam:[{q:'Q. Explain CREATE, ALTER, TRUNCATE and DROP with syntax and examples.',marks:'10 marks',a:'<p>These DDL commands act on the structure (schema), not the data.</p><p><b>CREATE:</b> CREATE TABLE table_name (column datatype(size), ...); each column has name, type and size. Example: CREATE TABLE Student (Regno VARCHAR2(10), Name CHAR(30), DateOfBirth DATE, Address VARCHAR2(50));</p><p><b>ALTER:</b> modifies an existing table. Add: ALTER TABLE Student ADD (Age NUMBER(2), Marks NUMBER(3)); Drop column: ALTER TABLE Student DROP COLUMN Age; Modify: ALTER TABLE Student MODIFY (Name VARCHAR2(40)). Restrictions: cannot change table name (use RENAME), column name (in some systems), or reduce size of a column holding data.</p><p><b>TRUNCATE:</b> TRUNCATE TABLE Student; removes all rows, keeps structure.</p><p><b>DROP:</b> DROP TABLE Student; deletes the table and all data permanently.</p><p>(RENAME Student TO Stu; changes the name only.)</p>'}]});
})();
(function(){
const tb=window.dTb;
const ST=[['S101','Riya','Delhi','110001','BCA'],['S102','Aman','Noida','201301','BCA'],['A101','Kabir','Delhi','110001','BSc'],['S103','Riya','Delhi','110001','BCA'],['S104','Meera','Pune','411001','BBA']];
const COLS=['Regno','First_name','City','Pincode','Course'];
L({id:'dbms:3.2.8',source:'Introduction to DBMS, Module III, 3.2.8',
core:`<b>SELECT</b> views data: (a) all rows and columns <code>SELECT * FROM Student;</code> (b) specific columns with a condition <code>SELECT First_name, DateOfBirth FROM Student WHERE Regno = 'S101';</code> text values go in <b>single quotes</b>; WHERE fetches only matching rows. (c) <b>DISTINCT</b> removes duplicate rows from the result (<code>SELECT DISTINCT first_name, city, pincode FROM Student;</code>). (d) <b>ORDER BY</b> sorts: <b>ASC</b> (default, A to Z) or <b>DESC</b> (Z to A). <b>DELETE</b>: <code>DELETE FROM Student;</code> removes all rows (structure stays); <code>DELETE FROM Student WHERE Regno='A101';</code> removes matching rows; no match means nothing is deleted. To remove a <b>column</b> use <code>ALTER TABLE Student DROP COLUMN DateOfBirth</code>, not DELETE. <b>UPDATE</b>: all rows <code>UPDATE Student SET Course='MCA';</code>; specific rows with WHERE; <b>arithmetic</b> in SET: <code>UPDATE Employee SET Salary = Salary + Salary * 0.1 WHERE Employee_ID='E101';</code> (10% raise).`,
terms:[['SELECT *','all columns'],['WHERE','filter rows'],['DISTINCT','remove duplicate result rows'],['ORDER BY ... ASC/DESC','sort ascending (default) / descending'],['DELETE without WHERE','empties the table'],['SET col = col * ...','update using arithmetic']],
analogy:{title:'asking the class monitor for lists',
 story:`<p>"Read me everyone's details" is SELECT *. "Only the names of students from Delhi" adds columns and WHERE. "Which cities do we come from? Say each city once" is DISTINCT. "Read them alphabetically, or Z to A" is ORDER BY ASC / DESC. "Strike Kabir off the list" is DELETE ... WHERE; "strike everyone off but keep the blank list" is DELETE with no WHERE. "Change everyone's course to MCA" is UPDATE without WHERE; "give E101 a 10% raise" is UPDATE with arithmetic.</p>`,
 map:[['Read everything','SELECT *'],['Names from Delhi','column list + WHERE'],['Each city once','DISTINCT'],['Alphabetical / reverse','ORDER BY ASC / DESC'],['Strike one / all','DELETE with / without WHERE'],['10% raise','SET Salary = Salary + Salary*0.1']],
 limit:'The monitor might skip a name by mistake; SQL processes every row that matches, every time.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. SELECT with WHERE, DISTINCT and ORDER BY, then DELETE and UPDATE on a Student table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'SELECT, DELETE, UPDATE'},
  {id:'cmd',kind:'box',x:480,y:105,w:820,h:48,text:'SELECT * FROM Student;',size:14,fill:'#ffffff'},
  {id:'hd',kind:'box',x:480,y:170,w:560,h:40,text:'Regno | First_name | City | Course',size:14,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:212,w:560,h:38,text:'S101 | Asha | Delhi | BCA',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:252,w:560,h:38,text:'A101 | Ravi | Agra | BCA',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:292,w:560,h:38,text:'S102 | Asha | Delhi | BCA',size:14,fill:'#ffffff'},
  {id:'nt',kind:'text',x:480,y:370,size:15,text:'* = all rows and all columns'}
 ],
 steps:[
  {cap:'<b>SELECT *</b> shows every row and column. <b>WHERE</b> keeps only matching rows; text values go in single quotes.',
   to:{cmd:{text:'SELECT First_name FROM Student WHERE Regno = \'S101\';',d:1.2},r2:{o:.25,d:1.6},r3:{o:.25,d:1.6},r1:{fill:'#eaf2e6',d:1.6},nt:{text:'WHERE: only S101',d:1.6}}},
  {cap:'<b>DISTINCT</b> removes duplicate rows from the result. <b>ORDER BY</b> sorts it, ASC by default or DESC.',
   to:{cmd:{text:'SELECT DISTINCT First_name, City FROM Student ORDER BY City DESC;'},r1:{fill:'#ffffff'},r2:{o:1},r3:{o:.25},nt:{text:'Asha, Delhi appears once · sorted Z → A'}}},
  {cap:'<b>DELETE</b> removes rows that match WHERE; without WHERE it empties the table. To remove a column use ALTER, not DELETE.',
   to:{cmd:{text:'DELETE FROM Student WHERE Regno = \'A101\';'},r3:{o:1},r2:{o:0,d:.4},nt:{text:'1 row deleted · no match = nothing deleted'}}},
  {cap:'<b>UPDATE … SET</b> changes values, and SET can do arithmetic, such as a 10% raise.',
   to:{cmd:{text:'UPDATE Student SET Course = \'MCA\' WHERE Regno = \'S101\';'},r1:{text:'S101 | Asha | Delhi | MCA',fill:'#fdf3d8',d:.4},nt:{text:'SET Salary = Salary + Salary * 0.1 gives a 10% raise'}}}
 ]},
tryit:{sim:'model',intro:'Build a SELECT on Student and see the result.',
 inputs:[{id:'c',label:'Columns',type:'select',options:['*','First_name, City','City','Course'],value:1},{id:'w',label:'WHERE',type:'select',options:['(none)',"City = 'Delhi'","Course = 'BCA'","Regno = 'S101'"],value:0},{id:'d',label:'DISTINCT',type:'select',options:['no','yes'],value:0},{id:'o',label:'ORDER BY',type:'select',options:['(none)','First_name ASC','First_name DESC','City ASC'],value:0}],
 compute:v=>{let rows=ST.filter([r=>true,r=>r[2]==='Delhi',r=>r[4]==='BCA',r=>r[0]==='S101'][v.w]);
  if(v.o){const k=v.o===3?2:1,d=v.o===2?-1:1;rows=rows.slice().sort((a,b)=>a[k]<b[k]?-d:a[k]>b[k]?d:0);}
  const pick=[[0,1,2,3,4],[1,2],[2],[4]][v.c];let out=rows.map(r=>pick.map(i=>r[i]));const before=out.length;
  if(v.d){const s={};out=out.filter(r=>{const k=r.join('|');if(s[k])return false;s[k]=1;return true;});}
  const sql='SELECT '+(v.d?'DISTINCT ':'')+['*','First_name, City','City','Course'][v.c]+' FROM Student'+(v.w?' WHERE '+["","City = 'Delhi'","Course = 'BCA'","Regno = 'S101'"][v.w]:'')+(v.o?' ORDER BY '+['','First_name','First_name DESC','City'][v.o]:'')+';';
  return{svg:'<pre>'+sql+'</pre>'+tb(pick.map(i=>COLS[i]),out.length?out:[pick.map(()=>'-')],()=>null),outs:[['Rows',out.length,''],['Duplicates removed',before-out.length,'']],note:v.d?'DISTINCT compares only the selected columns.':'Try DISTINCT with City to see duplicates collapse.'};}},
example:{title:'UPDATE and DELETE from the book',
 html:`<pre>UPDATE Student SET Course = 'MCA';                    -- every row
UPDATE Student SET Course = 'MCA' WHERE Regno = 'A101'; -- one row
UPDATE Employee SET Salary = Salary + Salary * 0.1
 WHERE Employee_ID = 'E101';                          -- 50000 → 55000

DELETE FROM Student WHERE Regno = 'A101';  -- one row
DELETE FROM Student;                        -- all rows, table stays
ALTER TABLE Student DROP COLUMN DateOfBirth; -- remove a column (DDL)</pre>${tb(['Employee_ID','Salary before','Salary after'],[['E101',50000,55000],['E102',40000,40000]],(ri)=>ri===0?'#cfe3c8':null)}`},
compare:{title:'DELETE row vs DROP COLUMN vs UPDATE to NULL',intro:'Three ways to "remove" a value.',
 items:[{label:'DELETE ... WHERE',html:'<p>Removes the <mark class="d">whole row</mark>.</p>',effect:'fewer rows.'},
  {label:'ALTER ... DROP COLUMN',html:'<p>Removes the <mark class="d">whole column</mark> for every row (DDL).</p>',effect:'fewer columns.'},
  {label:'UPDATE SET col = NULL',html:'<p>Blanks <mark class="d">one cell</mark>; row and column stay.</p>',effect:'same shape.'}],
 rule:'DELETE takes rows, DROP COLUMN takes columns, UPDATE changes cells.'},
quiz:[{q:'The default order of ORDER BY is:',options:['ASC','DESC','random','insertion order'],answer:0,explain:'Book.',miss:{1:'Must be written.',2:'No.',3:'No.'},hint:'A to Z.'},
 {q:'To remove duplicate rows from a result you use:',options:['DISTINCT','UNIQUE','ORDER BY','GROUP'],answer:0,explain:'Book.',miss:{1:'That is a constraint.',2:'Sorts.',3:'No.'},hint:'Distinct.'},
 {q:'UPDATE Student SET Course = \'MCA\'; (no WHERE) changes:',options:['every row','no rows','the first row','the table name'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'No filter.'},
 {q:'Text values in WHERE must be enclosed in:',options:['single quotes','brackets','nothing','double slashes'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'\'S101\''},
 {q:'To delete a column you use:',options:['ALTER TABLE ... DROP COLUMN','DELETE FROM ... WHERE','TRUNCATE','UPDATE'],answer:0,explain:'Book note.',miss:{1:'Deletes rows.',2:'Empties table.',3:'Changes values.'},hint:'Structure change.'}],
exam:[{q:'Q. Explain SELECT, UPDATE and DELETE with examples.',marks:'10 marks',a:'<p><b>SELECT</b> retrieves data. All: SELECT * FROM Student; Specific with condition: SELECT First_name, DateOfBirth FROM Student WHERE Regno=\'S101\'; (text in single quotes). DISTINCT removes duplicates: SELECT DISTINCT first_name, city, pincode FROM Student; ORDER BY sorts: SELECT * FROM Student ORDER BY First_name DESC; (ASC is default).</p><p><b>DELETE</b> removes rows. All: DELETE FROM Student; (structure stays). Specific: DELETE FROM Student WHERE Regno=\'A101\'. Columns are removed with ALTER TABLE ... DROP COLUMN.</p><p><b>UPDATE</b> modifies rows. All: UPDATE Student SET Course=\'MCA\'; Specific: ... WHERE Regno=\'A101\'; Arithmetic: UPDATE Employee SET Salary = Salary + Salary*0.1 WHERE Employee_ID=\'E101\'; (10% increase).</p>'}]});
})();
(function(){
const tb=window.dTb;
const FN={
 'UPPER(s)':s=>s.toUpperCase(),'LOWER(s)':s=>s.toLowerCase(),'CHAR_LENGTH(s)':s=>s.length,'ASCII(s)':s=>s.length?s.charCodeAt(0):0,
 "CONCAT(s, 'Base')":s=>s+'Base',"CONCAT_WS('-', s, '2025')":s=>s+'-2025','SUBSTRING(s, 5, 3)':s=>s.substr(4,3),"INSTR(s, 'a')":s=>s.indexOf('a')+1,
 "REPLACE(s, 'a', 'A')":s=>s.split('a').join('A'),"LPAD(s, 12, '*')":s=>s.length>=12?s.slice(0,12):'*'.repeat(12-s.length)+s,"RPAD(s, 12, '*')":s=>s.length>=12?s.slice(0,12):s+'*'.repeat(12-s.length),
 'TRIM(s)':s=>s.trim(),"REPEAT(s, 2)":s=>s+s,"INSERT(s, 2, 3, 'XY')":s=>s.slice(0,1)+'XY'+s.slice(4)};
const NAMES=Object.keys(FN);
L({id:'dbms:3.2.9',source:'Introduction to DBMS, Module III, 3.2.9',
core:`String functions are built-in operations to manipulate, analyse and transform text (formatting, pattern matching, extracting/modifying parts). Ten groups (MySQL names): <b>1 Character/length</b>: ASCII('A')→65, CHAR(65)→'A', CHAR_LENGTH('India')→5 (characters), LENGTH (bytes). <b>2 Concatenation</b>: CONCAT('Data','Base')→'DataBase'; CONCAT_WS('-','2025','10','22')→'2025-10-22'. <b>3 Conversion</b>: BIN(12)→'1100', HEX(255)→'FF', OCT(8)→'10', UNHEX('41')→'A', CONV(255,10,16)→'FF'. <b>4 Searching</b>: INSTR('Database','base')→5, LOCATE('SQL','MySQL')→3 (arguments reversed), FIND_IN_SET('b','a,b,c')→2. <b>5 Substring/replace</b>: SUBSTRING('Database',5,3)→'bas', INSERT('HelloWorld',6,5,'SQL')→'HelloSQL', REPLACE, SUBSTRING_INDEX('red,blue,green',',',2)→'red,blue'. <b>6 Case</b>: UPPER/UCASE, LOWER/LCASE. <b>7 Padding/trimming</b>: LPAD('SQL',6,'*')→'***SQL', RPAD, TRIM, LTRIM, RTRIM. <b>8 Comparison</b>: STRCMP('A','B')→-1 (0 equal, 1 greater), REGEXP/RLIKE→1/0, SOUNDEX (sounds-alike). <b>9 Formatting</b>: FORMAT(1234567.89,2)→'1,234,567.89', QUOTE, ORD('A')→65. <b>10 Misc</b>: REPEAT('*',5), EXPORT_SET, FIELD('b','a','b','c')→2, ELT(2,'One','Two','Three')→'Two'.`,
terms:[['CHAR_LENGTH vs LENGTH','characters vs bytes'],['CONCAT_WS','concatenate with a separator'],['INSTR / LOCATE','position of a substring (1-based)'],['SUBSTRING(s,pos,len)','part of a string'],['LPAD / RPAD','pad to a length'],['STRCMP','0, -1 or 1']],
analogy:{title:'a tailor working on a piece of cloth (the string)',
 story:`<p>Measuring the cloth is CHAR_LENGTH; stitching two pieces together is CONCAT, with a ribbon between them CONCAT_WS. Cutting out a piece from the 5th inch, 3 inches long, is SUBSTRING. Finding where the first button is sewn is INSTR. Replacing all blue buttons with red is REPLACE. Adding border cloth on the left to reach a size is LPAD; trimming loose threads at the ends is TRIM. Dyeing it all dark or light is UPPER / LOWER.</p>`,
 map:[['Measure','CHAR_LENGTH'],['Stitch together','CONCAT / CONCAT_WS'],['Cut a piece','SUBSTRING'],['Find a button','INSTR / LOCATE'],['Swap buttons','REPLACE'],['Add border / trim threads','LPAD, RPAD / TRIM'],['Dye','UPPER / LOWER']],
 limit:'The tailor changes the cloth; SQL string functions return a new value and leave the stored column unchanged (unless used in UPDATE).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. SQL string functions cut, join, search, pad and change text. Watch each one act on a word.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'String functions'},
  {id:'in',kind:'box',x:480,y:130,w:620,h:56,text:'CHAR_LENGTH(\'India\')',size:18,fill:'#ffffff'},
  {id:'ar',kind:'flow',x0:480,y0:170,x1:480,y1:250,art:'dot',n:2,period:1,arc:0},
  {id:'out',kind:'box',x:480,y:290,w:360,h:60,text:'5',size:22,fill:'#eaf2e6'},
  {id:'gr',kind:'text',x:480,y:380,size:15,text:'group 1: character / length'},
  {id:'ls',kind:'text',x:480,y:470,size:13,o:0,text:'ten groups: length · concat · conversion · search · substring · case · padding · compare · format · other'}
 ],
 steps:[
  {cap:'String functions are built-in tools for text. <b>CHAR_LENGTH</b> counts characters: \'India\' has 5.',to:{}},
  {cap:'<b>CONCAT</b> joins strings; <b>CONCAT_WS</b> joins them with a separator.',to:{in:{text:'CONCAT_WS(\'-\', \'2025\', \'10\', \'22\')'},out:{text:'2025-10-22'},gr:{text:'group 2: concatenation'}}},
  {cap:'<b>SUBSTRING</b>(text, start, length) cuts out a piece: from position 5, take 3 letters.',to:{in:{text:'SUBSTRING(\'Database\', 5, 3)'},out:{text:'bas'},gr:{text:'group 5: substring / replace'}}},
  {cap:'<b>INSTR</b> finds where a word starts; <b>LOCATE</b> does the same with arguments reversed.',to:{in:{text:'INSTR(\'Database\', \'base\')'},out:{text:'5'},gr:{text:'group 4: searching'}}},
  {cap:'<b>LPAD</b> pads on the left, <b>UPPER</b> and <b>LOWER</b> change case, and <b>FORMAT</b> adds commas to numbers.',
   to:{in:{text:'LPAD(\'SQL\', 6, \'*\')'},out:{text:'***SQL'},gr:{text:'group 7: padding / trimming'},ls:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Pick a string and a function; the result is computed the way MySQL does.',
 inputs:[{id:'s',label:'s =',type:'select',options:['Database','  Data  ','Amity Online','sql'],value:0},{id:'f',label:'Function',type:'select',options:NAMES,value:6}],
 compute:v=>{const s=['Database','  Data  ','Amity Online','sql'][v.s];const r=FN[NAMES[v.f]](s);
  const cells=s.split('').map((c,i)=>[i+1,c===' '?'␣':c]);
  return{svg:tb(['pos','char'],cells,()=>null),outs:[['SELECT '+NAMES[v.f].replace(/\bs\b/,"'"+s+"'"),typeof r==='number'?String(r):"'"+r+"'",'']],note:'Positions start at 1. Functions return a new value; the input is not changed.'};}},
example:{title:'Using string functions on a table',
 html:`<pre>SELECT CONCAT_WS(' ', UPPER(first_name), last_name) AS full_name,
       CHAR_LENGTH(first_name)                    AS len,
       LPAD(roll_no, 5, '0')                      AS roll
FROM   Student;</pre>${tb(['full_name','len','roll'],[['RIYA Sharma',4,'00042'],['AMAN Verma',4,'00107']],()=>null)}<p>Book note: <code>EXPORT_SET(5,'Y','N',',')</code> really returns 64 values (Y,N,Y,N,N,...) because MySQL defaults to 64 bits; to get 'Y,N,Y' write <code>EXPORT_SET(5,'Y','N',',',3)</code>.</p>`},
compare:{title:'INSTR vs LOCATE vs FIND_IN_SET',intro:'All return a position.',
 items:[{label:'INSTR(str, substr)',html:'<p>Big string <mark class="d">first</mark>. INSTR(\'Database\',\'base\') → 5.</p>',effect:'position of substring.'},
  {label:'LOCATE(substr, str)',html:'<p>Same job, arguments <mark class="d">reversed</mark>. LOCATE(\'SQL\',\'MySQL\') → 3.</p>',effect:'position of substring.'},
  {label:'FIND_IN_SET(str, list)',html:'<p>Position in a <mark class="d">comma-separated list</mark>, counted by item. (\'b\',\'a,b,c\') → 2.</p>',effect:'item number.'}],
 rule:'INSTR and LOCATE count characters; FIND_IN_SET counts list items.'},
quiz:[{q:"SELECT SUBSTRING('Database', 5, 3); returns:",options:["'bas'","'aba'","'base'","'Dat'"],answer:0,explain:'Positions 5,6,7.',miss:{1:'Starts at position 4.',2:'Length 3, not 4.',3:'Starts at 1.'},hint:'Start counting from 1.'},
 {q:"CHAR_LENGTH('India') returns:",options:['5','4','6','India'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Count letters.'},
 {q:"STRCMP('A','B') returns:",options:['-1','0','1','B'],answer:0,explain:'First is smaller.',miss:{1:'Equal.',2:'First greater.',3:'No.'},hint:'A < B.'},
 {q:"LPAD('SQL', 6, '*') returns:",options:["'***SQL'","'SQL***'","'*SQL'","'SQL'"],answer:0,explain:'Book.',miss:{1:'RPAD.',2:'Length must be 6.',3:'No.'},hint:'Left.'},
 {q:'Which function joins strings with a separator?',options:['CONCAT_WS','CONCAT','REPEAT','ELT'],answer:0,explain:'WS = with separator.',miss:{1:'No separator.',2:'Repeats.',3:'Picks by index.'},hint:'WS.'}],
exam:[{q:'Q. Explain any eight SQL string functions with examples.',marks:'8 marks',a:'<p>String functions are built-in functions to manipulate and transform text.</p><p>1. <b>UPPER(\'sql\')</b> → \'SQL\'. 2. <b>LOWER(\'SQL\')</b> → \'sql\'. 3. <b>CHAR_LENGTH(\'India\')</b> → 5. 4. <b>CONCAT(\'Data\',\'Base\')</b> → \'DataBase\'. 5. <b>SUBSTRING(\'Database\',5,3)</b> → \'bas\'. 6. <b>INSTR(\'Database\',\'base\')</b> → 5. 7. <b>REPLACE(\'SQL Basics\',\'SQL\',\'MySQL\')</b> → \'MySQL Basics\'. 8. <b>LPAD(\'SQL\',6,\'*\')</b> → \'***SQL\'. 9. <b>TRIM(\' Data \')</b> → \'Data\'. 10. <b>ASCII(\'A\')</b> → 65.</p>'}]});
})();
(function(){
const tb=window.dTb;
const S0=[['Riya','BCA','Active'],['Aman','MCA','Inactive'],['Kabir','BCA','Active'],['Meera','BBA','Active']];
L({id:'dbms:3.2.10',source:'Introduction to DBMS, Module III, 3.2.10',
core:`A <b>view</b> is a <b>virtual table</b>: not a physical table but a <b>stored, named query</b> over one or more base tables that retrieves data whenever it is used. Uses: simplify frequent/complex queries; <b>restrict access</b> to sensitive data; present data in a specific format without changing tables. <b>Two types:</b> <b>1. Dynamic views</b>: refresh <b>automatically</b> when base tables change (real-time); one or many tables; store only the query definition; for multi-table views the tables should share a primary key or matching columns/types. <code>CREATE VIEW Active_Students AS SELECT Name, Course, Status FROM Student WHERE Status='Active';</code> <b>2. Static views</b>: refreshed <b>manually</b>; a <b>snapshot</b> for reports/analytics (<code>Sales_Report_2024</code> with SUM ... GROUP BY). <b>Behaviour:</b> new/removed base columns appear automatically in dynamic views, static views must be redefined; type/constraint changes reflect; default/domain changes may need refresh. <b>Advantages:</b> simpler queries, security, data independence, logical organisation without duplication. <b>Disadvantages:</b> performance overhead on large data, limited updates (views with joins/aggregates often cannot be updated), dependency issues (dropping/altering base tables can invalidate views).`,
terms:[['View','virtual table = stored query'],['Base table','real table the view reads from'],['Dynamic view','always shows current data'],['Static view','snapshot, refreshed manually'],['Data independence','apps use the view even if tables change'],['Updatable view','simple views only; joins/aggregates usually not']],
analogy:{title:'a window vs a photograph',
 story:`<p>A <b>dynamic view</b> is a window in the staff room that looks onto the playground: whatever happens outside, you see it now. A <b>static view</b> is a photograph of the playground taken on Sports Day: it stays the same until someone takes a new photo. In both cases the playground (base table) is the real thing; the window and photo just show part of it. A window with frosted glass on one side hides what you should not see (security).</p>`,
 map:[['Playground','base table'],['Window','dynamic view'],['Photograph','static view (snapshot)'],['Taking a new photo','manual refresh'],['Frosted part of glass','hiding sensitive rows/columns'],['Wall demolished','base table dropped: view breaks']],
 limit:'You cannot move the playground swings through a photograph; many views likewise cannot be updated.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A view is a saved query that looks like a table. Dynamic views follow the base table; static views are snapshots.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'A view is a window'},
  {id:'bl',kind:'text',x:250,y:100,size:15,text:'Student (base table)'},
  {id:'b1',kind:'box',x:250,y:150,w:340,h:38,text:'Asha | BCA | Active',size:14,fill:'#ffffff'},
  {id:'b2',kind:'box',x:250,y:190,w:340,h:38,text:'Ravi | BCA | Left',size:14,fill:'#ffffff'},
  {id:'b3',kind:'box',x:250,y:230,w:340,h:38,text:'Meena | MCA | Active',size:14,fill:'#ffffff'},
  {id:'b4',kind:'box',x:250,y:270,w:340,h:38,text:'Kiran | BCA | Active',size:14,fill:'#eaf2e6',o:0},
  {id:'vl',kind:'text',x:720,y:100,size:15,o:0,text:'Active_Students (view)'},
  {id:'v1',kind:'box',x:720,y:150,w:300,h:38,text:'Asha | BCA',size:14,fill:'#e4edf6',o:0},
  {id:'v2',kind:'box',x:720,y:190,w:300,h:38,text:'Meena | MCA',size:14,fill:'#e4edf6',o:0},
  {id:'v3',kind:'box',x:720,y:230,w:300,h:38,text:'Kiran | BCA',size:14,fill:'#e4edf6',o:0},
  {id:'f',kind:'flow',x0:430,y0:190,x1:560,y1:190,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'sq',kind:'box',x:480,y:350,w:820,h:46,text:'CREATE VIEW Active_Students AS SELECT Name, Course FROM Student WHERE Status = \'Active\';',size:13,fill:'#ffffff',o:0},
  {id:'nt',kind:'text',x:480,y:420,size:15,o:0,text:''},
  {id:'ad',kind:'text',x:480,y:470,size:14,o:0,text:'+ simpler queries, security, data independence · − slower on big joins, some views cannot be updated'}
 ],
 steps:[
  {cap:'A <b>view</b> is a virtual table: a stored, named query. It shows data from base tables without storing its own copy.',
   to:{sq:{o:1,d:.2},f:{o:1,d:.6},vl:{o:1,d:.8},v1:{o:1,d:1},v2:{o:1,d:1.1}}},
  {cap:'A <b>dynamic view</b> refreshes automatically. Add Kiran (Active) to the base table and the view shows Kiran at once.',
   to:{b4:{o:1,d:.2},v3:{o:1,d:.8},nt:{o:1,text:'dynamic: always up to date (stores only the query)',d:1}}},
  {cap:'A <b>static view</b> is a snapshot, refreshed by hand, useful for reports such as Sales_Report_2024. Views simplify queries and hide sensitive columns.',
   to:{nt:{text:'static: a snapshot for reports, refreshed manually'},v3:{o:.35},ad:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Change a base-table row, then see what each kind of view shows.',
 inputs:[{id:'ch',label:'Change in Student',type:'select',options:['none',"Aman: Status → 'Active'","Riya: Status → 'Inactive'","INSERT ('Zoya','BCA','Active')"],value:1},{id:'rf',label:'Static view refreshed?',type:'select',options:['no','yes'],value:0}],
 compute:v=>{let S=S0.map(r=>r.slice());if(v.ch===1)S[1][2]='Active';if(v.ch===2)S[0][2]='Inactive';if(v.ch===3)S.push(['Zoya','BCA','Active']);
  const act=S.filter(r=>r[2]==='Active').map(r=>[r[0],r[1]]);const old=S0.filter(r=>r[2]==='Active').map(r=>[r[0],r[1]]);const st=v.rf?act:old;
  return{svg:'<p><b>Dynamic view Active_Students</b></p>'+tb(['Name','Course'],act,()=>null)+'<p><b>Static snapshot</b></p>'+tb(['Name','Course'],st,()=>v.rf?null:'#fbe9b7'),outs:[['Dynamic view rows',act.length,''],['Static view rows',st.length,v.rf?'(refreshed)':'(stale)']],note:'The dynamic view re-runs its query each time; the static one keeps old data until refreshed.'};}},
example:{title:'Creating and using views',
 html:`<pre>CREATE VIEW Active_Students AS
SELECT Name, Course, Status FROM Student WHERE Status = 'Active';

SELECT * FROM Active_Students WHERE Course = 'BCA';  -- use like a table

-- Security: clerks see names but not fees
CREATE VIEW Student_Public AS SELECT Regno, Name, Course FROM Student;
GRANT SELECT ON Student_Public TO clerk;

CREATE VIEW Sales_Report_2024 AS
SELECT Product_ID, SUM(Sales_Amount) AS Total_Sales
FROM Sales WHERE YEAR(Sale_Date) = 2024 GROUP BY Product_ID;

DROP VIEW Active_Students;   -- removes the definition only, not the data</pre><p>Note: in most databases a plain <code>CREATE VIEW</code> is always "dynamic". What the book calls a static view is built with <code>CREATE MATERIALIZED VIEW</code> (Oracle, PostgreSQL) and refreshed with a REFRESH command.</p>`},
compare:{title:'Dynamic view vs static view vs table',intro:'',
 items:[{label:'Table',html:'<p><mark class="d">Stores rows</mark> physically.</p>',effect:'the real data.'},
  {label:'Dynamic view',html:'<p>Stores <mark class="d">only the query</mark>; always <mark class="d">current</mark>.</p>',effect:'live window.'},
  {label:'Static view',html:'<p>Holds a <mark class="d">snapshot</mark>; <mark class="d">manual refresh</mark>.</p>',effect:'consistent report data.'}],
 rule:'Table holds data; dynamic view re-asks the table; static view remembers an old answer.'},
quiz:[{q:'A view is best described as:',options:['a stored query that acts as a virtual table','a copy of a table on disk','an index','a trigger'],answer:0,explain:'Book.',miss:{1:'Not physical (dynamic).',2:'No.',3:'No.'},hint:'Virtual.'},
 {q:'Which view type refreshes automatically?',options:['dynamic','static','both','neither'],answer:0,explain:'Book.',miss:{1:'Manual.',2:'No.',3:'No.'},hint:'Real time.'},
 {q:'A disadvantage of views:',options:['dropping the base table can invalidate them','they always store duplicate data','they cannot be queried','they need no permissions'],answer:0,explain:'Dependency issues.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Dependency.'},
 {q:'Views improve security by:',options:['showing only selected rows/columns','encrypting the disk','deleting sensitive data','blocking all users'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Restrict.'},
 {q:'Static views suit:',options:['reports needing unchanged data','live dashboards','triggers','indexes'],answer:0,explain:'Book.',miss:{1:'Dynamic.',2:'No.',3:'No.'},hint:'Snapshot.'}],
exam:[{q:'Q. What is a view? Explain its types, advantages and disadvantages.',marks:'10 marks',a:'<p>A view is a virtual table: a stored, named query over one or more base tables, which retrieves data when accessed. It simplifies queries, restricts access and presents data in a chosen format.</p><p><b>Dynamic view:</b> updates automatically when base tables change; stores only the query. Example: CREATE VIEW Active_Students AS SELECT Name, Course, Status FROM Student WHERE Status=\'Active\';</p><p><b>Static view:</b> manually refreshed snapshot, useful for reports. Example: Sales_Report_2024 with SUM(Sales_Amount) GROUP BY Product_ID.</p><p><b>Advantages:</b> simplifies complex queries; security (restricted rows/columns); data independence; logical organisation without duplication.</p><p><b>Disadvantages:</b> performance overhead on large data; limited updates on views with joins/aggregates; dependency issues when base tables are dropped/altered.</p>'}]});
})();
(function(){
const tb=window.dTb;
const STU={cols:['Stud_No','Stud_Name','Stud_Phone','Stud_State','Stud_Country','Stud_Age'],rows:[[1,'Ram','9728271721','Haryana','India',20],[2,'Ram','9898291281','Punjab','India',19],[3,'Sujit','7838291981','Rajasthan','India',18],[4,'Suresh','-','Punjab','India',21]]};
function fdCheck(T,xi,yi){const bad=[];for(let a=0;a<T.rows.length;a++)for(let b=a+1;b<T.rows.length;b++){if(xi.every(i=>T.rows[a][i]===T.rows[b][i])&&!yi.every(i=>T.rows[a][i]===T.rows[b][i]))bad.push([a,b]);}return bad;}
window.dFD=fdCheck;
L({id:'dbms:4.1.1',source:'Introduction to DBMS, Module IV introduction, Unit 4.1 introduction + 4.1.1',
core:`<b>Module IV, Database design</b>: structuring data into tables, relationships and constraints for accuracy, consistency and easy access; minimise redundancy, prevent anomalies; steps: identify entities, find functional dependencies, apply normalisation. <b>4.1</b>: a <b>functional dependency (FD)</b> says how one attribute uniquely determines another (Roll No determines Name and Address); FDs are the basis of normalisation.<br><b>4.1.1</b>: <b>A → B</b> means: if two tuples have the <b>same A</b>, they <b>must have the same B</b>. Usually between a primary key (<b>determinant</b>, left side) and a non-key attribute (<b>dependent</b>, right side). STUDENT: STUD_NO → STUD_NAME, STUD_PHONE hold; STUD_NAME → STUD_STATE does not (two Rams, different states). STUD_STATE → STUD_COUNTRY holds; Emp_Id → Emp_Name; DeptId → DeptName; COURSE_NO → COURSE_NAME. <b>Key terms</b>: axiom (inference rule to derive FDs), decomposition (split a table), determinant, dependent, union (merge tables with the same key). <b>Armstrong's axioms</b>: reflexivity (Y ⊆ X ⇒ X → Y), augmentation (X → Y ⇒ XZ → YZ), transitivity (X → Y, Y → Z ⇒ X → Z).`,
terms:[['A → B','same A always gives same B'],['Determinant','left side (A)'],['Dependent','right side (B)'],['Axiom','rule to derive new FDs'],['Decomposition','split a table'],['Armstrong\'s axioms','reflexivity, augmentation, transitivity']],
analogy:{title:'roll number on an answer sheet',
 story:`<p>If you know a roll number, the exam office can tell you exactly one name and one phone number: roll number <b>determines</b> name. But if you only know the name "Ram", the office might find two Rams in different states, so name does <b>not</b> determine state. And whoever lives in Punjab or Haryana lives in India: state determines country.</p>`,
 map:[['Roll number','determinant (Stud_No)'],['Exactly one name','Stud_No → Stud_Name'],['Two Rams, two states','Stud_Name ↛ Stud_State'],['Punjab means India','Stud_State → Stud_Country']],
 limit:'An FD is a rule about all valid data, not just today\'s rows; sample data can only disprove an FD, never fully prove it.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A functional dependency A → B: same A always means same B. Test it on real rows.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Functional dependency A → B'},
  {id:'h',kind:'box',x:480,y:120,w:620,h:42,text:'STUD_NO | STUD_NAME | STUD_PHONE | STUD_STATE | COUNTRY',size:13,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:164,w:620,h:38,text:'1 | RAM | 9716… | Haryana | India',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:204,w:620,h:38,text:'2 | RAM | 9898… | Punjab | India',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:244,w:620,h:38,text:'3 | SUJIT | 7898… | Rajasthan | India',size:14,fill:'#ffffff'},
  {id:'fd',kind:'box',x:480,y:330,w:520,h:56,text:'STUD_NO → STUD_NAME, STUD_PHONE',size:17,fill:'#eaf2e6',o:0},
  {id:'ok',art:'check',x:780,y:330,s:.55,o:0},
  {id:'no',art:'cross',x:780,y:330,s:.55,o:0},
  {id:'ex',kind:'text',x:480,y:400,size:15,o:0,text:'every STUD_NO appears with exactly one name and phone'},
  {id:'tm',kind:'text',x:480,y:470,size:14,o:0,text:'left side = determinant · right side = dependent · FDs are the basis of normalisation'}
 ],
 steps:[
  {cap:'<b>A → B</b> means: if two rows have the same A, they must have the same B. A is the <b>determinant</b>, B the <b>dependent</b>.',to:{tm:{o:1,d:.3}}},
  {cap:'STUD_NO → STUD_NAME, STUD_PHONE <b>holds</b>: each student number always goes with one name and one phone.',to:{fd:{o:1,d:.2},ok:{o:1,d:.6},ex:{o:1,d:.8}}},
  {cap:'STUD_NAME → STUD_STATE does <b>not</b> hold: there are two RAMs living in different states.',
   to:{fd:{text:'STUD_NAME → STUD_STATE',fill:'#f8e3dc'},ok:{o:0},no:{o:1,d:.4},r1:{fill:'#fdf3d8',d:.2},r2:{fill:'#fdf3d8',d:.2},ex:{text:'same name RAM → Haryana and Punjab'}}},
  {cap:'STUD_STATE → COUNTRY holds: each state is always in one country. Other examples: Emp_Id → Emp_Name, DeptId → DeptName.',
   to:{fd:{text:'STUD_STATE → COUNTRY',fill:'#eaf2e6'},no:{o:0},ok:{o:1,d:.4},r1:{fill:'#ffffff'},r2:{fill:'#ffffff'},ex:{text:'every state appears with exactly one country'}}}
 ]},
tryit:{sim:'model',intro:'Test an FD X → Y on the STUDENT table. Red rows break the rule (same X, different Y).',
 inputs:[{id:'x',label:'X (determinant)',type:'select',options:STU.cols,value:1},{id:'y',label:'Y (dependent)',type:'select',options:STU.cols,value:3}],
 compute:v=>{const bad=fdCheck(STU,[v.x],[v.y]);const br=new Set();bad.forEach(p=>{br.add(p[0]);br.add(p[1]);});
  return{svg:tb(STU.cols,STU.rows,(ri,ci)=>br.has(ri)&&(ci===v.x||ci===v.y)?'#f4c7c3':(ci===v.x||ci===v.y?'#eef4e8':null)),outs:[['FD',STU.cols[v.x]+' → '+STU.cols[v.y],''],['Holds in this data?',bad.length?'no':'yes',''],['Violating pairs',bad.map(p=>'rows '+(p[0]+1)+'&'+(p[1]+1)).join(', ')||'none','']],note:v.x===v.y?'X → X always holds (reflexivity).':'One counter-example pair is enough to break an FD.'};}},
example:{title:'Finding FDs from the book tables',
 html:`${tb(['DeptId','DeptName'],[['001','Finance'],['002','Marketing'],['003','HR']],()=>null)}<p>DeptId → DeptName. Emp_Id → Emp_Name (101 Raj, 102 Anita).</p><pre>STUD_NO    → STUD_NAME, STUD_PHONE, STUD_STATE, STUD_COUNTRY, STUD_AGE
STUD_STATE → STUD_COUNTRY
COURSE_NO  → COURSE_NAME
STUD_NAME  ↛ STUD_STATE   (Ram: Haryana and Punjab)</pre><p>Book note: the text writes "STUD_NAME → STUD_ADDR does not hold", but the table has no address column; the same point is shown with STUD_STATE.</p>`},
compare:{title:'Determinant vs dependent',intro:'Two sides of A → B.',
 items:[{label:'Determinant (A)',html:'<p><mark class="d">Left</mark> side. Knowing it fixes the other. Usually a <mark class="d">key</mark>.</p>',effect:'Stud_No.'},
  {label:'Dependent (B)',html:'<p><mark class="d">Right</mark> side. Its value is decided by A.</p>',effect:'Stud_Name.'}],
 rule:'Same determinant ⇒ same dependent.'},
quiz:[{q:'A → B means:',options:['tuples with the same A have the same B','A and B are equal','B determines A','A is NULL'],answer:0,explain:'Book.',miss:{1:'No.',2:'Reverse.',3:'No.'},hint:'Same A.'},
 {q:'In STUDENT, which FD does NOT hold?',options:['Stud_Name → Stud_State','Stud_No → Stud_Name','Stud_State → Stud_Country','Stud_No → Stud_Age'],answer:0,explain:'Two Rams in different states.',miss:{1:'Holds.',2:'Holds.',3:'Holds.'},hint:'Ram.'},
 {q:'The left-hand side of an FD is called the:',options:['determinant','dependent','axiom','union'],answer:0,explain:'Book key terms.',miss:{1:'Right side.',2:'Rule.',3:'Merge.'},hint:'Determines.'},
 {q:'If X → Y and Y → Z then X → Z is the:',options:['transitivity rule','reflexivity rule','augmentation rule','union rule'],answer:0,explain:'Armstrong.',miss:{1:'Subset.',2:'Add Z both sides.',3:'No.'},hint:'Chain.'}],
exam:[{q:'Q. What is functional dependency? Explain with an example.',marks:'5 marks',a:'<p>A functional dependency A → B is a relationship between two sets of attributes: if two tuples have the same value of A, they must have the same value of B. A is the determinant and B the dependent; usually A is a primary key.</p><p>Example STUDENT(Stud_No, Stud_Name, Stud_Phone, Stud_State, Stud_Country, Stud_Age): Stud_No → Stud_Name, Stud_Phone; Stud_State → Stud_Country. Stud_Name → Stud_State does not hold because two students named Ram live in different states. Other examples: Emp_Id → Emp_Name; DeptId → DeptName.</p><p>FDs are derived using Armstrong\'s axioms (reflexivity, augmentation, transitivity) and are the basis of normalisation.</p>'}]});

L({id:'dbms:4.1.2',source:'Introduction to DBMS, Module IV, 4.1.2',
core:`Three rules (<b>Armstrong's axioms</b>) derive new FDs from known ones. <b>1. Reflexive</b>: if Y ⊆ X then <b>X → Y</b> (knowing a student's full record you know their name and ID). <b>2. Augmentation</b>: if X → Y then <b>XZ → YZ</b> (Student_ID → Name ⇒ Student_ID, Course → Name, Course). <b>3. Transitivity</b>: if X → Y and Y → Z then <b>X → Z</b> (Employee_ID → Department, Department → Manager ⇒ Employee_ID → Manager). They are the foundation for reasoning about and simplifying FDs.`,
terms:[['Reflexive','subset on the right: X → part of X'],['Augmentation','add the same Z to both sides'],['Transitivity','chain X → Y → Z'],['Armstrong\'s axioms','these three rules'],['Derived FD','one found by the rules, not given']],
analogy:{title:'a school ID card',
 story:`<p><b>Reflexive</b>: if you hold a card showing ID and name, you certainly know the name on it. <b>Augmentation</b>: if ID tells you the name, then ID plus today's class tells you name plus today's class. <b>Transitivity</b>: ID tells you the department; department tells you the HOD; so ID tells you the HOD.</p>`,
 map:[['Card shows ID+name ⇒ name','reflexive'],['ID+class ⇒ name+class','augmentation'],['ID ⇒ dept ⇒ HOD','transitivity']],
 limit:'The rules derive only what logically follows from given FDs; they do not discover FDs from data.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Armstrong\'s three axioms: reflexive, augmentation and transitivity, each with a worked example.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Armstrong\'s axioms'},
  {id:'rule',kind:'box',x:480,y:120,w:560,h:56,text:'Reflexive: if Y ⊆ X then X → Y',size:18,fill:'#e4edf6'},
  {id:'a',kind:'box',x:250,y:250,w:300,h:60,text:'{Student_ID, Name}',size:16,fill:'#ffffff'},
  {id:'b',kind:'box',x:710,y:250,w:300,h:60,text:'Name',size:16,fill:'#ffffff'},
  {id:'f',kind:'flow',x0:405,y0:250,x1:555,y1:250,art:'dot',n:2,period:1.1,arc:0},
  {id:'c',kind:'box',x:710,y:360,w:300,h:60,text:'',size:16,fill:'#ffffff',o:0},
  {id:'f2',kind:'flow',x0:710,y0:285,x1:710,y1:325,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'g',kind:'flow',x0:405,y0:270,x1:555,y1:350,art:'dot',n:2,period:1.1,arc:0,o:0},
  {id:'nt',kind:'text',x:480,y:460,size:15,text:'part of what you know is always known: trivial'}
 ],
 steps:[
  {cap:'<b>Reflexive</b>: if Y is part of X, then X → Y. Knowing a student\'s ID and name, you certainly know the name.',to:{}},
  {cap:'<b>Augmentation</b>: if X → Y, add the same Z to both sides: XZ → YZ.',
   to:{rule:{text:'Augmentation: if X → Y then XZ → YZ'},a:{text:'Student_ID, Course'},b:{text:'Name, Course'},nt:{text:'Student_ID → Name, so Student_ID, Course → Name, Course'}}},
  {cap:'<b>Transitivity</b>: if X → Y and Y → Z, then X → Z. Employee_ID gives the department, the department gives the manager, so Employee_ID gives the manager.',
   to:{rule:{text:'Transitivity: X → Y and Y → Z ⇒ X → Z'},a:{text:'Employee_ID'},b:{text:'Department'},c:{o:1,text:'Manager',d:.4},f2:{o:1,d:.6},g:{o:1,d:1},nt:{text:'Employee_ID → Manager (derived)'}}}
 ]},
tryit:{sim:'model',intro:'Given FDs: A → B and B → C. Pick a rule and see what it derives.',
 inputs:[{id:'r',label:'Rule',type:'select',options:['Reflexive on {A, B}','Augmentation of A → B with C','Transitivity of A → B, B → C','Augmentation of B → C with A'],value:2}],
 compute:v=>{const R=[['{A, B} → A and {A, B} → B','A is a subset of {A, B}; trivially true'],['A C → B C','added C to both sides of A → B'],['A → C','A → B and B → C chain'],['A B → A C','added A to both sides of B → C']][v.r];
  return{svg:'<pre>Given:  A → B\n        B → C\n\nDerived: '+R[0]+'</pre>',outs:[['New FD',R[0],''],['Why',R[1],'']],note:'All three rules are sound: they never produce a false FD.'};}},
example:{title:'Deriving step by step',
 html:`<pre>Given F = { Student_ID → Name,  Name → Initials }

1. Student_ID → Name              (given)
2. Name → Initials                (given)
3. Student_ID → Initials          (transitivity 1,2)
4. Student_ID,Course → Name,Course (augmentation of 1 with Course)
5. Student_ID,Course → Course     (reflexive)</pre>`},
compare:{title:'The three axioms side by side',intro:'',
 items:[{label:'Reflexive',html:'<p>Y ⊆ X ⇒ X → Y. Needs <mark class="d">no given FD</mark>.</p>',effect:'trivial FDs.'},
  {label:'Augmentation',html:'<p>X → Y ⇒ X<mark class="d">Z</mark> → Y<mark class="d">Z</mark>.</p>',effect:'grow both sides.'},
  {label:'Transitivity',html:'<p>X → Y, Y → Z ⇒ X → Z. Needs <mark class="d">two</mark> FDs.</p>',effect:'chain.'}],
 rule:'Subset, add-both-sides, chain.'},
quiz:[{q:'If Student_ID → Name, augmentation gives:',options:['Student_ID, Course → Name, Course','Name → Student_ID','Course → Name','Student_ID → Course'],answer:0,explain:'Book.',miss:{1:'Reverse is not implied.',2:'No.',3:'No.'},hint:'Add Course to both.'},
 {q:'Employee_ID → Department and Department → Manager give:',options:['Employee_ID → Manager','Manager → Employee_ID','Department → Employee_ID','nothing'],answer:0,explain:'Transitivity.',miss:{1:'Reverse.',2:'Reverse.',3:'No.'},hint:'Chain.'},
 {q:'Reflexive rule: if Y is a subset of X then:',options:['X → Y','Y → X','X = Y','X → ∅ only'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Part of what you know.'}],
exam:[{q:'Q. State Armstrong\'s axioms with examples.',marks:'5 marks',a:'<p>Armstrong\'s axioms are rules to derive new functional dependencies.</p><p><b>1. Reflexive:</b> if Y ⊆ X then X → Y. E.g. {Student_ID, Name} → Name.</p><p><b>2. Augmentation:</b> if X → Y then XZ → YZ. E.g. Student_ID → Name ⇒ Student_ID, Course → Name, Course.</p><p><b>3. Transitivity:</b> if X → Y and Y → Z then X → Z. E.g. Employee_ID → Department and Department → Manager ⇒ Employee_ID → Manager.</p>'}]});

const MV={cols:['StudentName','CourseDiscipline','Activity'],rows:[['Amit','Mathematics','Singing'],['Amit','Mathematics','Dancing'],['Yuvraj','Computers','Cricket'],['Akash','Literature','Dancing'],['Akash','Literature','Singing']]};
L({id:'dbms:4.1.3',source:'Introduction to DBMS, Module IV, 4.1.3',
core:`Four types listed: <b>1. Multivalued dependency (MVD) →→</b>: two attributes independent of each other but both depending on a third; needs at least three attributes. StudentName →→ CourseDiscipline and StudentName →→ Activity; Car_Model →→ Mfg_Year, Car_Model →→ Color. Linked to <b>4NF</b>. <b>2. Trivial FD</b>: dependent is a <b>subset</b> of the determinant (no new information): {Emp_ID, Emp_Name} → Emp_ID; Student_ID → Student_ID. <b>3. Non-trivial FD</b>: dependent is <b>not</b> a subset: Company → CEO; if A ∩ B = ∅ it is <b>completely non-trivial</b>. <b>4. Transitive dependency</b>: a non-key attribute depends on another non-key attribute; X → Y, Y → Z gives X → Z (Y does not determine X). Company → CEO, CEO → Age ⇒ Company → Age; Book → Author → Author_Nationality. Removed by <b>3NF</b>. <b>Advantages of FDs</b>: less redundancy and more consistency, data quality, clear relationships/constraints, helps find poorly designed tables.`,
terms:[['→→ MVD','independent multi-values of one determinant'],['Trivial FD','B ⊆ A'],['Non-trivial FD','B ⊄ A'],['Completely non-trivial','A ∩ B = ∅'],['Transitive dependency','key → non-key → non-key']],
analogy:{title:'a student\'s hobby card and subject card',
 story:`<p>Amit studies Mathematics and has two hobbies, singing and dancing. His subject has nothing to do with his hobbies, but both are about Amit: that is a <b>multivalued dependency</b>. Saying "Amit's (name, roll) tells me his roll" is <b>trivial</b>. "Roll tells me name" is <b>non-trivial</b>. "Roll tells me hostel, hostel tells me warden" means roll tells warden only <b>through</b> hostel: <b>transitive</b>.</p>`,
 map:[['Subjects and hobbies both of Amit','MVD'],['(name, roll) → roll','trivial'],['roll → name','non-trivial'],['roll → hostel → warden','transitive']],
 limit:'In the book table each student has only one discipline, so the MVD is easiest to see in the Activity column.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Trivial, non-trivial, multivalued and transitive dependencies, side by side.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Types of dependency'},
  {id:'b',kind:'box',x:480,y:150,w:620,h:80,text:' ',sub:' ',size:18,fill:'#e4edf6'},
  {id:'ex',kind:'text',x:480,y:240,size:15,text:''},
  {id:'x',kind:'box',x:200,y:340,w:200,h:50,text:'Company',size:15,fill:'#ffffff',o:0},
  {id:'y',kind:'box',x:480,y:340,w:200,h:50,text:'CEO',size:15,fill:'#ffffff',o:0},
  {id:'z',kind:'box',x:760,y:340,w:200,h:50,text:'Age',size:15,fill:'#ffffff',o:0},
  {id:'f1',kind:'flow',x0:300,y0:340,x1:380,y1:340,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'f2',kind:'flow',x0:580,y0:340,x1:660,y1:340,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'f3',kind:'flow',x0:220,y0:370,x1:740,y1:370,art:'dot',n:2,period:1.8,arc:.25,color:'#c0563f',o:0},
  {id:'nf',kind:'text',x:480,y:460,size:14,text:''}
 ],
 steps:[
  {cap:'A <b>trivial</b> FD gives no new information: the right side is already part of the left.',
   to:{b:{text:'Trivial',sub:'{Emp_ID, Emp_Name} → Emp_ID'},ex:{text:'dependent ⊆ determinant'}}},
  {cap:'A <b>non-trivial</b> FD tells you something new: Company → CEO. If the two sides share nothing it is completely non-trivial.',
   to:{b:{text:'Non-trivial',sub:'Company → CEO',fill:'#eaf2e6'},ex:{text:'dependent is not a subset of the determinant'}}},
  {cap:'A <b>multivalued</b> dependency (→→): two independent facts both depend on a third. A car model has many years and many colours, unrelated to each other.',
   to:{b:{text:'Multivalued (→→)',sub:'Car_Model →→ Mfg_Year · Car_Model →→ Color',fill:'#fdf3d8'},ex:{text:'needs at least 3 attributes · removed in 4NF'}}},
  {cap:'A <b>transitive</b> dependency: a non-key attribute depends on another non-key attribute. Company → CEO → Age gives Company → Age. 3NF removes it.',
   to:{b:{text:'Transitive',sub:'X → Y, Y → Z ⇒ X → Z',fill:'#f8e3dc'},ex:{text:'Book → Author → Author_Nationality is another'},x:{o:1,d:.2},y:{o:1,d:.3},z:{o:1,d:.4},f1:{o:1,d:.6},f2:{o:1,d:.8},f3:{o:1,d:1.2},nf:{text:'Company → Age (through CEO) · removed by 3NF',d:1.4}}}
 ]},
tryit:{sim:'model',intro:'Classify an FD. A = left side, B = right side.',
 inputs:[{id:'f',label:'FD',type:'select',options:['{Emp_ID, Emp_Name} → Emp_ID','Student_ID → Student_ID','Company → CEO','{Emp_ID, Emp_Name} → {Emp_Name, Dept}','Book → Author_Nationality (via Author)'],value:0}],
 compute:v=>{const D=[[['Emp_ID','Emp_Name'],['Emp_ID']],[['Student_ID'],['Student_ID']],[['Company'],['CEO']],[['Emp_ID','Emp_Name'],['Emp_Name','Dept']],[['Book'],['Author_Nationality']]][v.f];
  const inter=D[1].filter(x=>D[0].includes(x));const sub=inter.length===D[1].length;
  const type=v.f===4?'transitive (non-trivial)':sub?'trivial':inter.length?'non-trivial (not completely)':'completely non-trivial';
  return{svg:'<pre>A = {'+D[0].join(', ')+'}\nB = {'+D[1].join(', ')+'}\nA ∩ B = {'+inter.join(', ')+'}</pre>',outs:[['B ⊆ A?',sub?'yes':'no',''],['Type',type,'']],note:'Trivial: B inside A. Completely non-trivial: A and B share nothing.'};}},
example:{title:'MVD table and transitive table',
 html:`${tb(MV.cols,MV.rows,(ri,ci)=>ri<2&&ci===2?'#fbe9b7':null)}<p>StudentName →→ Activity: Amit has a set of activities {Singing, Dancing}, independent of his discipline.</p>${tb(['Author_ID','Author','Book','Author_Nationality'],[['Auth_001','Orson Scott Card',"Ender's Game",'USA'],['Auth_002','Margaret Atwood',"The Handmaid's Tale",'Canada']],()=>null)}<p>Book → Author, Author → Author_Nationality ⇒ Book → Author_Nationality (transitive).</p><p>Note: for Company → CEO → Age the book's own rule says Y must not determine X; since one CEO runs one company, CEO → Company also holds here. The Book/Author example is the cleaner one to write in an exam.</p>`},
compare:{title:'Trivial vs non-trivial vs transitive',intro:'',
 items:[{label:'Trivial',html:'<p>B <mark class="d">⊆</mark> A. Always true, says nothing new.</p>',effect:'{ID, Name} → ID.'},
  {label:'Non-trivial',html:'<p>B <mark class="d">⊄</mark> A. Real information.</p>',effect:'Company → CEO.'},
  {label:'Transitive',html:'<p>Key → non-key → non-key: <mark class="d">indirect</mark>.</p>',effect:'Book → Nationality via Author.'}],
 rule:'Trivial tells nothing; non-trivial tells something; transitive tells it through a middle attribute.'},
quiz:[{q:'{Emp_ID, Emp_Name} → Emp_ID is:',options:['trivial','completely non-trivial','transitive','multivalued'],answer:0,explain:'Book.',miss:{1:'B is inside A.',2:'No chain.',3:'No.'},hint:'Subset.'},
 {q:'Symbol for multivalued dependency:',options:['→→','→','⋈','∪'],answer:0,explain:'Book.',miss:{1:'Ordinary FD.',2:'Join.',3:'Union.'},hint:'Double arrow.'},
 {q:'Transitive dependencies are removed in:',options:['3NF','1NF','2NF','4NF'],answer:0,explain:'Book.',miss:{1:'No.',2:'Partial deps.',3:'MVDs.'},hint:'Third.'},
 {q:'An MVD needs at least how many attributes?',options:['3','2','1','4'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Two independent + one.'}],
exam:[{q:'Q. Explain the types of functional dependencies.',marks:'10 marks',a:'<p><b>1. Multivalued dependency (→→):</b> two attributes independent of each other but both dependent on a third; at least three attributes. StudentName →→ CourseDiscipline, StudentName →→ Activity. Related to 4NF.</p><p><b>2. Trivial FD:</b> dependent is a subset of determinant: {Emp_ID, Emp_Name} → Emp_ID.</p><p><b>3. Non-trivial FD:</b> dependent is not a subset: Company → CEO. If A ∩ B = ∅ it is completely non-trivial.</p><p><b>4. Transitive dependency:</b> X → Y and Y → Z give X → Z (Y does not determine X). Book → Author, Author → Author_Nationality ⇒ Book → Author_Nationality. Removed by 3NF.</p><p><b>Advantages:</b> reduce redundancy, improve consistency and data quality, define relationships, help detect poor designs.</p>'}]});
})();
(function(){
const tb=window.dTb;
const BIG=[[1,'Ram','C1','DBMS','Dr. Rao'],[2,'Sujit','C1','DBMS','Dr. Rao'],[3,'Suresh','C2','Java','Dr. Sen'],[4,'Ravi','C1','DBMS','Dr. Rao']];
L({id:'dbms:4.2.1',source:'Introduction to DBMS, Module IV, Unit 4.2 introduction + 4.2.1',
core:`<b>4.2 Normalisation</b>: organising data to <b>reduce redundancy</b> and avoid anomalies on insert, update and delete, by analysing relation schemas using their <b>functional dependencies and primary keys</b>. It may create more tables, but keeps integrity; an unnormalised database is very hard to keep accurate.<br><b>4.2.1 Anomalies</b> of a poor design: <b>1. Insertion anomaly</b>: a record cannot be inserted because related data is missing (book: inserting STUD_NO 7 in STUDENT_COURSE when student 7 is not in STUDENT fails). <b>2. Deletion anomaly</b>: deleting a record also removes other important data; book example: deleting STUD_NO 1 from STUDENT is blocked while STUDENT_COURSE refers to it; handled by <b>ON DELETE/UPDATE SET NULL</b> or <b>CASCADE</b>. <b>3. Update anomaly</b>: the same fact is stored in many places; changing one copy but not the others makes data <b>inconsistent</b> (address stored in several tables). <b>Normalisation</b> removes these by decomposing big tables into smaller related ones, stage by stage: <b>1NF, 2NF, 3NF, BCNF</b>, and higher <b>4NF, 5NF</b>. <b>Benefits</b>: less redundancy, fewer NULLs, simpler queries and maintenance, clearer structure, scalability, faster search/sort/index on smaller tables.`,
terms:[['Anomaly','error caused by poor design during insert/delete/update'],['Insertion anomaly','cannot add a fact without another fact'],['Deletion anomaly','deleting one fact loses another'],['Update anomaly','one fact in many places gets out of sync'],['Normalisation','decompose tables using FDs and keys'],['Redundancy','same data stored repeatedly']],
analogy:{title:'one giant notice board for the whole college',
 story:`<p>Imagine every student's entry on one board also repeats their course name and the HOD's name. A new course with no students yet cannot be pinned up anywhere (<b>insertion</b>). When the only Java student leaves and their card is removed, the fact "Java's HOD is Dr. Sen" disappears too (<b>deletion</b>). When the DBMS HOD changes, someone must correct every DBMS student's card, and missing one leaves two different HODs (<b>update</b>). Separate boards for students and for courses fix all three.</p>`,
 map:[['One giant board','unnormalised table'],['New course, no students','insertion anomaly'],['Last Java student leaves','deletion anomaly'],['HOD written on many cards','update anomaly'],['Separate boards','normalised tables']],
 limit:'Splitting boards means you must look at two boards to see a student\'s HOD: normalised designs need joins.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Insertion, deletion and update anomalies: what goes wrong in a badly designed table.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Insertion anomaly'},
  {id:'s',kind:'box',x:250,y:150,w:340,h:90,text:'STUDENT',sub:'STUD_NO 1 … 6',size:17,fill:'#e4edf6'},
  {id:'c',kind:'box',x:710,y:150,w:340,h:90,text:'STUDENT_COURSE',sub:'STUD_NO · COURSE_NO',size:17,fill:'#fdf3d8'},
  {id:'in',kind:'box',x:710,y:300,w:340,h:50,text:'INSERT STUD_NO 7, C1',size:15,fill:'#ffffff'},
  {id:'x',art:'cross',x:900,y:300,s:.55,o:0},
  {id:'nt',kind:'text',x:480,y:390,size:15,o:0,text:'student 7 is not in STUDENT, so the row cannot go in'},
  {id:'ad',kind:'box',x:170,y:220,w:270,h:44,text:'Asha · 12 MG Road',size:14,fill:'#ffffff',o:0},
  {id:'ad2',kind:'box',x:480,y:220,w:270,h:44,text:'Asha · 12 MG Road',size:14,fill:'#ffffff',o:0},
  {id:'ad3',kind:'box',x:790,y:220,w:270,h:44,text:'Asha · 12 MG Road',size:14,fill:'#ffffff',o:0},
  {id:'lb1',kind:'text',x:170,y:180,size:14,o:0,text:'STUDENT'},
  {id:'lb2',kind:'text',x:480,y:180,size:14,o:0,text:'FEES'},
  {id:'lb3',kind:'text',x:790,y:180,size:14,o:0,text:'LIBRARY'},
  {id:'nt2',kind:'text',x:480,y:300,size:15,o:0,text:'one copy changed, two still old → which address is right?'},
  {id:'fx',kind:'text',x:480,y:470,size:15,o:0,text:'fix: normalise, split into smaller related tables'}
 ],
 steps:[
  {cap:'<b>Insertion anomaly</b>: a row cannot be added because related data is missing. Student 7 cannot be enrolled because student 7 is not in STUDENT.',to:{x:{o:1,d:.5},nt:{o:1,d:.7}}},
  {cap:'<b>Deletion anomaly</b>: deleting one fact would remove or break others. Deleting student 1 is blocked while STUDENT_COURSE still refers to it.',
   to:{title:{text:'Deletion anomaly'},in:{text:'DELETE STUD_NO 1 from STUDENT',x:250},x:{x:460},nt:{text:'ON DELETE SET NULL or CASCADE handles it'}}},
  {cap:'<b>Update anomaly</b>: the same fact is stored in many places. Change Asha\'s address in one copy but not the others, and the data disagrees.',
   to:{title:{text:'Update anomaly'},s:{o:0},c:{o:0},in:{o:0},x:{o:0},nt:{o:0},lb1:{o:1},lb2:{o:1},lb3:{o:1},ad:{o:1,text:'Asha · 45 Park Street',fill:'#fdf3d8',d:.1},ad2:{o:1,d:.2},ad3:{o:1,d:.3},nt2:{o:1,d:1.2},fx:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Try an operation on the unnormalised table, then switch to the normalised design.',
 inputs:[{id:'op',label:'Operation',type:'select',options:['Add course C3 Python (no students yet)','Delete student 3 (Suresh)','Change C1 HOD to Dr. Das (only in row 1)'],value:2},{id:'n',label:'Design',type:'select',options:['one table','normalised (STUDENT + COURSE)'],value:0}],
 compute:v=>{if(v.n===0){let rows=BIG.map(r=>r.slice()),res;
   if(v.op===0){res='Insertion anomaly: Stud_No (key) would be NULL, so C3 cannot be stored.';}
   if(v.op===1){rows=rows.filter(r=>r[0]!==3);res='Deletion anomaly: course C2 Java and its HOD vanished.';}
   if(v.op===2){rows[0][4]='Dr. Das';res='Update anomaly: C1 now has two HODs (Das and Rao).';}
   return{svg:tb(['Stud_No','Name','Course','Title','HOD'],rows,(ri,ci)=>v.op===2&&ci===4&&rows[ri][2]==='C1'?'#f4c7c3':null),outs:[['Result',res,'']],note:'Redundant data causes all three anomalies.'};}
  let S=[[1,'Ram','C1'],[2,'Sujit','C1'],[3,'Suresh','C2'],[4,'Ravi','C1']],C=[['C1','DBMS','Dr. Rao'],['C2','Java','Dr. Sen']],res;
  if(v.op===0){C.push(['C3','Python','-']);res='Fine: C3 is stored in COURSE without any student.';}
  if(v.op===1){S=S.filter(r=>r[0]!==3);res='Fine: C2 Java still exists in COURSE.';}
  if(v.op===2){C[0][2]='Dr. Das';res='Fine: HOD is stored once, so one change updates it everywhere.';}
  return{svg:'<p><b>STUDENT</b></p>'+tb(['Stud_No','Name','Course'],S,()=>null)+'<p><b>COURSE</b></p>'+tb(['Course','Title','HOD'],C,(ri)=>v.op===0&&ri===2||v.op===2&&ri===0?'#cfe3c8':null),outs:[['Result',res,'']],note:'Each fact is stored once.'};}},
example:{title:'Book examples and the SQL fix',
 html:`<pre>-- Book: insert into STUDENT_COURSE (STUD_NO 7) fails: no student 7 in STUDENT.
-- Book: delete STUD_NO 1 from STUDENT is refused while STUDENT_COURSE refers to it.
FOREIGN KEY (STUD_NO) REFERENCES STUDENT(STUD_NO)
  ON DELETE CASCADE     -- or ON DELETE SET NULL
  ON UPDATE CASCADE;</pre><p>Note: the book's first two examples are really <b>referential integrity</b> checks between two tables. The classic textbook meaning of insertion/deletion anomalies (shown in the animation) is about one redundant table: a fact cannot be added, or is lost, because it is mixed with another fact. Write both in an exam: definition + the book example.</p>`},
compare:{title:'Insertion vs deletion vs update anomaly',intro:'',
 items:[{label:'Insertion',html:'<p>Cannot <mark class="d">add</mark> a fact without another.</p>',effect:'new course, no student.'},
  {label:'Deletion',html:'<p>Deleting one fact <mark class="d">loses</mark> another.</p>',effect:'last student takes course info.'},
  {label:'Update',html:'<p>Same fact in <mark class="d">many rows</mark>; partial change → inconsistency.</p>',effect:'two HODs.'}],
 rule:'All three come from redundancy; normalisation removes redundancy.'},
quiz:[{q:'An update anomaly happens because:',options:['the same data is stored in many places','a table has a primary key','there are too few tables to join','SQL is case-sensitive'],answer:0,explain:'Book.',miss:{1:'No.',2:'Opposite.',3:'No.'},hint:'Redundancy.'},
 {q:'Which SQL option sets child FK values to NULL when the parent is deleted?',options:['ON DELETE SET NULL','ON DELETE CASCADE','RESTRICT','TRUNCATE'],answer:0,explain:'Book.',miss:{1:'Deletes children.',2:'Refuses.',3:'No.'},hint:'NULL.'},
 {q:'Which is NOT a benefit of normalisation in the book?',options:['more duplicate data','fewer NULL values','simpler maintenance','better indexing'],answer:0,explain:'It reduces duplication.',miss:{1:'Benefit.',2:'Benefit.',3:'Benefit.'},hint:'Opposite.'},
 {q:'Normalisation decomposes tables using:',options:['functional dependencies and keys','random splits','views only','triggers'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Module IV start.'}],
exam:[{q:'Q. What are anomalies in database design? How does normalisation help?',marks:'10 marks',a:'<p>Anomalies are errors or inconsistencies that occur when inserting, deleting or updating data in a poorly designed (redundant, unnormalised) database.</p><p><b>1. Insertion anomaly:</b> a record cannot be inserted because related data is missing, e.g. inserting STUD_NO 7 into STUDENT_COURSE when student 7 is not in STUDENT.</p><p><b>2. Deletion anomaly:</b> deleting a record unintentionally removes other important data or is blocked; e.g. deleting STUD_NO 1 while STUDENT_COURSE refers to it. Handled with ON DELETE/UPDATE SET NULL or CASCADE.</p><p><b>3. Update anomaly:</b> the same data is stored in many places; updating one copy only causes inconsistency (e.g. address in several tables).</p><p><b>Normalisation</b> removes anomalies by decomposing large tables into smaller related ones using FDs and keys, in stages 1NF, 2NF, 3NF, BCNF (and 4NF, 5NF). Benefits: less redundancy, fewer NULLs, simpler queries, clearer structure, scalability, better search/sort/index performance.</p>'}]});

const NF=[['1NF','No repeating groups, non-atomic attributes or nested relations','Move each non-atomic attribute / nested relation to a separate table'],['2NF','Non-key attributes depend on the WHOLE primary key (only for composite keys)','Decompose so each non-key attribute is fully dependent on the whole key'],['3NF','No non-key attribute depends on another non-key attribute (no transitive dependency)','Move those attributes to a new table where they depend only on the key'],['BCNF','For every FD A → B, A is a candidate key','Decompose until every FD follows the rule'],['4NF','No multivalued dependencies','Split into tables that remove the MVD'],['5NF','No join dependencies','Decompose further until no join dependency remains']];
L({id:'dbms:4.2.2',source:'Introduction to DBMS, Module IV, 4.2.2',
core:`Normalisation is a <b>systematic, step-by-step</b> process that decomposes large tables into smaller related ones so that dependencies and update anomalies are minimised. It uses <b>functional dependencies, primary keys and candidate keys</b>. First defined as <b>1NF, 2NF, 3NF</b>; later <b>R. Boyce and E. F. Codd</b> introduced a stronger 3NF, <b>BCNF</b>; beyond it <b>4NF and 5NF</b> handle rarer, complex cases. <b>Test → remedy</b>: <b>1NF</b> no repeating groups/non-atomic attributes/nested relations → move them to separate tables. <b>2NF</b> (composite key only) non-key attributes depend on the <b>entire</b> key → decompose. <b>3NF</b> no non-key → non-key dependency (no transitive) → move to a new table. <b>BCNF</b> every determinant is a <b>candidate key</b> → decompose. <b>4NF</b> no multivalued dependencies → split. <b>5NF</b> no join dependencies → decompose further.`,
terms:[['Normal form','a level of design quality with a test'],['Atomic','single, indivisible value'],['Partial dependency','non-key depends on part of a composite key (breaks 2NF)'],['Transitive dependency','non-key depends on non-key (breaks 3NF)'],['BCNF','every determinant is a candidate key'],['Each NF','includes all lower ones']],
analogy:{title:'cleaning a messy cupboard shelf by shelf',
 story:`<p>First take things out of bags so each item stands alone (1NF). Then make sure every item on the "uniform" shelf belongs to the whole uniform set, not just the tie (2NF). Then move items that belong to some other item, not to the shelf itself, to their own shelf (3NF). Then check every label really identifies its shelf (BCNF). Finally separate independent collections that were mixed (4NF) and pieces that only make sense when rejoined (5NF). Each step assumes the earlier ones are done.</p>`,
 map:[['Take out of bags','1NF atomic values'],['Belongs to whole set','2NF full dependency'],['Belongs to another item','3NF transitive'],['Label identifies shelf','BCNF'],['Independent collections','4NF MVD'],['Rejoin pieces','5NF join dependency']],
 limit:'Real projects usually stop at 3NF or BCNF; the book says 4NF and 5NF cases are rare.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Normalisation as a staircase: each normal form has one test and one fix.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'The normal-form staircase'},
  {id:'n1',kind:'box',x:150,y:440,w:200,h:56,text:'1NF',sub:'no repeating groups',size:17,fill:'#e4edf6',o:0},
  {id:'n2',kind:'box',x:290,y:370,w:200,h:56,text:'2NF',sub:'no partial dependency',size:17,fill:'#e4edf6',o:0},
  {id:'n3',kind:'box',x:430,y:300,w:200,h:56,text:'3NF',sub:'no transitive dependency',size:17,fill:'#e4edf6',o:0},
  {id:'n4',kind:'box',x:570,y:230,w:200,h:56,text:'BCNF',sub:'every determinant a key',size:17,fill:'#fdf3d8',o:0},
  {id:'n5',kind:'box',x:710,y:160,w:200,h:56,text:'4NF',sub:'no multivalued dep.',size:17,fill:'#f3eadb',o:0},
  {id:'n6',kind:'box',x:830,y:90,w:200,h:56,text:'5NF',sub:'no join dependency',size:17,fill:'#f3eadb',o:0},
  {id:'p',art:'person',x:80,y:470,s:.6},
  {id:'fx',kind:'text',x:270,y:140,size:15,o:0,text:'each step: test → decompose'},
  {id:'by',kind:'text',x:270,y:175,size:13,o:0,text:'BCNF: Boyce and Codd, a stronger 3NF'}
 ],
 steps:[
  {cap:'<b>Normalisation</b> splits big tables into smaller related ones step by step, using functional dependencies and keys. Each step is a <b>normal form</b>.',to:{n1:{o:1,d:.2},p:{x:150,y:390,m:.8,d:.4}}},
  {cap:'<b>1NF</b> removes repeating groups, <b>2NF</b> removes partial dependencies (composite keys), <b>3NF</b> removes transitive dependencies.',
   to:{n2:{o:1,d:.1},p:{x:430,y:250,m:1.2,d:.2},n3:{o:1,d:.5},fx:{o:1,d:1}}},
  {cap:'<b>BCNF</b> (Boyce and Codd) is a stronger 3NF. <b>4NF</b> and <b>5NF</b> deal with rarer multivalued and join dependencies.',
   to:{n4:{o:1,d:.1},n5:{o:1,d:.4},n6:{o:1,d:.7},p:{x:830,y:40,m:1.4,o:0,d:.2},by:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Pick a normal form to see its test and remedy.',
 inputs:[{id:'n',label:'Normal form',type:'select',options:NF.map(r=>r[0]),value:2}],
 compute:v=>({svg:tb(['NF','Test (condition)','Remedy'],NF,(ri)=>ri===v.n?'#cfe3c8':(ri<v.n?'#eef4e8':null)),outs:[['Test',NF[v.n][1],''],['Remedy',NF[v.n][2],''],['Must already satisfy',v.n?NF.slice(0,v.n).map(r=>r[0]).join(', '):'nothing','']],note:'Each normal form includes all the lower ones.'})},
example:{title:'Spotting which form is broken',
 html:`${tb(['Table','Problem','Breaks'],[['Student(Roll, Phones = "98..,97..")','two phones in one cell','1NF'],['Marks(Roll, Subject, Marks, StudentName)','StudentName depends only on Roll','2NF'],['Emp(EmpID, DeptID, DeptName)','DeptID → DeptName (non-key → non-key)','3NF'],['Teach(Student, Course, Teacher) with Teacher → Course','Teacher is not a candidate key','BCNF']],()=>null)}`},
compare:{title:'2NF vs 3NF',intro:'Both remove a bad dependency.',
 items:[{label:'2NF',html:'<p>Removes <mark class="d">partial</mark> dependency: non-key on <mark class="d">part of a composite key</mark>.</p>',effect:'only matters with composite keys.'},
  {label:'3NF',html:'<p>Removes <mark class="d">transitive</mark> dependency: non-key on <mark class="d">another non-key</mark>.</p>',effect:'matters with any key.'}],
 rule:'2NF: whole key. 3NF: nothing but the key.'},
quiz:[{q:'Who introduced BCNF?',options:['R. Boyce and E. F. Codd','Chen','Armstrong','ANSI'],answer:0,explain:'Book.',miss:{1:'ER model.',2:'Axioms.',3:'No.'},hint:'Name of the form.'},
 {q:'2NF applies only when the primary key is:',options:['composite','single attribute','a foreign key','NULL'],answer:0,explain:'Book table.',miss:{1:'No partial dependency possible.',2:'No.',3:'No.'},hint:'Part of key.'},
 {q:'Removing transitive dependency gives:',options:['3NF','1NF','2NF','5NF'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Third.'},
 {q:'"For every FD A → B, A is a candidate key" is the test for:',options:['BCNF','2NF','4NF','1NF'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Boyce-Codd.'}],
exam:[{q:'Q. Explain the process of normalisation with the test and remedy of each normal form.',marks:'10 marks',a:'<p>Normalisation is a step-by-step process that decomposes large tables into smaller related tables to minimise redundancy and anomalies, using FDs, primary keys and candidate keys. 1NF, 2NF and 3NF were defined first; Boyce and Codd later gave BCNF; 4NF and 5NF handle rarer cases.</p><p><b>1NF:</b> no repeating groups, non-atomic attributes or nested relations; remedy: move them to separate tables.</p><p><b>2NF:</b> (composite key) every non-key attribute depends on the whole key; remedy: decompose.</p><p><b>3NF:</b> no non-key attribute depends on another non-key attribute; remedy: move to a new table.</p><p><b>BCNF:</b> for every FD A → B, A is a candidate key; remedy: decompose.</p><p><b>4NF:</b> no multivalued dependencies; split the table.</p><p><b>5NF:</b> no join dependencies; decompose further.</p>'}]});
})();
(function(){
const tb=window.dTb,FD=window.dFD;
const MOV={cols:['Membership ID','Full Name','Physical Address','Salutation','Movies Rented'],rows:[[1,'Janet Jones','First Street Plot No 4','Ms.','Pirates of the Caribbean'],[1,'Janet Jones','First Street Plot No 4','Ms.','Clash of the Titans'],[2,'Robert Phil','3rd Street 34','Mr.','Forgetting Sarah Marshall'],[2,'Robert Phil','3rd Street 34','Mr.',"Daddy's Little Girls"],[3,'Robert Phil','5th Avenue','Mr.','Clash of the Titans']]};
L({id:'dbms:4.2.4',source:'Introduction to DBMS, Module IV, 4.2.4',
core:`<b>2NF</b> removes <b>partial dependency</b>: a non-key attribute depending on only <b>part of a composite primary key</b>. A relation is in 2NF when it is in <b>1NF</b> and every non-key attribute is <b>fully functionally dependent</b> on the whole primary key. <b>Prime attribute</b>: part of a candidate key; <b>non-prime</b>: not part of any candidate key. <b>Example</b>: key (Membership ID, Movies Rented); Full Name, Physical Address, Salutation depend only on Membership ID → partial dependency, not 2NF. <b>Fix</b>: split into <b>Member Information</b> (Membership ID, Full Name, Physical Address, Salutation) and <b>Movies Rented</b> (Membership ID, Movies Rented). Now no partial dependencies: 2NF.`,
terms:[['Partial dependency','non-key depends on part of a composite key'],['Full functional dependency','depends on the whole key, not a part'],['Prime attribute','part of some candidate key'],['Non-prime attribute','not part of any candidate key'],['2NF','1NF + no partial dependency']],
analogy:{title:'a library issue slip',
 story:`<p>Each slip is identified by (member card, book). The book title on the slip depends on both: which member took which book. But the member's home address depends only on the card, so it is copied onto every slip that member fills. Moving house means correcting many slips. Keep the address on the member card file instead, and only (card, book) on the slips.</p>`,
 map:[['Slip key (card, book)','composite key (Membership ID, Movies Rented)'],['Address copied on each slip','partial dependency on Membership ID'],['Member card file','Member Information table'],['Slips with card + book only','Movies Rented table']],
 limit:'If a table\'s key is a single column, it cannot have a partial dependency and is automatically in 2NF (if in 1NF).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Second Normal Form: remove partial dependencies on part of a composite key.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Second Normal Form (2NF)'},
  {id:'h',kind:'box',x:480,y:130,w:760,h:44,text:'Membership ID | Movies Rented | Full Name | Physical Address | Salutation',size:13,fill:'#e4edf6'},
  {id:'k',kind:'text',x:480,y:90,size:14,text:'composite key: (Membership ID, Movies Rented)'},
  {id:'f',kind:'flow',x0:170,y0:160,x1:560,y1:160,art:'dot',n:3,period:1.6,arc:-.3,color:'#c0563f',o:0},
  {id:'pd',kind:'text',x:480,y:240,size:15,o:0,text:'Name, Address, Salutation need only Membership ID: partial dependency'},
  {id:'t1',kind:'box',x:300,y:340,w:460,h:70,text:'Member Information',sub:'Membership ID · Full Name · Physical Address · Salutation',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'t2',kind:'box',x:760,y:340,w:330,h:70,text:'Movies Rented',sub:'Membership ID · Movies Rented',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'ok',kind:'text',x:480,y:440,size:15,o:0,text:'every non-key attribute depends on the WHOLE key: 2NF'}
 ],
 steps:[
  {cap:'2NF applies when the key is <b>composite</b>. Here the key is (Membership ID, Movies Rented).',to:{}},
  {cap:'Full Name, Address and Salutation depend on Membership ID <b>alone</b>, only part of the key. That is a <b>partial dependency</b>.',to:{f:{o:1,d:.2},pd:{o:1,d:.6}}},
  {cap:'Fix: split the table. Member details go in one table, rentals in another, linked by Membership ID. Now it is in <b>2NF</b>.',
   to:{f:{o:0},h:{o:.35},t1:{o:1,s:1,d:.2},t2:{o:1,s:1,d:.5},ok:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Key = (Membership ID, Movies Rented). Pick a non-key column and test whether it depends on only one part of the key.',
 inputs:[{id:'c',label:'Non-key column',type:'select',options:['Full Name','Physical Address','Salutation'],value:1},{id:'p',label:'Key part to test',type:'select',options:['Membership ID','Movies Rented'],value:0}],
 compute:v=>{const ci=v.c+1,pi=v.p?4:0;const bad=FD(MOV,[pi],[ci]);const partial=!bad.length;
  return{svg:tb(MOV.cols,MOV.rows,(ri,cj)=>cj===ci||cj===pi?(bad.some(b=>b.includes(ri))?'#f4c7c3':'#eef4e8'):null),outs:[['FD tested',MOV.cols[pi]+' → '+MOV.cols[ci],''],['Holds?',partial?'yes':'no',''],['Meaning',partial?'partial dependency: breaks 2NF':'not determined by this part alone','']],note:v.p===1?'Clash of the Titans was rented by members 1 and 3 with different values, so the movie does not determine it.':'Same Membership ID always has the same value: depends on part of the key.'};}},
example:{title:'After 2NF',
 html:`<p><b>Member Information</b> (key: Membership ID)</p>${tb(['Membership ID','Full Name','Physical Address','Salutation'],[[1,'Janet Jones','First Street Plot No 4','Ms.'],[2,'Robert Phil','3rd Street 34','Mr.'],[3,'Robert Phil','5th Avenue','Mr.']],()=>null)}<p><b>Movies Rented</b> (key: Membership ID + Movies Rented)</p>${tb(['Membership ID','Movies Rented'],MOV.rows.map(r=>[r[0],r[4]]),()=>null)}<p>Janet's address is now stored once, not twice.</p>`},
compare:{title:'Prime vs non-prime attribute',intro:'2NF talks about non-prime attributes.',
 items:[{label:'Prime',html:'<p><mark class="d">Part of</mark> a candidate key: Membership ID, Movies Rented.</p>',effect:'allowed to depend on anything.'},
  {label:'Non-prime',html:'<p><mark class="d">Not part of</mark> any candidate key: Full Name, Address, Salutation.</p>',effect:'must depend on the whole key.'}],
 rule:'In 2NF every non-prime attribute needs the whole key.'},
quiz:[{q:'2NF removes:',options:['partial dependency','transitive dependency','multivalued dependency','repeating groups'],answer:0,explain:'Book.',miss:{1:'3NF.',2:'4NF.',3:'1NF.'},hint:'Part of key.'},
 {q:'In the movie table, Physical Address depends on:',options:['Membership ID only','Movies Rented only','both together','nothing'],answer:0,explain:'Partial dependency.',miss:{1:'No.',2:'That would be full dependency.',3:'No.'},hint:'Member.'},
 {q:'A prime attribute is:',options:['part of a candidate key','any numeric column','a foreign key','an attribute with no NULLs'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Key part.'},
 {q:'A 1NF table whose primary key is a single column is:',options:['automatically in 2NF','never in 2NF','in BCNF','in 4NF'],answer:0,explain:'No part of a single key exists.',miss:{1:'No.',2:'Not necessarily.',3:'Not necessarily.'},hint:'No part to depend on.'}],
exam:[{q:'Q. Explain 2NF with an example.',marks:'5 marks',a:'<p>A relation is in 2NF if it is in 1NF and every non-prime attribute is fully functionally dependent on the whole primary key, i.e. there is no partial dependency (dependency on part of a composite key). Prime attribute: part of a candidate key; non-prime: not part of any.</p><p>Example: (Membership ID, Movies Rented) is the key of a rental table; Full Name, Physical Address and Salutation depend only on Membership ID, so the table is not in 2NF. Decompose into Member Information (Membership ID, Full Name, Physical Address, Salutation) and Movies Rented (Membership ID, Movies Rented). Now every non-key attribute depends on the whole key, so it is in 2NF.</p>'}]});

const ZIP={cols:['Stu_ID','Student_Name','City','Zip'],rows:[[1,'Ankit','Delhi','110001'],[2,'Riya','Jaipur','302001'],[3,'Kabir','Delhi','110001']]};
L({id:'dbms:4.2.5',source:'Introduction to DBMS, Module IV, 4.2.5',
core:`<b>3NF</b> removes <b>transitive dependencies</b>: a non-key attribute depending on another non-key attribute instead of directly on the key. Every non-key attribute must depend <b>only on the primary key</b>. <b>Rules</b>: in 2NF, and no non-prime attribute depends on another non-prime attribute. <b>Book example 1</b>: in Member Information, Salutation is treated as depending on Full Name → move to a <b>Salutation Details</b> table (Salutation ID, Salutation) and keep Salutation ID as a foreign key. <b>Formal condition</b>: R is in 3NF if for every non-trivial FD X → A, <b>X is a super key</b> or <b>A is a prime attribute</b>. <b>Example 2</b>: Stu_ID → Zip → City; split into Student(Stu_ID, Student_Name, Zip) and Zip(Zip, City).`,
terms:[['Transitive dependency','key → non-key → non-key'],['3NF','2NF + no transitive dependency'],['Super key','any set of attributes that identifies a row'],['Formal 3NF test','X super key OR A prime, for every X → A'],['Lookup table','small table like Zip(Zip, City)']],
analogy:{title:'the PIN code on a letter',
 story:`<p>Your roll number tells the office your PIN code; the PIN code alone tells the city. Writing the city next to every student's PIN means typing "Delhi" again and again, and a typo creates a Delhi student in "Dehli". Keep one PIN → city list at the post office and just store the PIN with each student.</p>`,
 map:[['Roll number','Stu_ID (key)'],['PIN code','Zip (non-key)'],['City from PIN','Zip → City (non-key → non-key)'],['Post office list','Zip table'],['"Dehli" typo','update anomaly from transitive dependency']],
 limit:'Real PIN codes can cover two towns; the book assumes Zip → City always holds.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Third Normal Form: remove transitive dependencies such as Stu_ID → Zip → City.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Third Normal Form (3NF)'},
  {id:'h',kind:'box',x:480,y:130,w:560,h:44,text:'Stu_ID | Student_Name | Zip | City',size:15,fill:'#e4edf6'},
  {id:'a',kind:'box',x:200,y:240,w:150,h:50,text:'Stu_ID',size:15,fill:'#ffffff',o:0},
  {id:'b',kind:'box',x:480,y:240,w:150,h:50,text:'Zip',size:15,fill:'#ffffff',o:0},
  {id:'c',kind:'box',x:760,y:240,w:150,h:50,text:'City',size:15,fill:'#ffffff',o:0},
  {id:'f1',kind:'flow',x0:275,y0:240,x1:405,y1:240,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'f2',kind:'flow',x0:555,y0:240,x1:685,y1:240,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'tr',kind:'text',x:480,y:300,size:15,o:0,text:'City depends on Zip (non-key), not directly on Stu_ID: transitive'},
  {id:'t1',kind:'box',x:300,y:380,w:400,h:60,text:'Student',sub:'Stu_ID · Student_Name · Zip (FK)',size:16,fill:'#eaf2e6',o:0,s:.6},
  {id:'t2',kind:'box',x:720,y:380,w:300,h:60,text:'Zip',sub:'Zip · City',size:16,fill:'#eaf2e6',o:0,s:.6},
  {id:'rl',kind:'text',x:480,y:465,size:14,o:0,text:'3NF: for every X → A, X is a super key or A is a prime attribute'}
 ],
 steps:[
  {cap:'3NF starts from 2NF and asks: does any non-key attribute depend on <b>another non-key</b> attribute?',to:{}},
  {cap:'Yes: Stu_ID → Zip and Zip → City. City reaches the key only through Zip. That is a <b>transitive dependency</b>.',
   to:{a:{o:1,d:.1},b:{o:1,d:.2},c:{o:1,d:.3},f1:{o:1,d:.5},f2:{o:1,d:.8},tr:{o:1,d:1.1}}},
  {cap:'Fix: move Zip and City to their own table and keep Zip in Student as a foreign key. Now every non-key attribute depends only on the key.',
   to:{h:{o:.35},t1:{o:1,s:1,d:.2},t2:{o:1,s:1,d:.5},rl:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Apply the formal 3NF test to an FD X → A on Student(Stu_ID, Student_Name, City, Zip). Candidate key: Stu_ID.',
 inputs:[{id:'f',label:'FD',type:'select',options:['Stu_ID → Zip','Zip → City','Stu_ID → Student_Name','{Stu_ID, Zip} → City'],value:1},{id:'s',label:'Design',type:'select',options:['one table','split (Student + Zip)'],value:0}],
 compute:v=>{const F=[['Stu_ID','Zip',true],['Zip','City',false],['Stu_ID','Student_Name',true],['{Stu_ID, Zip}','City',true]][v.f];
  let svg;if(v.s===0)svg=tb(ZIP.cols,ZIP.rows,(ri,ci)=>v.f===1&&(ci===2||ci===3)?'#fbe9b7':null);else svg='<p><b>Student</b></p>'+tb(['Stu_ID','Student_Name','Zip'],ZIP.rows.map(r=>[r[0],r[1],r[3]]),()=>null)+'<p><b>Zip</b></p>'+tb(['Zip','City'],[['110001','Delhi'],['302001','Jaipur']],()=>null);
  const inZipTable=v.s===1&&v.f===1;const ok=F[2]||inZipTable;
  return{svg,outs:[['X is a super key?',F[2]?'yes':(inZipTable?'yes (Zip is the key of Zip table)':'no'),''],['A is prime?','no',''],['Passes 3NF test?',ok?'yes':'no: transitive','']],note:'"Delhi" is stored '+(v.s?'once':'twice')+'.'};}},
example:{title:'Book example 1: Salutation table',
 html:`<p><b>Member Information</b></p>${tb(['Membership ID','Full Name','Physical Address','Salutation ID'],[[1,'Janet Jones','First Street Plot No 4',2],[2,'Robert Phil','3rd Street 34',1],[3,'Robert Phil','5th Avenue',1]],()=>null)}<p><b>Salutation Details</b></p>${tb(['Salutation ID','Salutation'],[[1,'Mr.'],[2,'Ms.']],()=>null)}<p>Note: the book says Salutation depends on Full Name, but two members share the name Robert Phil, so Full Name is not a reliable determinant. The Stu_ID → Zip → City example is the clearer one for the exam.</p>`},
compare:{title:'2NF problem vs 3NF problem',intro:'',
 items:[{label:'Partial (2NF)',html:'<p>Non-key depends on <mark class="d">part of the key</mark>.</p>',effect:'Address on Membership ID only.'},
  {label:'Transitive (3NF)',html:'<p>Non-key depends on <mark class="d">another non-key</mark>.</p>',effect:'City on Zip.'}],
 rule:'Each non-key fact must depend on the key, the whole key, and nothing but the key.'},
quiz:[{q:'3NF removes:',options:['transitive dependency','partial dependency','repeating groups','join dependency'],answer:0,explain:'Book.',miss:{1:'2NF.',2:'1NF.',3:'5NF.'},hint:'Indirect.'},
 {q:'Formal 3NF: for every non-trivial X → A, either X is a super key or:',options:['A is a prime attribute','A is NULL','X is a foreign key','A is numeric'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Prime.'},
 {q:'In Stu_ID → Zip → City, the fix is:',options:['Student(Stu_ID, Name, Zip) and Zip(Zip, City)','delete City','make City the key','add more rows'],answer:0,explain:'Book.',miss:{1:'Loses data.',2:'No.',3:'No.'},hint:'Split.'},
 {q:'A table must be in ___ before 3NF is checked.',options:['2NF','BCNF','4NF','no form'],answer:0,explain:'Rule 1.',miss:{1:'Higher.',2:'Higher.',3:'No.'},hint:'Previous form.'}],
exam:[{q:'Q. Explain 3NF with an example.',marks:'5 marks',a:'<p>A relation is in 3NF if it is in 2NF and has no transitive dependency, i.e. no non-prime attribute depends on another non-prime attribute. Formally, for every non-trivial FD X → A, X is a super key or A is a prime attribute.</p><p>Example: Student(Stu_ID, Student_Name, City, Zip) with Stu_ID → Zip and Zip → City. City depends on Stu_ID only through Zip (transitive), so it is not in 3NF. Decompose into Student(Stu_ID, Student_Name, Zip) and Zip(Zip, City). Now City depends directly on Zip, the key of its table, so both tables are in 3NF.</p>'}]});
})();
(function(){
const tb=window.dTb;
function clos(X,F){const c=new Set(X);let ch=true;while(ch){ch=false;F.forEach(f=>{if(f[0].every(a=>c.has(a))&&f[1].some(b=>!c.has(b))){f[1].forEach(b=>c.add(b));ch=true;}});}return c;}
window.dClos=clos;
const RELS=[
 {name:'EMP (book)',attrs:['EMP_ID','EMP_COUNTRY','EMP_DEPT','DEPT_TYPE','EMP_DEPT_NO'],F:[[['EMP_ID'],['EMP_COUNTRY']],[['EMP_DEPT'],['DEPT_TYPE','EMP_DEPT_NO']]],ck:'{EMP_ID, EMP_DEPT}'},
 {name:'Teach(Student, Course, Teacher)',attrs:['Student','Course','Teacher'],F:[[['Student','Course'],['Teacher']],[['Teacher'],['Course']]],ck:'{Student, Course} and {Student, Teacher}'},
 {name:'Student_Detail',attrs:['Stu_ID','Stu_Name','Zip'],F:[[['Stu_ID'],['Stu_Name','Zip']]],ck:'{Stu_ID}'},
 {name:'ZipCodes',attrs:['Zip','City'],F:[[['Zip'],['City']]],ck:'{Zip}'}];
L({id:'dbms:4.2.6',source:'Introduction to DBMS, Module IV, 4.2.6',
core:`<b>BCNF (Boyce–Codd Normal Form)</b>: a stricter version of 3NF that removes anomalies 3NF can leave. A relation is in BCNF if for <b>every non-trivial FD X → A, X is a super key</b>. Rules: already in 3NF; every determinant is a super key. <b>Example</b>: Student_Detail (Stu_ID → Stu_Name, Zip) and ZipCodes (Zip → City): both left sides are super keys, so both are BCNF. <b>Why needed</b>: a 3NF table can still have redundancy when a determinant is not a super key. <b>Book example</b>: EMP(EMP_ID, EMP_COUNTRY, EMP_DEPT, DEPT_TYPE, EMP_DEPT_NO); FDs EMP_ID → EMP_COUNTRY, EMP_DEPT → {DEPT_TYPE, EMP_DEPT_NO}; candidate key {EMP_ID, EMP_DEPT}; neither determinant is a super key. <b>Decompose</b> into EMP_COUNTRY(EMP_ID, EMP_COUNTRY), EMP_DEPT(EMP_DEPT, DEPT_TYPE, EMP_DEPT_NO), EMP_DEPT_MAPPING(EMP_ID, EMP_DEPT); keys EMP_ID, EMP_DEPT, {EMP_ID, EMP_DEPT}; all BCNF.`,
terms:[['BCNF','every determinant is a super key'],['Super key','attribute set whose closure is all attributes'],['Determinant','left side of an FD'],['3NF vs BCNF','3NF allows X → A when A is prime; BCNF does not'],['Closure X⁺','all attributes X determines']],
analogy:{title:'who is allowed to give orders in a class',
 story:`<p>In BCNF only someone who can identify the whole class (the class teacher) is allowed to decide anything. If a subject teacher decides which subject a student takes, but cannot identify the student's whole record, their decisions get copied around and can conflict. BCNF says: every "decider" must be a key.</p>`,
 map:[['Decider','determinant (left side)'],['Can identify the whole record','super key'],['Subject teacher deciding','Teacher → Course where Teacher is not a key'],['Rule','every determinant is a super key']],
 limit:'Moving to BCNF can lose an FD (it is not always dependency-preserving); 3NF never has that problem.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. BCNF: every determinant must be a super key. Watch the book\'s EMP table get split three ways.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Boyce–Codd Normal Form (BCNF)'},
  {id:'h',kind:'box',x:480,y:120,w:780,h:46,text:'EMP(EMP_ID, EMP_COUNTRY, EMP_DEPT, DEPT_TYPE, EMP_DEPT_NO)',size:15,fill:'#e4edf6'},
  {id:'ck',kind:'text',x:480,y:170,size:14,text:'candidate key: {EMP_ID, EMP_DEPT}'},
  {id:'d1',kind:'box',x:250,y:240,w:380,h:50,text:'EMP_ID → EMP_COUNTRY',size:15,fill:'#ffffff',o:0},
  {id:'d2',kind:'box',x:710,y:240,w:420,h:50,text:'EMP_DEPT → DEPT_TYPE, EMP_DEPT_NO',size:15,fill:'#ffffff',o:0},
  {id:'nk',kind:'text',x:480,y:300,size:15,o:0,text:'neither left side is a super key → not BCNF (even if 3NF)'},
  {id:'t1',kind:'box',x:170,y:400,w:280,h:70,text:'EMP_COUNTRY',sub:'EMP_ID · EMP_COUNTRY',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'t2',kind:'box',x:480,y:400,w:300,h:70,text:'EMP_DEPT',sub:'EMP_DEPT · DEPT_TYPE · EMP_DEPT_NO',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'t3',kind:'box',x:790,y:400,w:280,h:70,text:'EMP_DEPT_MAPPING',sub:'EMP_ID · EMP_DEPT',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'ok',kind:'text',x:480,y:475,size:14,o:0,text:'keys: EMP_ID · EMP_DEPT · {EMP_ID, EMP_DEPT} → every determinant is a key'}
 ],
 steps:[
  {cap:'<b>BCNF</b> is a stricter 3NF: for every non-trivial FD X → A, <b>X must be a super key</b>.',to:{}},
  {cap:'In EMP, EMP_ID decides the country and EMP_DEPT decides the dept type and number. Neither is a super key on its own, so EMP is <b>not in BCNF</b>.',
   to:{d1:{o:1,fill:'#f8e3dc',d:.1},d2:{o:1,fill:'#f8e3dc',d:.4},nk:{o:1,d:.9}}},
  {cap:'Split into three tables. Now every determinant is the key of its own table, so all three are in BCNF.',
   to:{h:{o:.35},t1:{o:1,s:1,d:.2},t2:{o:1,s:1,d:.4},t3:{o:1,s:1,d:.6},ok:{o:1,d:1.1}}}
 ]},
tryit:{sim:'model',intro:'Pick a relation. For each FD the closure of its left side is computed; if it covers all attributes, the left side is a super key.',
 inputs:[{id:'r',label:'Relation',type:'select',options:RELS.map(r=>r.name),value:1}],
 compute:v=>{const R=RELS[v.r];const rows=R.F.map(f=>{const c=clos(f[0],R.F);const sk=R.attrs.every(a=>c.has(a));return[f[0].join(', ')+' → '+f[1].join(', '),'{'+[...c].join(', ')+'}',sk?'yes':'no'];});const ok=rows.every(r=>r[2]==='yes');
  return{svg:'<p>Attributes: '+R.attrs.join(', ')+'<br>Candidate key(s): '+R.ck+'</p>'+tb(['FD','closure of left side','super key?'],rows,(ri)=>rows[ri][2]==='yes'?'#cfe3c8':'#f4c7c3'),outs:[['BCNF?',ok?'yes':'no','']],note:v.r===1?'Teach is in 3NF (Course is prime) but not BCNF (Teacher is not a super key): the classic case.':v.r===0?'This table is not even in 2NF (EMP_ID → EMP_COUNTRY is partial), see the example tab.':'Every determinant is a key.'};}},
example:{title:'After BCNF, and a book correction',
 html:`<p><b>EMP_COUNTRY</b></p>${tb(['EMP_ID','EMP_COUNTRY'],[[264,'India'],[364,'UK']],()=>null)}<p><b>EMP_DEPT</b></p>${tb(['EMP_DEPT','DEPT_TYPE','EMP_DEPT_NO'],[['Designing','D394',283],['Testing','D394',300],['Stores','D283',232],['Developing','D283',549]],()=>null)}<p><b>EMP_DEPT_MAPPING</b></p>${tb(['EMP_ID','EMP_DEPT'],[[264,'Designing'],[264,'Testing'],[364,'Stores'],[364,'Developing']],()=>null)}<p><b>Book correction:</b> the book says the original EMP table "is in 3NF but not in BCNF". It is actually not even in 2NF, because EMP_COUNTRY depends on EMP_ID, which is only part of the key. The decomposition is still correct. A true "3NF but not BCNF" example is Teach(Student, Course, Teacher) with Teacher → Course: Course is a prime attribute (so 3NF passes) but Teacher is not a super key (so BCNF fails). Fix: Teacher_Course(Teacher, Course) and Student_Teacher(Student, Teacher).</p>`},
compare:{title:'3NF vs BCNF test',intro:'For every non-trivial X → A:',
 items:[{label:'3NF',html:'<p>X is a super key <mark class="d">OR A is prime</mark>.</p>',effect:'allows Teacher → Course.'},
  {label:'BCNF',html:'<p>X is a super key. <mark class="d">No exception.</mark></p>',effect:'forbids Teacher → Course.'}],
 rule:'BCNF = 3NF without the "A is prime" escape.'},
quiz:[{q:'A relation is in BCNF if for every non-trivial X → A:',options:['X is a super key','A is prime','X is a foreign key','A is a super key'],answer:0,explain:'Book.',miss:{1:'That is the extra 3NF option.',2:'No.',3:'No.'},hint:'Left side.'},
 {q:'Candidate key of the book\'s EMP table is:',options:['{EMP_ID, EMP_DEPT}','EMP_ID','EMP_DEPT','DEPT_TYPE'],answer:0,explain:'Book.',miss:{1:'Not unique alone (264 twice).',2:'Not alone.',3:'No.'},hint:'Two columns.'},
 {q:'Into how many tables is EMP decomposed?',options:['3','2','4','5'],answer:0,explain:'COUNTRY, DEPT, MAPPING.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Count.'},
 {q:'BCNF is described as:',options:['a stricter version of 3NF','weaker than 2NF','the same as 1NF','only for views'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Stricter.'}],
exam:[{q:'Q. Explain BCNF with an example.',marks:'5 marks',a:'<p>BCNF is a stricter form of 3NF. A relation is in BCNF if it is in 3NF and for every non-trivial functional dependency X → A, X is a super key.</p><p>Example: EMP(EMP_ID, EMP_COUNTRY, EMP_DEPT, DEPT_TYPE, EMP_DEPT_NO) with EMP_ID → EMP_COUNTRY and EMP_DEPT → {DEPT_TYPE, EMP_DEPT_NO}. Candidate key {EMP_ID, EMP_DEPT}. Neither EMP_ID nor EMP_DEPT is a super key, so BCNF is violated.</p><p>Decompose into EMP_COUNTRY(EMP_ID, EMP_COUNTRY), EMP_DEPT(EMP_DEPT, DEPT_TYPE, EMP_DEPT_NO) and EMP_DEPT_MAPPING(EMP_ID, EMP_DEPT). Keys: EMP_ID, EMP_DEPT and {EMP_ID, EMP_DEPT}. Every determinant is now a super key, so all are in BCNF.</p>'}]});
})();
(function(){
const tb=window.dTb;
const ALL=[['Geeks','Microsoft','Reading'],['Geeks','Microsoft','Music'],['Geeks','Oracle','Reading'],['Geeks','Oracle','Music'],['Geeks','Oracle','Cricket']];
function mvdCheck(rows){const P={},H={},S=new Set(rows.map(r=>r.join('|')));rows.forEach(r=>{(P[r[0]]=P[r[0]]||new Set()).add(r[1]);(H[r[0]]=H[r[0]]||new Set()).add(r[2]);});const miss=[];Object.keys(P).forEach(p=>P[p].forEach(a=>H[p].forEach(b=>{if(!S.has([p,a,b].join('|')))miss.push([p,a,b]);})));return miss;}
window.dMVD=mvdCheck;
L({id:'dbms:4.2.7',source:'Introduction to DBMS, Module IV, 4.2.7',
core:`<b>MVD A →→ B</b> ("A multidetermines B"): one value of A is associated with a <b>set</b> of values of B, independent of the other attributes. FD X → Y: one X gives <b>one</b> Y; MVD X →→ Y: one X gives <b>many</b> Y. Needs at least three attributes; causes redundancy and blocks <b>4NF</b>. <b>Example</b>: Geeks works on Microsoft and Oracle and has hobbies Reading and Music, so all 4 combinations must be stored: Person →→ Project, Person →→ Hobby. <b>Condition</b>: if t1[A] = t2[A], there must be tuples t3, t4 with the same A that swap the B values (every combination exists). <b>Non-trivial MVD</b>: Y ⊄ X and X ∪ Y ≠ all attributes. Employee: ID →→ Department, ID →→ Shift; remove by splitting into (ID, Department) and (ID, Shift) → 4NF. <b>Key points</b>: set of Y values independent of others; three or more attributes; repetition if not handled; symbol →→; <b>every FD is a special case of an MVD</b>. Bike: Bike_Model → Year (FD), Bike_Model →→ Color. Uses: test relation validity, define constraints, reduce redundancy.`,
terms:[['A →→ B','A multidetermines a set of B values'],['Independent','B values do not depend on C values'],['All combinations','required by an MVD'],['Non-trivial MVD','Y ⊄ X and X ∪ Y ≠ R'],['FD vs MVD','FD = one value, MVD = set of values']],
analogy:{title:'a student\'s timetable grid',
 story:`<p>Geeks works on two projects and enjoys two hobbies. If you store them in one sheet with columns (Person, Project, Hobby), you must write every pairing: Microsoft–Reading, Microsoft–Music, Oracle–Reading, Oracle–Music, even though projects and hobbies have nothing to do with each other. Add one hobby and you must add a row for <b>every</b> project. That forced cross-product is the sign of an MVD.</p>`,
 map:[['Two projects × two hobbies = 4 rows','MVD forces all combinations'],['Projects unrelated to hobbies','independence'],['New hobby → new row per project','redundancy'],['Two separate lists','4NF decomposition']],
 limit:'If a hobby were tied to a project (only reading at Oracle), it would not be an MVD.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A multivalued dependency forces every combination of two independent lists to be stored.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Multivalued dependency →→'},
  {id:'p',art:'person',x:130,y:230,s:.9,label:'Geeks',ly:64},
  {id:'pr',kind:'box',x:380,y:150,w:220,h:80,text:'Projects',sub:'Microsoft · Oracle',size:16,fill:'#e4edf6'},
  {id:'hb',kind:'box',x:380,y:310,w:220,h:80,text:'Hobbies',sub:'Reading · Music',size:16,fill:'#fdf3d8'},
  {id:'r1',kind:'box',x:740,y:150,w:320,h:38,text:'Geeks | Microsoft | Reading',size:14,fill:'#ffffff',o:0},
  {id:'r2',kind:'box',x:740,y:190,w:320,h:38,text:'Geeks | Microsoft | Music',size:14,fill:'#ffffff',o:0},
  {id:'r3',kind:'box',x:740,y:230,w:320,h:38,text:'Geeks | Oracle | Reading',size:14,fill:'#ffffff',o:0},
  {id:'r4',kind:'box',x:740,y:270,w:320,h:38,text:'Geeks | Oracle | Music',size:14,fill:'#ffffff',o:0},
  {id:'md',kind:'text',x:480,y:420,size:16,o:0,text:'Person →→ Project · Person →→ Hobby'},
  {id:'cp',kind:'text',x:480,y:460,size:14,o:0,text:'FD: one X gives one Y · MVD: one X gives a SET of Y · every FD is a special MVD'}
 ],
 steps:[
  {cap:'Geeks works on two projects and has two hobbies. Projects and hobbies have <b>nothing to do with each other</b>.',to:{}},
  {cap:'In one table, every project must be paired with every hobby: 2 × 2 = 4 rows. Drop one and the table suggests a link that does not exist.',
   to:{r1:{o:1,d:.1},r2:{o:1,d:.3},r3:{o:1,d:.5},r4:{o:1,d:.7}}},
  {cap:'This is a <b>multivalued dependency</b>: Person →→ Project and Person →→ Hobby. It needs at least three attributes and causes redundancy until 4NF removes it.',
   to:{md:{o:1,d:.2},cp:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Choose which rows are stored for Geeks. The MVD Person →→ Project / Hobby holds only if every project–hobby combination is present.',
 inputs:[{id:'s',label:'Stored rows',type:'select',options:['all 4 book rows','drop (Oracle, Music)','add (Oracle, Cricket) only','add Cricket for both projects'],value:1}],
 compute:v=>{let rows=ALL.slice(0,4);if(v.s===1)rows=rows.filter(r=>!(r[1]==='Oracle'&&r[2]==='Music'));if(v.s===2)rows=ALL.slice();if(v.s===3)rows=ALL.slice(0,4).concat([['Geeks','Microsoft','Cricket'],['Geeks','Oracle','Cricket']]);
  const miss=mvdCheck(rows);const show=rows.concat(miss.map(m=>m.concat(['(missing)'])));
  return{svg:tb(['Person','Project','Hobby',''],show.map(r=>r.length===3?r.concat(['']):r),(ri)=>ri>=rows.length?'#f4c7c3':null),outs:[['Rows stored',rows.length,''],['Missing combinations',miss.length,''],['MVD holds?',miss.length?'no':'yes','']],note:'With an MVD, rows = (number of projects) × (number of hobbies).'};}},
example:{title:'Employee data and the 4NF split',
 html:`${tb(['ID','Department','Shift'],[[2,'HR','Day'],[2,'HR','Night'],[2,'Network','Day'],[2,'Network','Night']],()=>null)}<p>ID →→ Department and ID →→ Shift. Split:</p>${tb(['ID','Department'],[[2,'HR'],[2,'Network']],()=>null)}${tb(['ID','Shift'],[[2,'Day'],[2,'Night']],()=>null)}<p>4 rows of 3 values become 2 + 2 rows of 2 values. (The book's split tables also show an employee ID 1 that is not in the original table; it is just an extra sample row.)</p><p>Precise condition: if t1[A] = t2[A], there must be t3 and t4 with the same A where t3 has t1's B and t2's remaining attributes, and t4 has t2's B and t1's remaining attributes. The book prints only the B half of this.</p>`},
compare:{title:'FD vs MVD',intro:'',
 items:[{label:'FD X → Y',html:'<p>One X gives <mark class="d">exactly one</mark> Y. Bike_Model → Year.</p>',effect:'single value.'},
  {label:'MVD X →→ Y',html:'<p>One X gives a <mark class="d">set</mark> of Y, independent of other columns. Bike_Model →→ Color.</p>',effect:'set of values.'}],
 rule:'Every FD is a special MVD whose set has one value.'},
quiz:[{q:'A →→ B is read as:',options:['A multidetermines B','A equals B','B determines A','A joins B'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Multi.'},
 {q:'Geeks has 2 projects and 3 hobbies. With the MVD, how many rows?',options:['6','5','3','2'],answer:0,explain:'2 × 3.',miss:{1:'That adds.',2:'No.',3:'No.'},hint:'Multiply.'},
 {q:'Which statement is true?',options:['every FD is a special case of an MVD','every MVD is an FD','MVDs need only two attributes','MVDs remove redundancy'],answer:0,explain:'Book key point 5.',miss:{1:'Reverse.',2:'Three or more.',3:'They cause it.'},hint:'Special case.'},
 {q:'MVDs are removed in:',options:['4NF','3NF','2NF','1NF'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Fourth.'}],
exam:[{q:'Q. What is multivalued dependency? Explain with an example.',marks:'5 marks',a:'<p>A multivalued dependency A →→ B (A multidetermines B) exists when one value of A is associated with a set of values of B, independent of the other attributes. It needs at least three attributes and causes redundancy. Unlike an FD (one value), an MVD gives a set of values; every FD is a special case of an MVD.</p><p>Example: Person(Geeks) works on projects Microsoft and Oracle and has hobbies Reading and Music. All four combinations must be stored, so Person →→ Project and Person →→ Hobby.</p><p>An MVD X →→ Y is non-trivial if Y ⊄ X and X ∪ Y is not the whole relation. It is removed by splitting into (Person, Project) and (Person, Hobby), giving 4NF.</p>'}]});
})();
(function(){
const tb=window.dTb;
function proj(T,cols){const idx=cols.map(c=>T.cols.indexOf(c));const s={},rows=[];T.rows.forEach(r=>{const x=idx.map(i=>r[i]);const k=x.join('|');if(!s[k]){s[k]=1;rows.push(x);}});return{cols,rows};}
function njoin(A,B){const com=A.cols.filter(c=>B.cols.includes(c));const cols=A.cols.concat(B.cols.filter(c=>!com.includes(c)));const rows=[];A.rows.forEach(a=>B.rows.forEach(b=>{if(com.every(c=>a[A.cols.indexOf(c)]===b[B.cols.indexOf(c)]))rows.push(a.concat(B.cols.map((c,i)=>com.includes(c)?null:b[i]).filter((x,i)=>!com.includes(B.cols[i]))));}));return{cols,rows};}
function reorder(T,cols){return T.rows.map(r=>cols.map(c=>r[T.cols.indexOf(c)]));}
window.dProj=proj;window.dNJ=njoin;window.dReord=reorder;
const ST={cols:['STU_ID','COURSE','HOBBY'],rows:[[21,'Computer','Dancing'],[21,'Computer','Singing'],[21,'Math','Dancing'],[21,'Math','Singing'],[34,'Chemistry','Dancing'],[74,'Biology','Cricket'],[59,'Physics','Hockey']]};
L({id:'dbms:4.2.8',source:'Introduction to DBMS, Module IV, 4.2.8',
core:`<b>4NF</b>: a relation is in 4NF if it is in <b>BCNF</b> and has <b>no non-trivial multivalued dependencies</b>; equivalently, for every MVD X →→ Y, <b>X is a super key</b>. It goes beyond 1NF, 2NF, 3NF and BCNF: even a BCNF table must not hold two independent multivalued facts. <b>Example</b>: STUDENT(STU_ID, COURSE, HOBBY): student 21 takes Computer and Math and has hobbies Dancing and Singing; course and hobby are independent → split into <b>STUDENT_COURSE(STU_ID, COURSE)</b> and <b>STUDENT_HOBBY(STU_ID, HOBBY)</b>. <b>Characteristics</b>: (1) in BCNF; (2) no non-trivial MVD, because MVDs create useless redundancy and inconsistent data; break the data into tables. <b>Example 2</b>: R1(SID, SNAME) × R2(CID, CNAME) creates MVDs SID →→ CID, SID →→ CNAME, SNAME →→ CNAME: keeping the two tables separate is the 4NF design.`,
terms:[['4NF','BCNF + no non-trivial MVD'],['Non-trivial MVD','Y ⊄ X and X ∪ Y ≠ R'],['4NF test','for every X →→ Y, X is a super key'],['Decomposition','one table per independent multivalued fact']],
analogy:{title:'two separate registers',
 story:`<p>The sports teacher keeps a hobby register and the academic office keeps a course register. If they merged them into one, every new hobby for student 21 would need a row for each of his courses. Keeping two registers, each keyed by student, is 4NF.</p>`,
 map:[['Course register','STUDENT_COURSE'],['Hobby register','STUDENT_HOBBY'],['Merged register','table with two MVDs'],['Row per course for every hobby','redundancy removed by 4NF']],
 limit:'If hobbies were really linked to courses (dance only in Computer class), the merged table would be correct and not an MVD.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Fourth Normal Form: split two independent multivalued facts into their own tables.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Fourth Normal Form (4NF)'},
  {id:'h',kind:'box',x:480,y:120,w:440,h:40,text:'STU_ID | COURSE | HOBBY',size:15,fill:'#e4edf6'},
  {id:'r1',kind:'box',x:480,y:162,w:440,h:38,text:'21 | Computer | Dancing',size:14,fill:'#ffffff'},
  {id:'r2',kind:'box',x:480,y:202,w:440,h:38,text:'21 | Math | Singing',size:14,fill:'#ffffff'},
  {id:'r3',kind:'box',x:480,y:242,w:440,h:38,text:'21 | Computer | Singing',size:14,fill:'#fdf3d8',o:0},
  {id:'r4',kind:'box',x:480,y:282,w:440,h:38,text:'21 | Math | Dancing',size:14,fill:'#fdf3d8',o:0},
  {id:'nt',kind:'text',x:480,y:340,size:15,o:0,text:'course and hobby are independent → extra rows just to keep combinations'},
  {id:'t1',kind:'box',x:280,y:430,w:340,h:70,text:'STUDENT_COURSE',sub:'21 Computer · 21 Math',size:15,fill:'#eaf2e6',o:0,s:.6},
  {id:'t2',kind:'box',x:680,y:430,w:340,h:70,text:'STUDENT_HOBBY',sub:'21 Dancing · 21 Singing',size:15,fill:'#eaf2e6',o:0,s:.6}
 ],
 steps:[
  {cap:'Student 21 takes Computer and Math, and likes Dancing and Singing. Courses and hobbies are <b>independent</b>.',to:{}},
  {cap:'Even in BCNF, the table must hold every combination, so it fills with redundant rows: two <b>non-trivial MVDs</b>.',to:{r3:{o:1,d:.2},r4:{o:1,d:.4},nt:{o:1,d:.8}}},
  {cap:'<b>4NF</b>: be in BCNF with no non-trivial MVD. Split into STUDENT_COURSE and STUDENT_HOBBY. No combinations, no redundancy.',
   to:{h:{o:.35},r1:{o:.35},r2:{o:.35},r3:{o:.35},r4:{o:.35},nt:{o:0},t1:{o:1,s:1,d:.2},t2:{o:1,s:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Student 21 gets a new hobby, Chess. Count the rows you must add in each design.',
 inputs:[{id:'d',label:'Design',type:'select',options:['one STUDENT table','4NF: STUDENT_COURSE + STUDENT_HOBBY'],value:0},{id:'h',label:'Add hobby Chess for 21?',type:'select',options:['no','yes'],value:1}],
 compute:v=>{let rows=ST.rows.map(r=>r.slice());if(v.h)rows=rows.concat([[21,'Computer','Chess'],[21,'Math','Chess']]);
  if(v.d===0)return{svg:tb(ST.cols,rows,(ri)=>ri>=ST.rows.length?'#fbe9b7':null),outs:[['Total rows',rows.length,''],['Rows added for Chess',v.h?2:0,'']],note:'One row per course is needed, or the MVD breaks.'};
  const C=proj({cols:ST.cols,rows},['STU_ID','COURSE']),H=proj({cols:ST.cols,rows},['STU_ID','HOBBY']);
  return{svg:'<p><b>STUDENT_COURSE</b></p>'+tb(C.cols,C.rows,()=>null)+'<p><b>STUDENT_HOBBY</b></p>'+tb(H.cols,H.rows,(ri,ci)=>H.rows[ri][1]==='Chess'?'#cfe3c8':null),outs:[['Total rows',C.rows.length+H.rows.length,''],['Rows added for Chess',v.h?1:0,'']],note:'Only one row added: the hobby is stored once.'};}},
example:{title:'Book tables, with a correction',
 html:`${tb(['STU_ID','COURSE'],[[21,'Computer'],[21,'Math'],[34,'Chemistry'],[74,'Biology'],[59,'Physics']],()=>null)}${tb(['STU_ID','HOBBY'],[[21,'Dancing'],[21,'Singing'],[34,'Dancing'],[74,'Cricket'],[59,'Hockey']],()=>null)}<p>Note: the book's original STUDENT table pairs Computer only with Dancing and Math only with Singing. If course and hobby are truly independent (an MVD), all four combinations for student 21 must be present, as in the try-it table; otherwise the split would invent pairings. The book's R1(SID, SNAME) × R2(CID, CNAME) example shows the same idea: the cross product creates MVDs, so the two tables should stay separate.</p>`},
compare:{title:'BCNF vs 4NF',intro:'',
 items:[{label:'BCNF',html:'<p>Every <mark class="d">FD</mark> X → Y has X as super key.</p>',effect:'deals with single-valued facts.'},
  {label:'4NF',html:'<p>Every <mark class="d">MVD</mark> X →→ Y has X as super key (plus BCNF).</p>',effect:'deals with multi-valued facts.'}],
 rule:'4NF = BCNF applied to multivalued dependencies too.'},
quiz:[{q:'A relation is in 4NF if it is in BCNF and:',options:['has no non-trivial MVD','has no FD','has only two columns','has no primary key'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'MVD.'},
 {q:'STUDENT(STU_ID, COURSE, HOBBY) is decomposed into:',options:['STUDENT_COURSE and STUDENT_HOBBY','COURSE and HOBBY','one table','three tables'],answer:0,explain:'Book.',miss:{1:'Need STU_ID.',2:'No.',3:'No.'},hint:'Keep STU_ID in both.'},
 {q:'For every MVD X →→ Y in a 4NF table, X must be:',options:['a super key','a foreign key','NULL','a hobby'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Key.'}],
exam:[{q:'Q. Explain 4NF with an example.',marks:'5 marks',a:'<p>A relation is in 4NF if it is in BCNF and contains no non-trivial multivalued dependency; for every MVD X →→ Y, X must be a super key. MVDs cause redundancy and inconsistency.</p><p>Example: STUDENT(STU_ID, COURSE, HOBBY), where student 21 has courses Computer and Math and hobbies Dancing and Singing. COURSE and HOBBY are independent: STU_ID →→ COURSE and STU_ID →→ HOBBY, and STU_ID is not a super key. Decompose into STUDENT_COURSE(STU_ID, COURSE) and STUDENT_HOBBY(STU_ID, HOBBY). Both are in 4NF.</p>'}]});

const NIN={cols:['Ninja_ID','Ninja_Name','Course'],rows:[[1,'Ryu','Ninjutsu'],[2,'Hanzo','Stealth'],[3,'Ken','Swordsmanship']]};
const NIN2={cols:['Ninja_ID','Ninja_Name','Course'],rows:[[1,'Ryu','Ninjutsu'],[2,'Hanzo','Stealth'],[3,'Ryu','Swordsmanship']]};
const DEC=[[['Ninja_ID','Ninja_Name'],['Ninja_ID','Course']],[['Ninja_ID','Ninja_Name'],['Ninja_ID','Course'],['Ninja_Name','Course']],[['Ninja_ID','Ninja_Name'],['Ninja_Name','Course']]];
L({id:'dbms:4.2.9',source:'Introduction to DBMS, Module IV, 4.2.9',
core:`A <b>join dependency (JD)</b> says a relation R can be split into smaller tables and then <b>recreated exactly by joining</b> them, with no information lost. Written <b>JD (R1, R2, ..., Rn)</b>: R equals the join of its projections on R1...Rn. <b>Key idea</b>: an advanced dependency, similar to (more general than) MVD; ensures <b>lossless decomposition</b>; reduces redundancy, keeps consistency. <b>Example</b>: Ninja(Ninja_ID, Ninja_Name, Course) split into (Ninja_ID, Ninja_Name), (Ninja_ID, Course), (Ninja_Name, Course); joining Table 1 and Table 2 on Ninja_ID gives back the original, and joining with Table 3 still gives the original, so the JD holds. <b>Trivial JD</b>: one of the parts equals the whole relation (no real decomposition). <b>Characteristics</b>: defines how tables relate through shared attributes; integrity and consistency; reduces redundancy and anomalies; affects query complexity and performance; important in normalisation. <b>Importance</b>: lossless decomposition, independent storage, correct reconstruction, efficient design.`,
terms:[['JD (R1,...,Rn)','R = join of its projections'],['Lossless decomposition','join gives back exactly the original'],['Lossy (spurious tuples)','join gives extra, wrong rows'],['Trivial JD','one Ri is the whole R'],['MVD','a JD with two parts']],
analogy:{title:'tearing a timetable and taping it back',
 story:`<p>You cut a class timetable into strips: one strip (roll, name), another (roll, subject). If every strip keeps the roll number, you can tape them back perfectly by matching roll numbers. If you cut it into (roll, name) and (name, subject) and two students share a name, taping by name pairs the wrong subjects with the wrong roll numbers: extra, fake rows.</p>`,
 map:[['Strips','projections R1...Rn'],['Taping by roll number','natural join on a key'],['Perfect timetable again','lossless: JD holds'],['Fake pairings by shared name','spurious tuples (lossy)']],
 limit:'Real JDs are a rule for all data; one sample only shows whether a split works for these rows.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A join dependency: split a table into parts and join them back to get exactly the original.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Join dependency'},
  {id:'R',kind:'box',x:480,y:130,w:440,h:70,text:'Ninja',sub:'Ninja_ID · Ninja_Name · Course',size:17,fill:'#e4edf6'},
  {id:'a',kind:'box',x:190,y:300,w:250,h:60,text:'Table 1',sub:'Ninja_ID · Ninja_Name',size:15,fill:'#fdf3d8',o:0},
  {id:'b',kind:'box',x:480,y:300,w:250,h:60,text:'Table 2',sub:'Ninja_ID · Course',size:15,fill:'#fdf3d8',o:0},
  {id:'c',kind:'box',x:770,y:300,w:250,h:60,text:'Table 3',sub:'Ninja_Name · Course',size:15,fill:'#fdf3d8',o:0},
  {id:'s1',kind:'flow',x0:420,y0:170,x1:220,y1:265,art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'s2',kind:'flow',x0:480,y0:170,x1:480,y1:265,art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'s3',kind:'flow',x0:540,y0:170,x1:740,y1:265,art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'j',kind:'box',x:480,y:430,w:440,h:60,text:'Table 1 ⋈ Table 2 ⋈ Table 3',sub:'= the original Ninja, no extra rows',size:16,fill:'#eaf2e6',o:0},
  {id:'jd',kind:'text',x:480,y:495,size:14,o:0,text:'JD(R1, R2, R3) holds → lossless decomposition'}
 ],
 steps:[
  {cap:'A <b>join dependency</b> says a relation can be split into smaller projections and rebuilt <b>exactly</b> by joining them.',to:{}},
  {cap:'Split Ninja into three tables, each holding two of its columns.',to:{s1:{o:1,d:.1},s2:{o:1,d:.1},s3:{o:1,d:.1},a:{o:1,d:.5},b:{o:1,d:.6},c:{o:1,d:.7}}},
  {cap:'Join them back: if the result equals the original with no extra rows, the JD holds and the split is <b>lossless</b>. If one part is the whole table, the JD is trivial.',
   to:{s1:{o:0},s2:{o:0},s3:{o:0},j:{o:1,d:.3},jd:{o:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'Pick data and a decomposition. The parts are joined back (natural join) and compared with the original.',
 inputs:[{id:'d',label:'Data',type:'select',options:['book (unique names)','two ninjas named Ryu'],value:1},{id:'k',label:'Decomposition',type:'select',options:['(ID,Name) + (ID,Course)','(ID,Name) + (ID,Course) + (Name,Course)','(ID,Name) + (Name,Course)'],value:2}],
 compute:v=>{const T=v.d?NIN2:NIN;const parts=DEC[v.k].map(c=>proj(T,c));let J=parts[0];for(let i=1;i<parts.length;i++)J=njoin(J,parts[i]);
  const rows=reorder(J,T.cols);const orig=new Set(T.rows.map(r=>r.join('|')));const spur=rows.filter(r=>!orig.has(r.join('|')));
  return{svg:'<p><b>Joined result</b></p>'+tb(T.cols,rows,(ri)=>orig.has(rows[ri].join('|'))?null:'#f4c7c3'),outs:[['Original rows',T.rows.length,''],['Rows after join',rows.length,''],['Spurious (fake) rows',spur.length,''],['Lossless?',spur.length?'no':'yes','']],note:spur.length?'Joining on Name pairs both Ryus with both courses: a lossy decomposition.':'Every part shares a key with the others, so the join rebuilds the table.'};}},
example:{title:'Writing a JD',
 html:`<pre>R = Ninja(Ninja_ID, Ninja_Name, Course)
JD( {Ninja_ID, Ninja_Name}, {Ninja_ID, Course}, {Ninja_Name, Course} )

∏ID,Name(R) ⋈ ∏ID,Course(R) ⋈ ∏Name,Course(R) = R</pre>${tb(NIN.cols,NIN.rows,()=>null)}<p>Trivial JD example: JD(R, {Ninja_ID, Course}) is trivial because one part is R itself.</p>`},
compare:{title:'MVD vs JD',intro:'',
 items:[{label:'MVD',html:'<p>Split into <mark class="d">two</mark> parts losslessly. Basis of <mark class="d">4NF</mark>.</p>',effect:'X →→ Y.'},
  {label:'JD',html:'<p>Split into <mark class="d">two or more</mark> parts losslessly. Basis of <mark class="d">5NF</mark>.</p>',effect:'JD(R1,...,Rn).'}],
 rule:'An MVD is a JD with exactly two parts.'},
quiz:[{q:'A join dependency means R can be:',options:['decomposed and rebuilt exactly by joins','sorted by key','stored in one column','indexed'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Rebuild.'},
 {q:'A JD is trivial when:',options:['one decomposed table equals the original','all tables are empty','there are two tables','the key is composite'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'No real split.'},
 {q:'Extra wrong rows after joining parts are called:',options:['spurious tuples','trivial tuples','prime tuples','super tuples'],answer:0,explain:'Lossy decomposition.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Fake.'},
 {q:'Which normal form is based on join dependency?',options:['5NF','3NF','2NF','1NF'],answer:0,explain:'Next lesson.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Highest.'}],
exam:[{q:'Q. What is join dependency? Explain with an example.',marks:'5 marks',a:'<p>A join dependency JD(R1, R2, ..., Rn) on relation R means R can be decomposed into R1...Rn and recreated exactly by joining these projections, without losing information. It is a generalisation of MVD and guarantees lossless decomposition.</p><p>Example: Ninja(Ninja_ID, Ninja_Name, Course) is split into (Ninja_ID, Ninja_Name), (Ninja_ID, Course) and (Ninja_Name, Course). Joining the first two on Ninja_ID and then with the third gives back the original table, so the JD holds.</p><p>A JD is trivial if one Ri equals R. Importance: lossless decomposition, less redundancy, consistency, correct reconstruction; it is the basis of 5NF.</p>'}]});
})();
(function(){
const tb=window.dTb,proj=window.dProj,njoin=window.dNJ,reorder=window.dReord;
const CPS={cols:['COMPANY','PRODUCT','SUPPLIER'],rows:[['Godrej','Soap','Mr. X'],['Godrej','Shampoo','Mr. X'],['Godrej','Shampoo','Mr. Y'],['Godrej','Shampoo','Mr. Z'],['H.Lever','Soap','Mr. X'],['H.Lever','Soap','Mr. Y'],['H.Lever','Shampoo','Mr. Y']]};
const CYC={cols:['COMPANY','PRODUCT','SUPPLIER'],rows:[['Godrej','Soap','Mr. X'],['Godrej','Shampoo','Mr. X'],['Godrej','Shampoo','Mr. Y'],['Godrej','Soap','Mr. Y'],['H.Lever','Soap','Mr. Y']]};
function test(T,k){const D=k===0?[['COMPANY','PRODUCT'],['COMPANY','SUPPLIER']]:[['COMPANY','PRODUCT'],['COMPANY','SUPPLIER'],['PRODUCT','SUPPLIER']];const P=D.map(c=>proj(T,c));let J=P[0];for(let i=1;i<P.length;i++)J=njoin(J,P[i]);const rows=reorder(J,T.cols);const o=new Set(T.rows.map(r=>r.join('|')));return{rows,spur:rows.filter(r=>!o.has(r.join('|'))).length,o};}
L({id:'dbms:4.2.10',source:'Introduction to DBMS, Module IV, 4.2.10',
core:`<b>5NF</b>, also called <b>Project-Join Normal Form (PJNF)</b>, is the highest normal form, based on <b>join dependency</b>. A relation is in 5NF if: it is in <b>4NF</b>; it <b>cannot be decomposed further without losing information</b>; and <b>every join dependency is implied by the candidate keys</b>. Decompose only when the split is <b>lossless and necessary</b>. <b>Example</b>: COMPANY_PRODUCT_SUPPLIER (7 rows) has no MVD (4NF). Splitting into COMPANY_PRODUCT and COMPANY_SUPPLIER and joining gives <b>wrong extra combinations</b>; adding PRODUCT_SUPPLIER as a third table still may produce wrong rows. <b>Insight</b>: not every decomposition is valid; 5NF keeps only lossless, dependency-preserving ones. <b>Characteristics</b>: removes join-dependency redundancy, lossless joins, goes beyond MVD, keeps accuracy; rarely used in practice but important in theory. A 5NF table is automatically in 4NF, BCNF, 3NF, 2NF and 1NF.`,
terms:[['5NF / PJNF','no join dependency except those implied by keys'],['Lossless join','joining the parts gives exactly the original'],['Spurious tuple','fake row created by a bad join'],['Cyclic rule','if C sells P, S supplies P and C uses S, then C buys P from S']],
analogy:{title:'three friendship lists',
 story:`<p>You know which shops sell which products, which shops buy from which suppliers, and which suppliers make which products. Can you work out exactly which shop buys which product from which supplier? Only if the business follows a rule like "a shop buys a product from every supplier it uses who makes it". If the rule holds, keep three small lists (5NF decomposition). If it does not, the three lists will guess wrong, so the big table must stay as it is: it is already in 5NF.</p>`,
 map:[['Three small lists','COMPANY_PRODUCT, COMPANY_SUPPLIER, PRODUCT_SUPPLIER'],['Guessing the big table from them','3-way join'],['Wrong guesses','spurious tuples'],['Business rule that makes guesses right','join dependency']],
 limit:'Whether a JD holds is a business rule, not something you can prove from a few rows.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Fifth Normal Form: split only when the join gives back exactly the original rows.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Fifth Normal Form (5NF / PJNF)'},
  {id:'R',kind:'box',x:480,y:120,w:520,h:60,text:'COMPANY_PRODUCT_SUPPLIER',sub:'7 rows · in 4NF',size:17,fill:'#e4edf6'},
  {id:'a',kind:'box',x:280,y:240,w:300,h:56,text:'COMPANY_PRODUCT',size:15,fill:'#fdf3d8',o:0},
  {id:'b',kind:'box',x:680,y:240,w:300,h:56,text:'COMPANY_SUPPLIER',size:15,fill:'#fdf3d8',o:0},
  {id:'j',kind:'box',x:480,y:350,w:460,h:56,text:'join → extra, wrong combinations',size:15,fill:'#f8e3dc',o:0},
  {id:'x',art:'cross',x:750,y:350,s:.55,o:0},
  {id:'c3',kind:'box',x:480,y:240,w:240,h:56,text:'PRODUCT_SUPPLIER',size:14,fill:'#fdf3d8',o:0},
  {id:'r',kind:'text',x:480,y:440,size:15,o:0,text:'5NF: in 4NF · no lossy split possible · every JD implied by candidate keys'},
  {id:'r2',kind:'text',x:480,y:480,size:14,o:0,text:'highest normal form · rare in practice · also in 4NF, BCNF, 3NF, 2NF, 1NF'}
 ],
 steps:[
  {cap:'<b>5NF</b>, or Project-Join Normal Form, is about join dependencies. COMPANY_PRODUCT_SUPPLIER has 7 rows and is already in 4NF.',to:{}},
  {cap:'Split it into two tables and join them back: you get extra rows that were never true. That split <b>loses information</b>.',
   to:{a:{o:1,d:.1},b:{o:1,d:.3},j:{o:1,d:.7},x:{o:1,d:1}}},
  {cap:'Even a third table may still give wrong rows. In 5NF you decompose only when the split is lossless and necessary.',
   to:{a:{x:170},b:{x:790},c3:{o:1,d:.3},j:{text:'still check the join against the original',fill:'#fdf3d8'},x:{o:0},r:{o:1,d:.8},r2:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Decompose and re-join. Compare the book data with data that follows the cyclic business rule.',
 inputs:[{id:'d',label:'Data',type:'select',options:['book table (7 rows)','data obeying the cyclic rule (5 rows)'],value:0},{id:'k',label:'Decomposition',type:'select',options:['2 tables (CP, CS)','3 tables (CP, CS, PS)'],value:1}],
 compute:v=>{const T=v.d?CYC:CPS;const r=test(T,v.k);
  return{svg:tb(T.cols,r.rows,(ri)=>r.o.has(r.rows[ri].join('|'))?null:'#f4c7c3'),outs:[['Original rows',T.rows.length,''],['Joined rows',r.rows.length,''],['Fake rows',r.spur,''],['Verdict',r.spur?'lossy: do not decompose':'lossless: JD holds, store 3 small tables (5NF)','']],note:v.d&&v.k===1?'With the cyclic rule, the 3-way join is exact, so the big table had a join dependency and the 3 tables are the 5NF design.':'Red rows were never in the original.'};}},
example:{title:'What the book\'s example really shows',
 html:`${tb(CPS.cols,CPS.rows,()=>null)}<p>CP ⋈ CS gives 10 rows (3 fake). CP ⋈ CS ⋈ PS gives 9 rows (2 fake: Godrej–Soap–Mr. Y and H.Lever–Shampoo–Mr. X). So for this data no lossless decomposition exists and the table is <b>already in 5NF</b>; the book's point is that a careless split is wrong. A table needs a 5NF decomposition only when a join dependency holds, for example when the cyclic rule is a real business rule (see try-it: the 3-way join is then exact).</p>`},
compare:{title:'4NF vs 5NF',intro:'',
 items:[{label:'4NF',html:'<p>Removes <mark class="d">MVDs</mark>: lossless split into <mark class="d">two</mark> tables.</p>',effect:'independent multi-valued facts.'},
  {label:'5NF (PJNF)',html:'<p>Removes <mark class="d">join dependencies</mark>: lossless split into <mark class="d">three or more</mark> tables.</p>',effect:'cyclic three-way facts.'}],
 rule:'Decompose only if the join gives back exactly the original.'},
quiz:[{q:'5NF is also called:',options:['Project-Join Normal Form','Boyce-Codd Normal Form','Domain-Key Normal Form','Second Normal Form'],answer:0,explain:'Book.',miss:{1:'BCNF.',2:'Not in book.',3:'No.'},hint:'PJNF.'},
 {q:'5NF is based on:',options:['join dependency','partial dependency','transitive dependency','trivial FD'],answer:0,explain:'Book.',miss:{1:'2NF.',2:'3NF.',3:'No.'},hint:'Join.'},
 {q:'A table in 5NF is also in:',options:['4NF, BCNF, 3NF, 2NF and 1NF','only 4NF','no other form','only 1NF'],answer:0,explain:'Book.',miss:{1:'All lower.',2:'No.',3:'No.'},hint:'All lower ones.'},
 {q:'If joining the parts creates extra rows, the decomposition is:',options:['lossy','lossless','trivial','in 5NF'],answer:0,explain:'Spurious tuples.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Information wrong.'}],
exam:[{q:'Q. Explain 5NF with an example.',marks:'5 marks',a:'<p>Fifth Normal Form, also called Project-Join Normal Form (PJNF), is the highest normal form and is based on join dependency. A relation is in 5NF if it is in 4NF, cannot be decomposed further without losing information, and every join dependency is implied by candidate keys.</p><p>Example: COMPANY_PRODUCT_SUPPLIER(COMPANY, PRODUCT, SUPPLIER) has no MVD (4NF). Splitting it into COMPANY_PRODUCT and COMPANY_SUPPLIER and joining back produces incorrect combinations; even adding PRODUCT_SUPPLIER can give wrong rows. So decomposition is allowed only when it is lossless.</p><p>Characteristics: removes join-dependency redundancy, ensures lossless joins, goes beyond MVD, rarely used in practice; a 5NF table is automatically in 4NF, BCNF, 3NF, 2NF and 1NF.</p>'}]});

const HOS={cols:['Hospital','Ward','Patient','Treatment','Doctor','Facility'],rows:[['CityCare','ICU','Ravi','Dialysis','Dr. Mehta','MRI'],['CityCare','ICU','Ravi','Dialysis','Dr. Mehta','X-Ray'],['CityCare','General','Ankit','Surgery','Dr. Rao','Blood Bank']]};
L({id:'dbms:4.2.11',source:'Introduction to DBMS, Module IV, 4.2.11 (case study)',
core:`<b>Case study: hospital information system up to 5NF.</b> Entities: hospitals, wards, patients, doctors, facilities. Each <b>hospital</b> has many <b>wards</b> and many <b>facilities</b> (MRI, X-Ray, Blood Bank); each ward has many patients; each patient may have many treatments under different doctors. These associations are <b>independent</b> but under the same hospital. <b>One big table</b> (Hospital, Ward, Patient, Treatment, Doctor, Facility) gives: <b>redundancy</b> (facility names repeat), <b>update anomaly</b> (renaming a facility needs many updates), <b>insertion anomaly</b> (new facility without a patient cannot be added), <b>deletion anomaly</b> (removing a patient may delete facility info). <b>Dependencies</b>: Hospital, Ward → Patient, Treatment, Doctor; <b>Hospital →→ Facility</b> and Hospital →→ Ward (facilities are independent of patients). <b>Decomposition</b>: <b>Hospital_Facility(Hospital, Facility)</b> and <b>Hospital_Ward(Hospital, Ward, Patient, Treatment, Doctor)</b>; joined on Hospital without loss. Result: no redundancy, no spurious tuples, full recoverability: 5NF design. <b>Unit summary</b>: FD, Armstrong's axioms, FD rules and types, normalisation and anomalies.`,
terms:[['Hospital →→ Facility','facilities independent of patients'],['Hospital_Facility','which facilities each hospital has'],['Hospital_Ward','patients, treatments, doctors per ward'],['Lossless join','join on Hospital rebuilds the data']],
analogy:{title:'the hospital notice board vs patient files',
 story:`<p>The list of facilities (MRI, X-Ray, Blood Bank) belongs on the hospital's notice board, not copied into every patient's file. Patient files hold ward, treatment and doctor. When the X-Ray room is renamed, only the notice board changes; when a patient is discharged, the facilities list is untouched.</p>`,
 map:[['Notice board','Hospital_Facility'],['Patient files','Hospital_Ward'],['Facility copied into each file','redundancy in the big table'],['Renaming X-Ray room','update in one place']],
 limit:'The book calls Hospital → Facility a functional dependency, but one hospital has several facilities, so it is really the MVD Hospital →→ Facility (as the book also says next).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Normalising a hospital database: one big table, its anomalies, and the split that fixes them.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Case study: hospital database'},
  {id:'big',kind:'box',x:480,y:130,w:820,h:56,text:'Hospital | Ward | Patient | Treatment | Doctor | Facility',size:16,fill:'#e4edf6'},
  {id:'a1',kind:'box',x:250,y:240,w:380,h:50,text:'redundancy: facility names repeat',size:14,fill:'#f8e3dc',o:0},
  {id:'a2',kind:'box',x:710,y:240,w:380,h:50,text:'update: rename a facility many times',size:14,fill:'#f8e3dc',o:0},
  {id:'a3',kind:'box',x:250,y:300,w:380,h:50,text:'insert: new facility needs a patient',size:14,fill:'#f8e3dc',o:0},
  {id:'a4',kind:'box',x:710,y:300,w:380,h:50,text:'delete: last patient takes facility too',size:14,fill:'#f8e3dc',o:0},
  {id:'dp',kind:'text',x:480,y:240,size:15,o:0,text:'Hospital →→ Facility (independent of patients) · Hospital, Ward → Patient, Treatment, Doctor'},
  {id:'t1',kind:'box',x:260,y:350,w:360,h:70,text:'Hospital_Facility',sub:'Hospital · Facility',size:16,fill:'#eaf2e6',o:0,s:.6},
  {id:'t2',kind:'box',x:700,y:350,w:480,h:70,text:'Hospital_Ward',sub:'Hospital · Ward · Patient · Treatment · Doctor',size:16,fill:'#eaf2e6',o:0,s:.6},
  {id:'ok',kind:'text',x:480,y:450,size:15,o:0,text:'joined on Hospital without loss → no redundancy, no anomalies'}
 ],
 steps:[
  {cap:'A hospital keeps everything in one table: wards, patients, treatments, doctors and facilities like MRI and X-Ray.',to:{}},
  {cap:'All four problems appear: redundancy and update, insertion and deletion anomalies.',to:{a1:{o:1,d:.1},a2:{o:1,d:.3},a3:{o:1,d:.5},a4:{o:1,d:.7}}},
  {cap:'Find the dependencies: facilities depend on the hospital, independently of patients (an MVD).',to:{a1:{o:0},a2:{o:0},a3:{o:0},a4:{o:0},dp:{o:1,d:.3}}},
  {cap:'Split into Hospital_Facility and Hospital_Ward, joined on Hospital without loss. The anomalies disappear.',
   to:{big:{o:.35},t1:{o:1,s:1,d:.2},t2:{o:1,s:1,d:.5},ok:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Try each anomaly on the big table, then on the decomposed design.',
 inputs:[{id:'op',label:'Operation',type:'select',options:['Add facility "CT Scan" (no patient yet)','Discharge Ankit (delete his row)','Rename "X-Ray" to "Digital X-Ray"'],value:1},{id:'d',label:'Design',type:'select',options:['one big table','Hospital_Facility + Hospital_Ward'],value:0}],
 compute:v=>{if(v.d===0){let rows=HOS.rows.map(r=>r.slice()),res;
   if(v.op===0)res='Insertion anomaly: Ward, Patient... would be NULL.';
   if(v.op===1){rows=rows.filter(r=>r[2]!=='Ankit');res='Deletion anomaly: Blood Bank disappeared from CityCare.';}
   if(v.op===2){rows=rows.map(r=>r[5]==='X-Ray'?r.slice(0,5).concat(['Digital X-Ray']):r);res='Update in every row that mentions X-Ray (risk of missing one).';}
   return{svg:tb(HOS.cols,rows,()=>null),outs:[['Result',res,'']],note:'Facilities are mixed with patient rows.'};}
  let F=[['CityCare','MRI'],['CityCare','X-Ray'],['CityCare','Blood Bank']],W=[['CityCare','ICU','Ravi','Dialysis','Dr. Mehta'],['CityCare','General','Ankit','Surgery','Dr. Rao']],res;
  if(v.op===0){F.push(['CityCare','CT Scan']);res='Fine: one row in Hospital_Facility.';}
  if(v.op===1){W=W.filter(r=>r[2]!=='Ankit');res='Fine: Blood Bank still listed.';}
  if(v.op===2){F[1][1]='Digital X-Ray';res='Fine: one row changed.';}
  return{svg:'<p><b>Hospital_Facility</b></p>'+tb(['Hospital','Facility'],F,()=>null)+'<p><b>Hospital_Ward</b></p>'+tb(['Hospital','Ward','Patient','Treatment','Doctor'],W,()=>null),outs:[['Result',res,'']],note:'Each fact is stored once.'};}},
example:{title:'Rebuilding with a join',
 html:`<pre>SELECT w.Hospital, w.Ward, w.Patient, w.Treatment, w.Doctor, f.Facility
FROM Hospital_Ward w JOIN Hospital_Facility f ON w.Hospital = f.Hospital;</pre><p>Because facilities are independent of patients (Hospital →→ Facility), the join pairs every ward row with every CityCare facility: 2 ward rows × 3 facilities = 6 rows. That full set is exactly what a single table would have to store to respect the MVD; the book's 3-row big table shows only some of those pairings, which is itself a sign of the anomaly.</p>`},
compare:{title:'Big table vs decomposed design',intro:'',
 items:[{label:'One table',html:'<p>Facility <mark class="d">repeated</mark> per patient; insert/delete/update anomalies.</p>',effect:'easy to read, hard to maintain.'},
  {label:'Two tables',html:'<p>Facility stored <mark class="d">once</mark> per hospital; join on Hospital when needed.</p>',effect:'no redundancy, lossless.'}],
 rule:'Separate independent multi-valued facts; join them back on the shared key.'},
quiz:[{q:'In the case study, Hospital_Facility contains:',options:['Hospital, Facility','Hospital, Ward, Patient','Patient, Doctor','Facility, Treatment'],answer:0,explain:'Book.',miss:{1:'That is part of Hospital_Ward.',2:'No.',3:'No.'},hint:'Two columns.'},
 {q:'Which dependency justifies moving Facility out?',options:['Hospital →→ Facility','Patient → Facility','Doctor → Facility','Ward → Hospital'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Independent of patients.'},
 {q:'"Removing a patient may also delete facility information" is a:',options:['deletion anomaly','insertion anomaly','update anomaly','join dependency'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Removing.'}],
exam:[{q:'Q. Explain normalisation of a hospital information system (case study).',marks:'10 marks',a:'<p>A hospital has many wards and many facilities; each ward has many patients with treatments and doctors. Storing everything in one table (Hospital, Ward, Patient, Treatment, Doctor, Facility) causes redundancy (facility names repeat), update anomaly (renaming a facility needs many updates), insertion anomaly (a facility cannot be added without a patient) and deletion anomaly (deleting a patient can remove facility data).</p><p>Dependencies: Hospital, Ward → Patient, Treatment, Doctor; Hospital →→ Facility and Hospital →→ Ward (facilities are independent of patients).</p><p>Decomposition: Hospital_Facility(Hospital, Facility) and Hospital_Ward(Hospital, Ward, Patient, Treatment, Doctor). They are joined on Hospital without loss.</p><p>Result: no redundancy, no spurious tuples, complete recoverability; the design satisfies 5NF and gives consistent data management.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:5.1.1',source:'Introduction to DBMS, Module V introduction, Unit 5.1 introduction + 5.1.1',
core:`<b>Module V, Data recovery and protection</b>: keeps data safe, consistent and reliable after hardware faults, crashes, power cuts or human error. Two objectives: <b>1. Concurrency control</b> (many transactions at once without breaking integrity) and <b>2. Recovery and security</b> (restore after failure; protect from unauthorised access). Tools: deferred/immediate update, shadow paging, system/media recovery, access control, encryption. <b>5.1</b>: concurrency control techniques (locking, time stamping, multiversion) prevent conflicts such as two users updating one record, aiming at <b>isolation</b> and <b>serialisability</b> (same result as some serial order).<br><b>5.1.1</b>: a <b>transaction</b> is a logical unit of work by one user/application; it runs <b>completely or not at all</b>. Transfer from X to Y = debit + credit = one transaction. Operations: <b>Read(x)</b> (database → memory), <b>Write(x)</b> (memory → database), <b>Commit</b> (save permanently), <b>Rollback</b> (cancel, restore). Debit: R(x) x=4000; x = x − 500 → 3500 in buffer; W(x) writes 3500. A failure before the final write → rollback. <b>Concurrency control</b> is simple for read-only work, but reads + writes need locking or timestamps. <b>Recovery</b> ensures <b>atomicity</b> using deferred update, immediate update and backups.`,
terms:[['Transaction','logical unit of work; all or nothing'],['Read(x)','copy x from database to memory'],['Write(x)','copy x from memory to database'],['Commit','make changes permanent'],['Rollback','undo the transaction'],['Concurrency control','run transactions together without conflicts'],['Serialisability','result equals some one-by-one order']],
analogy:{title:'filling a bank deposit slip',
 story:`<p>The cashier reads your balance from the ledger (Read), works out the new amount on a scratch pad (memory), then writes it in the ledger (Write) and stamps the slip (Commit). If the power fails while only the scratch pad has the new number, nothing in the ledger changed: the transaction is simply cancelled (Rollback). Two cashiers updating the same ledger page at once need a rule to take turns (concurrency control).</p>`,
 map:[['Ledger','database on disk'],['Scratch pad','memory buffer'],['Copy balance to pad','Read(x)'],['Write in ledger','Write(x)'],['Stamp','Commit'],['Cancel','Rollback'],['Taking turns at one page','concurrency control']],
 limit:'A real DBMS may write to disk before commit; the log then lets it undo, as later lessons show.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. A transaction is one unit of work: debit and credit together, or nothing at all.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'A transaction: all or nothing'},
  {id:'x',kind:'box',x:200,y:200,w:220,h:80,text:'Account X',sub:'₹5,000',size:17,fill:'#e4edf6'},
  {id:'y',kind:'box',x:760,y:200,w:220,h:80,text:'Account Y',sub:'₹2,000',size:17,fill:'#e4edf6'},
  {id:'m',kind:'flow',x0:320,y0:200,x1:640,y1:200,art:'rupee',n:2,period:1.4,arc:-.2,o:0},
  {id:'t',kind:'frame',x:480,y:340,w:560,h:100,text:'one transaction',fill:'rgba(111,143,94,.08)',stroke:'#6f8f5e',o:0},
  {id:'o1',kind:'box',x:350,y:350,w:220,h:44,text:'1 debit X ₹1,000',size:14,fill:'#ffffff',o:0},
  {id:'o2',kind:'box',x:610,y:350,w:220,h:44,text:'2 credit Y ₹1,000',size:14,fill:'#ffffff',o:0},
  {id:'zp',art:'bolt',x:610,y:290,s:.6,o:0},
  {id:'nt',kind:'text',x:480,y:450,size:15,o:0,text:''},
  {id:'cc',kind:'text',x:480,y:495,size:13,o:0,text:'Module V: concurrency control (locks, timestamps, versions) + recovery and security'}
 ],
 steps:[
  {cap:'A <b>transaction</b> is one logical unit of work. Moving ₹1,000 from X to Y needs two operations: a debit and a credit.',
   to:{t:{o:1,d:.2},o1:{o:1,d:.4},o2:{o:1,d:.6},m:{o:1,d:.9},x:{sub:'₹4,000',d:1.4},y:{sub:'₹3,000',d:1.8}}},
  {cap:'If the power fails after the debit but before the credit, ₹1,000 would vanish. That must never happen.',
   to:{m:{o:0},x:{sub:'₹4,000'},y:{sub:'₹2,000'},zp:{o:1,d:.2},o2:{fill:'#f8e3dc',d:.3},nt:{o:1,text:'half-done transfer: money lost',d:.6}}},
  {cap:'So the DBMS treats both as one unit: either both happen, or the debit is undone. Running many such transactions safely is <b>concurrency control</b>.',
   to:{zp:{o:0},o2:{fill:'#ffffff'},x:{sub:'₹5,000 (rolled back)',d:.3},nt:{text:'complete fully, or not at all'},cc:{o:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'Transfer ₹500 from X (4000) to Y (1000). Choose where the system crashes.',
 inputs:[{id:'c',label:'Crash after step',type:'select',options:['no crash','1. R(X)','2. X = X − 500','3. W(X)','4. R(Y), Y = Y + 500','5. W(Y)'],value:4}],
 compute:v=>{const steps=['R(X) → 4000','X = X − 500 → 3500 (memory)','W(X) → X = 3500 on disk','R(Y) → 1000, Y = 1500 (memory)','W(Y) → Y = 1500 on disk','COMMIT'];
  const done=v.c===0?6:v.c;const rows=steps.map((s,i)=>[i+1,s,i<done?'done':'not run']);
  const committed=v.c===0;
  return{svg:tb(['#','Operation','Status'],rows,(ri)=>ri<done?'#cfe3c8':'#f4c7c3'),outs:[['Committed?',committed?'yes':'no',''],['After recovery X, Y',committed?'3500, 1500':'4000, 1000 (rolled back)',''],['Total money',5000,'']],note:committed?'All steps finished, so the change is permanent.':'Not committed, so atomicity requires undoing everything, even if W(X) had reached the disk.'};}},
example:{title:'Transaction in SQL',
 html:`<pre>START TRANSACTION;
UPDATE Account SET balance = balance - 800 WHERE acc = 'X';
UPDATE Account SET balance = balance + 800 WHERE acc = 'Y';
COMMIT;        -- both happen
-- on error:  ROLLBACK;  -- neither happens</pre><pre>R(x);          // x = 4000
x = x - 500;   // buffer 3500
W(x);          // database 3500</pre>`},
compare:{title:'Read/Write vs Commit/Rollback',intro:'',
 items:[{label:'Read / Write',html:'<p>Move <mark class="d">one data item</mark> between disk and memory.</p>',effect:'the work itself.'},
  {label:'Commit / Rollback',html:'<p>Decide the fate of the <mark class="d">whole transaction</mark>.</p>',effect:'keep all or undo all.'}],
 rule:'Reads and writes do the work; commit or rollback makes it final or erases it.'},
quiz:[{q:'Write(x) moves x:',options:['from memory to the database','from the database to memory','to the log only','to another user'],answer:0,explain:'Book.',miss:{1:'That is Read.',2:'No.',3:'No.'},hint:'Back to disk.'},
 {q:'A transaction must:',options:['execute completely or not at all','always commit','run alone forever','skip writes'],answer:0,explain:'Book.',miss:{1:'It may roll back.',2:'No.',3:'No.'},hint:'Atomic.'},
 {q:'The goal of concurrency control is:',options:['isolation and serialisability','faster disks','more tables','encryption'],answer:0,explain:'Book 5.1.',miss:{1:'No.',2:'No.',3:'Security.'},hint:'Same as serial.'},
 {q:'Failure before the final write in a debit leads to:',options:['rollback','commit','duplicate money','a new table'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Undo.'}],
exam:[{q:'Q. What is a transaction? Explain its operations.',marks:'5 marks',a:'<p>A transaction is a logical unit of work consisting of related operations by one user or application that access or modify the database. It executes completely or not at all, maintaining integrity. Example: transferring ₹800 from X to Y involves a debit and a credit, forming one transaction.</p><p><b>Operations:</b> Read(x): reads x into memory; Write(x): writes x back to the database; Commit: saves all changes permanently; Rollback: cancels and restores the previous state.</p><p>Example: R(x) (4000); x = x − 500; W(x) (3500). If failure occurs before W(x), the transaction is rolled back. Concurrency control manages simultaneous transactions; recovery ensures atomicity.</p>'}]});

const PATHS={ok:['Active','Partially committed','Committed','Terminated'],err:['Active','Failed / Aborted','Terminated'],crash:['Active','Partially committed','Failed / Aborted','Terminated']};
L({id:'dbms:5.1.2',source:'Introduction to DBMS, Module V, 5.1.2',
core:`A transaction is a set of related operations performed as <b>one logical task</b> reflecting a real activity; fully completed or completely undone. Operations: <b>Retrieve, Insert, Delete, Update, Commit, Rollback</b>. <b>States</b>: <b>Active</b> (executing reads/writes; may abort, e.g. insufficient funds), <b>Partially committed</b> (all operations done, results not yet saved permanently), <b>Committed</b> (saved permanently), <b>Failed/Aborted</b> (error or failure; changes rolled back), <b>Terminated</b> (committed or rolled back; nothing more). <b>Transaction log (journal)</b> records: start marker, transaction identifier (user, source), record identifiers, operation type, <b>old values (undo log)</b>, <b>new values (redo log)</b>, end markers (commit/rollback). <b>Write-Ahead Logging (WAL)</b>: changes are written to the log <b>before</b> the database; after a failure the DBMS <b>rolls back</b> uncommitted transactions using old values and <b>redoes</b> committed ones not yet on disk (durability).`,
terms:[['Active','running reads/writes'],['Partially committed','last operation done, not yet saved'],['Committed','permanently saved'],['Failed/Aborted','error; changes undone'],['Terminated','finished either way'],['Undo / redo log','old values / new values'],['WAL','log first, then database']],
analogy:{title:'submitting an online exam form',
 story:`<p>While you fill the form you are <b>active</b>. After you press "Submit" but before the server confirms, you are <b>partially committed</b>. When the confirmation number appears, it is <b>committed</b>. If the payment fails, the form is <b>failed/aborted</b> and nothing is kept. Either way the session then <b>ends</b>. The portal keeps a log of every field you changed, old and new, written before the record itself.</p>`,
 map:[['Filling the form','Active'],['Pressed Submit, waiting','Partially committed'],['Confirmation number','Committed'],['Payment failed','Failed / Aborted'],['Session over','Terminated'],['Change history written first','WAL log']],
 limit:'A real form may let you retry; an aborted transaction must start again as a new transaction.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The five states a transaction moves through, and the log that lets the DBMS undo or redo it.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Transaction states'},
  {id:'s1',kind:'box',x:130,y:200,w:170,h:56,text:'Active',size:16,fill:'#e4edf6'},
  {id:'s2',kind:'box',x:380,y:130,w:200,h:56,text:'Partially committed',size:14,fill:'#ffffff'},
  {id:'s3',kind:'box',x:640,y:130,w:170,h:56,text:'Committed',size:16,fill:'#ffffff'},
  {id:'s4',kind:'box',x:380,y:290,w:200,h:56,text:'Failed / aborted',size:15,fill:'#ffffff'},
  {id:'s5',kind:'box',x:850,y:210,w:170,h:56,text:'Terminated',size:16,fill:'#ffffff'},
  {id:'tk',art:'dot',x:130,y:160,s:1},
  {id:'nt',kind:'text',x:480,y:390,size:15,text:'executing reads and writes'},
  {id:'lg',kind:'box',x:480,y:470,w:760,h:56,text:'log: start · T-id · record · op · old value (undo) · new value (redo) · commit/rollback',size:13,fill:'#fdf3d8',o:0}
 ],
 steps:[
  {cap:'A transaction starts <b>Active</b>, doing its reads and writes.',to:{}},
  {cap:'After its last operation it is <b>Partially committed</b>: done, but not yet saved permanently. Once saved it is <b>Committed</b>.',
   to:{tk:{x:380,y:95,m:.8},s1:{fill:'#ffffff'},s2:{fill:'#e4edf6',d:.5},nt:{text:'all operations done, results not yet permanent'}}},
  {cap:'Saved for good: <b>Committed</b>, then <b>Terminated</b>.',to:{tk:{x:640,y:95,m:.8},s2:{fill:'#ffffff'},s3:{fill:'#eaf2e6',d:.5},nt:{text:'changes are permanent'}}},
  {cap:'If an error occurs (say insufficient funds), it goes to <b>Failed</b>, its changes are rolled back, and it is <b>Terminated</b>.',
   to:{tk:{x:380,y:250,m:1},s3:{fill:'#ffffff'},s4:{fill:'#f8e3dc',d:.6},s5:{fill:'#f3eadb',d:1},nt:{text:'rolled back, then terminated'}}},
  {cap:'The <b>transaction log</b> records old values (for undo) and new values (for redo). With <b>write-ahead logging</b>, the log is written before the database.',to:{lg:{o:1,d:.2}}}
 ]},
tryit:{sim:'model',intro:'T1 debits ₹500 from X (4000). Choose what happens and see the states and the log.',
 inputs:[{id:'o',label:'Outcome',type:'select',options:['everything succeeds','insufficient funds while active','crash after last op, before save'],value:2}],
 compute:v=>{const p=[PATHS.ok,PATHS.err,PATHS.crash][v.o];
  const log=[['&lt;T1, start&gt;','start marker']];if(v.o!==1){log.push(['&lt;T1, X, 4000, 3500&gt;','old value (undo), new value (redo)']);}
  log.push(v.o===0?['&lt;T1, commit&gt;','end marker']:['&lt;T1, abort&gt;','end marker']);
  return{svg:'<p><b>States:</b> '+p.join(' → ')+'</p>'+tb(['Log record','Meaning'],log,()=>null),outs:[['Final X',v.o===0?3500:4000,''],['Recovery action',v.o===0?'redo if not yet on disk':v.o===1?'nothing written':'undo using old value 4000','']],note:'WAL: each log record is written before the matching change reaches the database.'};}},
example:{title:'A transaction log',
 html:`<pre>&lt;T1, start&gt;
&lt;T1, X, 4000, 3200&gt;    -- record X, old 4000, new 3200
&lt;T1, Y, 1000, 1800&gt;
&lt;T1, commit&gt;
&lt;T2, start&gt;
&lt;T2, Z, 700, 600&gt;
   *** crash ***</pre><p>Recovery: T1 has a commit marker → <b>redo</b> (write 3200 and 1800). T2 has no commit → <b>undo</b> (put Z back to 700).</p>`},
compare:{title:'Partially committed vs committed',intro:'',
 items:[{label:'Partially committed',html:'<p>All operations <mark class="d">done</mark>, results <mark class="d">not yet permanent</mark>. Can still fail.</p>',effect:'waiting to save.'},
  {label:'Committed',html:'<p>Changes <mark class="d">permanently saved</mark>. Cannot be undone by rollback.</p>',effect:'durable.'}],
 rule:'Finishing the steps is not enough; saving permanently is what commits.'},
quiz:[{q:'Which state comes right after the last operation executes?',options:['Partially committed','Committed','Terminated','Failed'],answer:0,explain:'Book.',miss:{1:'Not saved yet.',2:'Later.',3:'Only on error.'},hint:'Not yet saved.'},
 {q:'Old values in the log are used to:',options:['undo uncommitted transactions','redo committed ones','speed up reads','encrypt data'],answer:0,explain:'Undo log.',miss:{1:'New values do that.',2:'No.',3:'No.'},hint:'Undo.'},
 {q:'Write-Ahead Logging means:',options:['log is written before the database','database is written before the log','no log is kept','log is written after commit only'],answer:0,explain:'Book.',miss:{1:'Reverse.',2:'No.',3:'No.'},hint:'Ahead.'},
 {q:'Insufficient funds during a debit moves a transaction to:',options:['Failed/Aborted','Committed','Partially committed','Active again'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Error.'}],
exam:[{q:'Q. Explain transaction states with a diagram and the role of the transaction log.',marks:'10 marks',a:'<p>A transaction is a set of operations executed as one logical unit, fully or not at all.</p><p><b>States:</b> Active (executing; may abort on error) → Partially committed (all operations complete, not yet saved) → Committed (saved permanently) → Terminated. From Active or Partially committed it can go to Failed/Aborted (changes rolled back) → Terminated. [Draw: Active → Partially committed → Committed → Terminated; Active → Failed; Partially committed → Failed; Failed → Terminated.]</p><p><b>Transaction log:</b> records start marker, transaction id, record ids, operation type, old values (undo log), new values (redo log) and commit/rollback markers. With Write-Ahead Logging, changes go to the log before the database; after failure, uncommitted transactions are rolled back and committed ones not yet on disk are redone.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:5.1.3',source:'Introduction to DBMS, Module V, 5.1.3',
core:`Every transaction must follow the <b>ACID</b> properties. <b>Atomicity</b>: one indivisible unit; all operations or none; on failure the whole transaction is rolled back (debit succeeds, credit fails → debit restored). Managed by the <b>recovery subsystem</b> (rollback). <b>Consistency</b>: database moves from one <b>valid state</b> to another; no integrity constraint (FK, unique, balance rules) is broken; total money across accounts stays the same. Maintained by application logic and DBMS integrity rules. <b>Isolation</b>: transactions run independently; intermediate results of one are <b>not visible</b> to others until it completes; one waits if both modify the same data. Enforced by the <b>concurrency control subsystem</b> (locking, timestamps). <b>Durability</b>: once <b>committed</b>, changes are permanent even if the system fails immediately after; ensured by WAL or shadow paging in the <b>recovery subsystem</b>.`,
terms:[['Atomicity','all or nothing (recovery subsystem)'],['Consistency','valid state to valid state'],['Isolation','no peeking at unfinished work (concurrency control)'],['Durability','committed means permanent (recovery subsystem)'],['ACID','the four properties together']],
analogy:{title:'an exam answer sheet',
 story:`<p><b>Atomicity</b>: you submit the whole sheet or none of it, never half. <b>Consistency</b>: the sheet must follow the rules (roll number filled, one answer per question) before and after. <b>Isolation</b>: the student next to you cannot see your sheet while you are writing. <b>Durability</b>: once the invigilator collects and signs for it, a power cut cannot make your answers vanish.</p>`,
 map:[['Whole sheet or nothing','Atomicity'],['Sheet follows the rules','Consistency'],['Neighbour cannot see','Isolation'],['Signed and collected','Durability (commit)']],
 limit:'Unlike an exam, a DBMS lets many "students" work on the same data; isolation makes it look as if they took turns.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Atomicity, Consistency, Isolation and Durability, each shown on a bank transfer.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Atomicity'},
  {id:'x',kind:'box',x:220,y:180,w:240,h:80,text:'A',sub:'₹500',size:18,fill:'#e4edf6'},
  {id:'y',kind:'box',x:740,y:180,w:240,h:80,text:'B',sub:'₹200',size:18,fill:'#e4edf6'},
  {id:'m',kind:'flow',x0:350,y0:180,x1:610,y1:180,art:'rupee',n:1,period:1.4,arc:-.2},
  {id:'tot',kind:'meter',x:480,y:320,w:440,v:.7,label:'total money',text:'₹700',color:'#6f8f5e',o:0},
  {id:'nt',kind:'text',x:480,y:400,size:16,text:'debit ok, credit fails → whole transaction rolled back'},
  {id:'who',kind:'text',x:480,y:450,size:14,text:'kept by: the recovery subsystem (rollback)'},
  {id:'lk',art:'lock',x:480,y:180,s:.7,o:0},
  {id:'db',art:'db',x:480,y:200,s:1,o:0},
  {id:'zp',art:'bolt',x:600,y:150,s:.6,o:0}
 ],
 steps:[
  {cap:'<b>Atomicity</b>: all operations happen or none do. If the credit fails after the debit, the debit is undone.',to:{x:{sub:'₹500 (restored)',d:1.2}}},
  {cap:'<b>Consistency</b>: the database moves from one valid state to another. The total money stays ₹700 before and after.',
   to:{title:{text:'Consistency'},x:{sub:'₹400'},y:{sub:'₹300',d:.6},tot:{o:1,d:.3},nt:{text:'₹500 + ₹200 = ₹400 + ₹300 = ₹700'},who:{text:'kept by: application logic + integrity rules'}}},
  {cap:'<b>Isolation</b>: each transaction acts as if it is alone. Others cannot see its half-done work, and must wait if they need the same data.',
   to:{title:{text:'Isolation'},tot:{o:0},m:{o:0},lk:{o:1,d:.2},nt:{text:'intermediate values are hidden until commit'},who:{text:'kept by: concurrency control (locks, timestamps)'}}},
  {cap:'<b>Durability</b>: once committed, the change survives even if the system crashes a second later.',
   to:{title:{text:'Durability'},x:{o:0},y:{o:0},lk:{o:0},db:{o:1,d:.2},zp:{o:1,d:.6},nt:{text:'committed data is still there after the crash'},who:{text:'kept by: the recovery subsystem (logs, backups)'}}}
 ]},
tryit:{sim:'model',intro:'T1 moves ₹50 from B (200) to A (100). T2 prints A + B. Break one ACID property and see the damage.',
 inputs:[{id:'p',label:'Scenario',type:'select',options:['all ACID properties kept','no atomicity: crash after debit','no isolation: T2 reads in the middle','no durability: crash right after commit'],value:2}],
 compute:v=>{let A=100,B=200,sum=300,msg='correct';
  if(v.p===0){A=150;B=150;}
  if(v.p===1){A=100;B=150;sum=250;msg='₹50 vanished: debit kept, credit lost';}
  if(v.p===2){A=150;B=150;sum=250;msg='T2 saw B=150, A=100: printed 250';}
  if(v.p===3){A=100;B=200;msg='committed transfer lost after restart';}
  return{svg:tb(['Item','Value'],[['A',A],['B',B],['A + B (as seen)',v.p===2?250:A+B]],(ri)=>ri===2&&(v.p===1||v.p===2)?'#f4c7c3':null),outs:[['Result',msg,''],['Property broken',['none','Atomicity','Isolation','Durability'][v.p],'']],note:'Consistency (total 300) is what the other three protect.'};}},
example:{title:'ACID in one transfer',
 html:`<pre>START TRANSACTION;                                -- Atomicity starts
UPDATE Account SET bal = bal - 50 WHERE id = 'B';  -- B locked (Isolation)
UPDATE Account SET bal = bal + 50 WHERE id = 'A';
-- CHECK (bal >= 0) still true                     -- Consistency
COMMIT;                                            -- log flushed (Durability)</pre>${tb(['Property','Who guarantees it'],[['Atomicity','recovery subsystem (rollback)'],['Consistency','application logic + integrity rules'],['Isolation','concurrency control (locks, timestamps)'],['Durability','recovery subsystem (WAL, shadow paging)']],()=>null)}`},
compare:{title:'Atomicity vs Durability',intro:'Both handled by recovery.',
 items:[{label:'Atomicity',html:'<p>About <mark class="d">unfinished</mark> transactions: undo them.</p>',effect:'rollback.'},
  {label:'Durability',html:'<p>About <mark class="d">committed</mark> transactions: keep them.</p>',effect:'redo if needed.'}],
 rule:'Undo what did not commit; keep what did.'},
quiz:[{q:'Which property says intermediate results are not visible to others?',options:['Isolation','Atomicity','Durability','Consistency'],answer:0,explain:'Book.',miss:{1:'All or nothing.',2:'Permanent.',3:'Valid state.'},hint:'Separate.'},
 {q:'Which subsystem enforces isolation?',options:['concurrency control','recovery','query optimiser','security'],answer:0,explain:'Book.',miss:{1:'Atomicity/durability.',2:'No.',3:'No.'},hint:'Locks.'},
 {q:'"Total amount stays the same before and after a transfer" illustrates:',options:['Consistency','Durability','Isolation','Atomicity'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'Related, but the rule itself is consistency.'},hint:'Valid state.'},
 {q:'Committed changes survive a crash because of:',options:['Durability','Isolation','Atomicity','Normalisation'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Permanent.'}],
exam:[{q:'Q. Explain the ACID properties of transactions.',marks:'10 marks',a:'<p><b>Atomicity:</b> a transaction is one indivisible unit: all operations happen or none. If any part fails, it is rolled back (debit restored if credit fails). Managed by the recovery subsystem.</p><p><b>Consistency:</b> a transaction takes the database from one valid state to another without violating constraints (FK, unique, balance rules); e.g. total money is unchanged by a transfer. Maintained by application logic and integrity rules.</p><p><b>Isolation:</b> concurrent transactions do not see each other\'s intermediate results; one waits if both modify the same data. Enforced by concurrency control (locking, timestamps).</p><p><b>Durability:</b> once committed, changes are permanent even after a failure, using WAL or shadow paging in the recovery subsystem.</p>'}]});

function lockReq(held,req){if(!held.length)return true;if(req==='S')return held.every(h=>h==='S');return false;}
L({id:'dbms:5.1.4',source:'Introduction to DBMS, Module V, 5.1.4',
core:`A <b>lock</b> controls concurrent access to a data item: while one transaction uses it, others cannot interfere. <b>Binary lock</b>: two states, <b>locked (1)</b> / <b>unlocked (0)</b>; operations lock_item(a), unlock_item(a). Rules: lock before reading/writing; unlock only after all operations on a; cannot lock what you already hold; cannot unlock what you do not hold; only one holder at a time. Limitation: too restrictive (readers block each other). <b>Shared/Exclusive (read/write) locks</b>: <b>shared (S)</b> many readers at once; <b>exclusive (X)</b> one writer only. Operations read_lock(x), write_lock(x), unlock(x). <b>Compatibility</b>: S–S compatible; S–X, X–S, X–X not. Lock table entry: &lt;item, lock_type, number_of_readers, locking_transactions&gt;. <b>Conversion</b>: <b>upgrade</b> read → write (only if no other reader); <b>downgrade</b> write → read. <b>Protocols</b>: <b>simplistic</b> (lock before access, release after write); <b>pre-claiming</b> (request all locks first, start only when all granted, release at the end). <b>Problems</b>: T1 unlocks B before updating A → T2 sums inconsistent values. <b>Deadlock</b>: T3 holds B wants A, T4 holds A wants B. Deadlock is preferable to inconsistency: it can be resolved by rolling one back.`,
terms:[['Binary lock','locked / unlocked, one holder'],['Shared (S)','read lock, many holders'],['Exclusive (X)','write lock, one holder'],['Upgrade / downgrade','S → X / X → S'],['Pre-claiming','get all locks before starting'],['Deadlock','two transactions wait for each other forever']],
analogy:{title:'a library reference book',
 story:`<p>Many students can read the same reference book at the table together (shared lock). When the librarian wants to repair a page, nobody else may read or repair it (exclusive lock). A single-key reading room where only one person may enter, even just to read, is a binary lock. If Asha holds Book B and waits for Book A while Ravi holds A and waits for B, both wait forever: deadlock. The librarian solves it by taking one book back.</p>`,
 map:[['Reading together','shared lock'],['Repairing a page','exclusive lock'],['One-key reading room','binary lock'],['Asha and Ravi waiting','deadlock'],['Librarian takes a book back','roll back one transaction']],
 limit:'Students can talk it out; transactions cannot, so the DBMS must detect and break deadlocks.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Binary locks, then shared and exclusive locks: who can read and who can write at the same time.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Binary lock'},
  {id:'it',kind:'box',x:480,y:220,w:180,h:90,text:'item A',sub:'unlocked (0)',size:18,fill:'#ffffff'},
  {id:'lk',art:'lock',x:480,y:130,s:.7,o:0},
  {id:'t1',kind:'box',x:170,y:220,w:150,h:56,text:'T1',size:17,fill:'#e4edf6'},
  {id:'t2',kind:'box',x:790,y:160,w:150,h:56,text:'T2',size:17,fill:'#fdf3d8'},
  {id:'t3',kind:'box',x:790,y:280,w:150,h:56,text:'T3',size:17,fill:'#fdf3d8'},
  {id:'f1',kind:'flow',x0:245,y0:220,x1:390,y1:220,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'f2',kind:'flow',x0:715,y0:170,x1:570,y1:205,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'f3',kind:'flow',x0:715,y0:270,x1:570,y1:235,art:'dot',n:1,period:1,arc:0,o:0},
  {id:'w',kind:'text',x:790,y:360,size:14,o:0,text:'waiting'},
  {id:'nt',kind:'text',x:480,y:400,size:15,text:''},
  {id:'ct',kind:'box',x:480,y:470,w:520,h:50,text:'S + S ok · S + X no · X + X no',size:16,fill:'#f3eadb',o:0}
 ],
 steps:[
  {cap:'A <b>binary lock</b> has two states. T1 calls lock_item(A), so A is locked (1). No one else may touch it.',
   to:{f1:{o:1,d:.1},lk:{o:1,d:.5},it:{sub:'locked (1) by T1',fill:'#e4edf6',d:.5}}},
  {cap:'T2 and T3 only want to <b>read</b> A, but they still have to wait. Binary locks are too strict.',
   to:{f2:{o:1,d:.1},f3:{o:1,d:.2},w:{o:1,d:.5},nt:{o:1,text:'readers block each other: too restrictive'}}},
  {cap:'<b>Shared (S)</b> locks let many readers in at once: T1, T2 and T3 all read A together.',
   to:{title:{text:'Shared and exclusive locks'},it:{sub:'S lock · 3 readers',fill:'#eaf2e6'},w:{o:0},nt:{text:'read_lock(A) by T1, T2, T3'}}},
  {cap:'An <b>exclusive (X)</b> lock is for writing: only one holder. Only S with S is compatible.',
   to:{it:{sub:'X lock · T1 writing',fill:'#f8e3dc'},f2:{o:0},f3:{o:0},w:{o:1},nt:{text:'write_lock(A): T2 and T3 must wait'},ct:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Shared/exclusive lock manager for item x. Choose the locks already held and a new request.',
 inputs:[{id:'h',label:'Currently held on x',type:'select',options:['none','S by T1','S by T1 and T2','X by T1'],value:2},{id:'r',label:'New request',type:'select',options:['T3: read_lock(x)','T3: write_lock(x)','T1: upgrade S → X'],value:2}],
 compute:v=>{const held=[[],['S'],['S','S'],['X']][v.h];const holders=[[],['T1'],['T1','T2'],['T1']][v.h];let ok,why;
  if(v.r===2){if(v.h===0||v.h===3){ok=false;why=v.h===0?'T1 holds no read lock to upgrade':'T1 already holds X';}else{ok=v.h===1;why=ok?'T1 is the only reader':'T2 also holds a read lock';}}
  else{ok=lockReq(held,v.r===0?'S':'X');why=ok?'compatible':'conflicts with '+held.join(',');}
  const entry=['x',held.length?(held[0]==='X'?'write-locked':'read-locked'):'unlocked',held.filter(h=>h==='S').length,holders.join(', ')||'-'];
  return{svg:'<p><b>Lock table</b></p>'+tb(['item','lock_type','readers','transactions'],[entry],()=>null)+'<p><b>Compatibility</b></p>'+tb(['held \\ request','S','X'],[['S','yes','no'],['X','no','no']],(ri,ci)=>ci===0?null:(ri===0&&ci===1?'#cfe3c8':'#f4c7c3')),outs:[['Request',['read_lock','write_lock','upgrade'][v.r],''],['Decision',ok?'granted':'wait',''],['Reason',why,'']],note:'Only S with S is compatible.'};}},
example:{title:'The inconsistency problem',
 html:`<pre>T1 (transfer 50 B → A)          T2 (print A + B)
write_lock(B); B = B - 50;
unlock(B);            &lt;-- too early
                                read_lock(A); read A (100)
                                read_lock(B); read B (150)
                                print 250   &lt;-- wrong, should be 300
write_lock(A); A = A + 50;
unlock(A);</pre><p>Because T1 released B before finishing with A, T2 saw a half-done transfer. Two-phase locking (next lesson) prevents this.</p>`},
compare:{title:'Binary lock vs shared/exclusive locks',intro:'',
 items:[{label:'Binary',html:'<p>Two states. <mark class="d">One</mark> transaction at a time, even for reading.</p>',effect:'simple, too restrictive.'},
  {label:'Shared / Exclusive',html:'<p>Many <mark class="d">readers</mark> together (S); one <mark class="d">writer</mark> alone (X).</p>',effect:'more concurrency.'}],
 rule:'Reads can share; writes cannot.'},
quiz:[{q:'Which pair of locks is compatible?',options:['Shared + Shared','Shared + Exclusive','Exclusive + Exclusive','Exclusive + Shared'],answer:0,explain:'Matrix.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Two readers.'},
 {q:'Upgrading read_lock(x) to write_lock(x) is allowed only if:',options:['no other transaction holds a read lock on x','x is unlocked','the transaction committed','x is a key'],answer:0,explain:'Book.',miss:{1:'It already holds S.',2:'No.',3:'No.'},hint:'Others reading?'},
 {q:'In the pre-claiming protocol, a transaction:',options:['gets all needed locks before starting','locks after writing','never unlocks','uses only binary locks'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Pre.'},
 {q:'Why is deadlock preferable to inconsistency?',options:['it can be resolved by rolling back one transaction','it never happens','it speeds up queries','it needs no locks'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Fixable.'}],
exam:[{q:'Q. Explain locking and the types of locks.',marks:'10 marks',a:'<p>A lock is a mechanism associated with a data item that controls concurrent access: while one transaction uses it, others cannot interfere.</p><p><b>Binary lock:</b> locked (1) or unlocked (0); lock_item(a) and unlock_item(a). Rules: lock before access, unlock after all operations, only the holder can unlock, one holder at a time. Too restrictive for readers.</p><p><b>Shared/Exclusive lock:</b> shared (read) lock can be held by many transactions; exclusive (write) lock by one. Compatibility: only S–S is compatible. Lock table entry: &lt;item, lock_type, readers, transactions&gt;. Lock conversion: upgrade S → X if no other readers; downgrade X → S.</p><p><b>Protocols:</b> simplistic (lock before access, release after write) and pre-claiming (acquire all locks first). Problems: early unlocking causes inconsistency; conflicting lock order causes deadlock (T3 holds B wants A; T4 holds A wants B), resolved by rolling back one transaction.</p>'}]});
})();
(function(){
const tb=window.dTb;
const SEQ=[
 {n:'S(A), X(B), U(A), U(B), commit',ops:['LS A','LX B','U A','U B','C']},
 {n:'S(A), U(A), X(B), U(B), commit',ops:['LS A','U A','LX B','U B','C']},
 {n:'S(A), X(B), U(A), commit, U(B)',ops:['LS A','LX B','U A','C','U B']},
 {n:'S(A), X(B), commit, U(A), U(B)',ops:['LS A','LX B','C','U A','U B']}];
function analyse(ops){let firstU=-1,bad=false,xBefore=true,anyBefore=true;const ci=ops.indexOf('C');ops.forEach((o,i)=>{if(o[0]==='U'&&firstU<0)firstU=i;if(o[0]==='L'&&firstU>=0&&i>firstU)bad=true;if(o[0]==='U'&&i<ci){anyBefore=false;const it=o.split(' ')[1];if(ops.some(p=>p==='LX '+it))xBefore=false;}});return{tpl:!bad,firstU,strict:!bad&&xBefore,rigorous:!bad&&anyBefore};}
L({id:'dbms:5.1.5',source:'Introduction to DBMS, Module V, 5.1.5',
core:`<b>Two-phase locking (2PL)</b> makes schedules <b>serialisable</b>. Each transaction has two phases: <b>growing</b> (may acquire locks, cannot release) and <b>shrinking</b> (may release, cannot acquire). With conversion: upgrade S→X only while growing; downgrade X→S only while shrinking. Works because conflicting operations are ordered by the transactions' <b>lock points</b>. <b>Variants</b>: <b>basic 2PL</b>; <b>strict 2PL</b> (hold X locks until commit/abort: no cascading aborts, strict schedules); <b>rigorous 2PL</b> (hold all locks until commit/abort; easiest, conservative); <b>conservative (static) 2PL</b> (lock everything before starting; deadlock-free, needs read/write set in advance, less concurrency). <b>Deployment</b>: centralised (one lock manager, bottleneck), primary-copy (each item has a primary lock manager site), distributed (each site locks its own items; more messages). <b>Deadlock</b> handling: prevention with timestamps, <b>wait-die</b> (older waits, younger dies) and <b>wound-wait</b> (older wounds younger, younger waits); <b>detection</b> with a wait-for graph (cycle → abort a victim); <b>timeouts</b>. <b>Starvation</b>: fix with FIFO queues, aging, or keeping the same timestamp on restart.`,
terms:[['Growing phase','acquire only'],['Shrinking phase','release only'],['Lock point','moment of the last lock acquired'],['Strict 2PL','keep X locks until commit'],['Rigorous 2PL','keep all locks until commit'],['Conservative 2PL','all locks first; no deadlock'],['Wait-die / wound-wait','timestamp-based deadlock prevention'],['Wait-for graph','cycle = deadlock']],
analogy:{title:'borrowing lab equipment',
 story:`<p>In the practical lab you collect all the equipment you need (growing). Once you return the first item, you may not collect anything new (shrinking). Strict students keep everything they wrote on until the teacher signs their file (strict/rigorous). A careful student takes everything at the start or waits (conservative). If an older student and a younger student both want the same burette, the rule decides who waits and who restarts (wait-die / wound-wait).</p>`,
 map:[['Collecting equipment','growing phase'],['Returning items','shrinking phase'],['No new item after first return','2PL rule'],['Keep until file signed','strict / rigorous 2PL'],['Take all at start','conservative 2PL'],['Older vs younger student rule','wait-die / wound-wait']],
 limit:'Lab students can share a ruler; in 2PL only shared (read) locks can be shared.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Two-phase locking: take locks while growing, release while shrinking, never both.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Two-phase locking (2PL)'},
  {id:'ax',kind:'line',pts:[[100,400],[860,400]],v:1,color:'#8a8170'},
  {id:'tl',kind:'text',x:860,y:425,size:13,text:'time'},
  {id:'cv',kind:'line',pts:[[120,390],[250,320],[380,240],[480,170],[580,240],[710,320],[840,390]],v:0,color:'#2f6fb0',width:4},
  {id:'g',kind:'text',x:280,y:200,size:16,o:0,text:'growing: lock S(A), X(B) …'},
  {id:'sh',kind:'text',x:690,y:200,size:16,o:0,text:'shrinking: unlock A, B …'},
  {id:'lp',kind:'text',x:480,y:140,size:15,o:0,text:'lock point'},
  {id:'no',kind:'text',x:480,y:460,size:14,o:0,text:'once you release any lock, you may never take a new one'},
  {id:'v1',kind:'box',x:250,y:140,w:380,h:56,text:'strict 2PL',sub:'hold X locks until commit/abort',size:15,fill:'#e4edf6',o:0},
  {id:'v2',kind:'box',x:710,y:140,w:380,h:56,text:'rigorous 2PL',sub:'hold ALL locks until commit/abort',size:15,fill:'#e4edf6',o:0},
  {id:'v3',kind:'box',x:250,y:220,w:380,h:56,text:'conservative 2PL',sub:'lock everything first · deadlock-free',size:15,fill:'#fdf3d8',o:0},
  {id:'v4',kind:'box',x:710,y:220,w:380,h:56,text:'basic 2PL',sub:'serialisable, but cascading aborts possible',size:15,fill:'#fdf3d8',o:0}
 ],
 steps:[
  {cap:'In 2PL every transaction has two phases. In the <b>growing</b> phase it can take locks but not release any.',to:{cv:{v:.5,d:.2},g:{o:1,d:.6}}},
  {cap:'The peak is the <b>lock point</b>. In the <b>shrinking</b> phase it can release locks but never take a new one. This guarantees a serialisable schedule.',
   to:{lp:{o:1},cv:{v:1,d:.2},sh:{o:1,d:.8},no:{o:1,d:1.2}}},
  {cap:'Variants: <b>strict</b> and <b>rigorous</b> 2PL hold locks until commit (no cascading aborts); <b>conservative</b> 2PL locks everything up front and cannot deadlock.',
   to:{title:{text:'2PL variants'},cv:{o:0},g:{o:0},sh:{o:0},lp:{o:0},ax:{o:0},tl:{o:0},no:{o:0},v1:{o:1,d:.1},v2:{o:1,d:.3},v3:{o:1,d:.5},v4:{o:1,d:.7}}}
 ]},
tryit:{sim:'model',intro:'Pick a lock/unlock sequence for T1. Is it 2PL? Strict? Rigorous?',
 inputs:[{id:'s',label:'Sequence',type:'select',options:SEQ.map(s=>s.n),value:1}],
 compute:v=>{const ops=SEQ[v.s].ops;const a=analyse(ops);const phase=ops.map((o,i)=>[i+1,o.replace('LS','LOCK-S').replace('LX','LOCK-X').replace(/^U/,'UNLOCK').replace(/^C$/,'COMMIT'),a.firstU<0||i<a.firstU?'growing':'shrinking']);
  return{svg:tb(['#','Operation','Phase'],phase,(ri)=>ops[ri][0]==='L'&&a.firstU>=0&&ri>a.firstU?'#f4c7c3':(phase[ri][2]==='growing'?'#eef4e8':null)),outs:[['2PL?',a.tpl?'yes':'no: lock after an unlock',''],['Strict 2PL?',a.strict?'yes':'no',''],['Rigorous 2PL?',a.rigorous?'yes':'no','']],note:'Strict: X locks released after commit. Rigorous: every lock released after commit.'};}},
example:{title:'Deadlock prevention: wait-die vs wound-wait',
 html:`${tb(['Situation','Wait-Die','Wound-Wait'],[['Older T5 wants item held by younger T9','T5 waits','T5 wounds T9 (T9 aborts)'],['Younger T9 wants item held by older T5','T9 dies (aborts, restarts with same timestamp)','T9 waits']],()=>null)}<p>Rule of thumb: in both schemes only the <b>younger</b> transaction is ever aborted, so the oldest always makes progress (no starvation if it keeps its timestamp).</p><pre>Wait-for graph:  T1 → T2 → T1   (cycle) ⇒ deadlock, abort the younger / cheaper one.</pre>`},
compare:{title:'Basic vs strict vs rigorous vs conservative 2PL',intro:'',
 items:[{label:'Basic',html:'<p>Two phases only.</p>',effect:'serialisable; deadlocks and cascading aborts possible.'},
  {label:'Strict',html:'<p>Hold <mark class="d">X locks</mark> till commit.</p>',effect:'no cascading aborts.'},
  {label:'Rigorous',html:'<p>Hold <mark class="d">all locks</mark> till commit.</p>',effect:'simplest, strict.'},
  {label:'Conservative',html:'<p>Lock <mark class="d">everything first</mark>.</p>',effect:'deadlock-free.'}],
 rule:'Strict and rigorous fix cascading aborts; conservative fixes deadlocks.'},
quiz:[{q:'In the shrinking phase a transaction:',options:['may release locks but not acquire new ones','may acquire locks only','may do both','must commit'],answer:0,explain:'Book.',miss:{1:'Growing.',2:'That breaks 2PL.',3:'No.'},hint:'Shrink.'},
 {q:'Which variant is deadlock-free?',options:['Conservative 2PL','Basic 2PL','Strict 2PL','Rigorous 2PL'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Lock all first.'},
 {q:'In wait-die, a younger transaction requesting a lock held by an older one:',options:['dies (aborts)','waits','wounds the older','commits'],answer:0,explain:'Book.',miss:{1:'That is wound-wait.',2:'No.',3:'No.'},hint:'Younger dies.'},
 {q:'Strict 2PL prevents:',options:['cascading aborts','all deadlocks','reads','commits'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Cascading.'}],
exam:[{q:'Q. Explain two-phase locking and its variants.',marks:'10 marks',a:'<p>2PL is a locking protocol that guarantees serialisable schedules. Each transaction has a growing phase (acquire locks, no release) and a shrinking phase (release locks, no new acquire). Upgrades S→X only in growing, downgrades X→S only in shrinking. Conflicting operations are ordered by lock points, giving a serial-equivalent result.</p><p><b>Variants:</b> Basic 2PL; Strict 2PL (hold X locks until commit/abort, no cascading aborts); Rigorous 2PL (hold all locks until commit/abort); Conservative 2PL (lock all items before starting; deadlock-free but needs the read/write set in advance).</p><p><b>Deployment:</b> centralised, primary-copy, distributed.</p><p><b>Deadlocks:</b> prevention by wait-die (older waits, younger dies) and wound-wait (older aborts younger, younger waits); detection by wait-for graph cycles; timeouts. <b>Starvation</b> fixed by FIFO queues, aging or keeping timestamps on restart.</p>'}]});

L({id:'dbms:5.1.6',source:'Introduction to DBMS, Module V, 5.1.6',
core:`<b>Timestamp ordering (TO)</b>: each transaction gets a unique <b>timestamp TS(T)</b> when it starts; operations must follow timestamp order, giving a serialisable result. Each item X keeps <b>read_TS(X)</b> (largest TS that read X) and <b>write_TS(X)</b> (largest TS that wrote X). When T reads or writes X the system compares TS(T) with these and <b>allows</b>, <b>rejects (aborts T)</b> or <b>delays</b> the operation. Book rule: if TS(T) > write_TS(X), T waits until the writer of X commits or aborts (strict TO). <b>No deadlocks</b>: older transactions never wait for younger ones. <b>Thomas's write rule</b>: if T wants to write X but TS(T) &lt; write_TS(X), a newer value already exists, so T's write is <b>ignored</b> instead of aborting T; fewer rollbacks, slightly relaxes conflict serialisability. <b>Advantages</b>: no deadlocks, automatic ordering, higher concurrency. <b>Limitations</b>: starvation (repeated restarts), overhead of timestamps on every read/write, long transactions often aborted.`,
terms:[['TS(T)','start time of transaction T'],['read_TS(X)','largest TS that read X'],['write_TS(X)','largest TS that wrote X'],['Too late','an older T touching data a younger T already used'],['Thomas\'s write rule','ignore obsolete writes']],
analogy:{title:'token numbers at a hospital counter',
 story:`<p>Every patient gets a token number on arrival. The counter must serve in token order. If patient 5 arrives at the desk after patient 9 has already updated the shared record, patient 5's change would be out of order, so 5 is sent back to take a new token (abort and restart). Nobody ever waits in a circle, because order is decided by tokens, not by who grabbed the pen first. If 5 only wanted to overwrite a note that 9 has already replaced with a newer one, the clerk simply ignores 5's old note (Thomas's rule).</p>`,
 map:[['Token number','timestamp TS(T)'],['Shared record\'s last reader/writer token','read_TS / write_TS'],['Sent back for new token','abort and restart'],['Ignoring an outdated note','Thomas\'s write rule'],['No circle of waiting','no deadlock']],
 limit:'A patient sent back repeatedly could starve; real systems keep the old token or use priorities.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Timestamp ordering: every transaction gets a ticket number, and operations must follow ticket order.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Timestamp ordering'},
  {id:'t1',kind:'box',x:180,y:150,w:180,h:60,text:'T1',sub:'TS = 10',size:17,fill:'#e4edf6'},
  {id:'t2',kind:'box',x:180,y:300,w:180,h:60,text:'T2',sub:'TS = 20',size:17,fill:'#fdf3d8'},
  {id:'x',kind:'box',x:700,y:220,w:300,h:100,text:'item X',sub:'read_TS = 0 · write_TS = 0',size:18,fill:'#ffffff'},
  {id:'f',kind:'flow',x0:275,y0:300,x1:545,y1:240,art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'g',kind:'flow',x0:275,y0:150,x1:545,y1:200,art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'xx',art:'cross',x:420,y:170,s:.55,o:0},
  {id:'nt',kind:'text',x:480,y:420,size:15,text:'older transaction = smaller timestamp'},
  {id:'tw',kind:'text',x:480,y:470,size:14,o:0,text:'Thomas\'s write rule: an outdated write is ignored instead of aborting T'}
 ],
 steps:[
  {cap:'Each transaction gets a unique <b>timestamp</b> when it starts: T1 = 10 is older than T2 = 20. Every item keeps the largest read_TS and write_TS so far.',to:{}},
  {cap:'T2 (20) writes X. Now write_TS(X) = 20.',to:{f:{o:1,d:.1},x:{sub:'read_TS = 0 · write_TS = 20',d:.8}}},
  {cap:'Then old T1 (10) tries to write X. A younger transaction already wrote it, so T1 is too late: it is <b>aborted</b> and restarted with a new timestamp.',
   to:{f:{o:0},g:{o:1,d:.1},xx:{o:1,d:.8},t1:{fill:'#f8e3dc',d:.8},nt:{text:'TS(T1) = 10 < write_TS(X) = 20 → abort T1'}}},
  {cap:'Old transactions never wait for young ones, so there are <b>no deadlocks</b>. <b>Thomas\'s write rule</b> simply skips an outdated write instead of aborting.',to:{tw:{o:1,d:.3}}}
 ]},
tryit:{sim:'model',intro:'Basic timestamp ordering on item X. Set the stamps, choose an operation and transaction timestamp.',
 inputs:[{id:'r',label:'read_TS(X)',type:'select',options:['0','4','8'],value:1},{id:'w',label:'write_TS(X)',type:'select',options:['0','6','10'],value:1},{id:'op',label:'Operation',type:'select',options:['read_item(X)','write_item(X)'],value:1},{id:'t',label:'TS(T)',type:'select',options:['3','5','7','12'],value:1},{id:'th',label:'Thomas\'s write rule',type:'select',options:['off','on'],value:0}],
 compute:v=>{const R=[0,4,8][v.r],W=[0,6,10][v.w],T=[3,5,7,12][v.t];let res,why,nr=R,nw=W;
  if(v.op===0){if(T<W){res='abort T';why='TS(T) < write_TS: a younger transaction already wrote X';}else{res='allow';nr=Math.max(R,T);why='read_TS = max(read_TS, TS(T))';}}
  else{if(T<R){res='abort T';why='TS(T) < read_TS: a younger transaction already read the old X';}else if(T<W){if(v.th){res='ignore write';why='Thomas: a newer value exists, skip this obsolete write';}else{res='abort T';why='TS(T) < write_TS: a younger transaction already wrote X';}}else{res='allow';nw=T;why='write_TS = TS(T)';}}
  return{svg:tb(['','read_TS(X)','write_TS(X)'],[['before',R,W],['after',nr,nw]],(ri)=>ri===1?'#eef4e8':null),outs:[['Decision',res,''],['Why',why,'']],note:'Abort = restart with a new, larger timestamp. Nobody waits in a cycle, so no deadlock.'};}},
example:{title:'Rules in one table',
 html:`${tb(['T wants','Condition','Action'],[['read X','TS(T) < write_TS(X)','abort T'],['read X','otherwise','read; read_TS = max(read_TS, TS(T))'],['write X','TS(T) < read_TS(X)','abort T'],['write X','TS(T) < write_TS(X)','abort T (Thomas: ignore the write)'],['write X','otherwise','write; write_TS = TS(T)']],()=>null)}<p>The book describes the "wait" version (strict timestamp ordering): if TS(T) > write_TS(X), T waits until the transaction that wrote X commits or aborts, so T never reads uncommitted data. The table above is the basic rule set used in most exam answers.</p>`},
compare:{title:'Locking (2PL) vs timestamp ordering',intro:'',
 items:[{label:'2PL',html:'<p>Order decided by <mark class="d">who gets the lock first</mark>. Transactions <mark class="d">wait</mark>.</p>',effect:'deadlocks possible.'},
  {label:'Timestamp ordering',html:'<p>Order decided by <mark class="d">start time</mark>. Late transactions <mark class="d">abort</mark>.</p>',effect:'no deadlocks; starvation possible.'}],
 rule:'Locks make you wait; timestamps make you restart.'},
quiz:[{q:'write_TS(X) is:',options:['the largest timestamp of a transaction that wrote X','the time X was created','the smallest reader timestamp','the commit time'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Largest writer.'},
 {q:'Timestamp ordering does not cause deadlocks because:',options:['older transactions never wait for younger ones','it uses no rules','all transactions run serially','it locks everything'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Order.'},
 {q:'Thomas\'s write rule, when TS(T) < write_TS(X):',options:['ignores T\'s write','aborts T','waits','deletes X'],answer:0,explain:'Book.',miss:{1:'That is basic TO.',2:'No.',3:'No.'},hint:'Obsolete.'},
 {q:'A limitation of timestamp methods:',options:['starvation of repeatedly restarted transactions','deadlocks','no serialisability','needs no overhead'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Restart again and again.'}],
exam:[{q:'Q. Explain timestamp-based concurrency control and Thomas\'s write rule.',marks:'10 marks',a:'<p>Each transaction gets a unique timestamp TS(T) when it starts; operations are executed in timestamp order so the schedule is serialisable. Each item X has read_TS(X) and write_TS(X), the largest timestamps that read and wrote it.</p><p><b>Rules:</b> read: if TS(T) < write_TS(X) abort T, else read and set read_TS = max. Write: if TS(T) < read_TS(X) or TS(T) < write_TS(X) abort T, else write and set write_TS = TS(T). (Book: if TS(T) > write_TS(X), T waits until the writer commits/aborts.)</p><p><b>Thomas\'s write rule:</b> if TS(T) < write_TS(X), the write is obsolete and is ignored instead of aborting T; fewer rollbacks.</p><p><b>Advantages:</b> no deadlocks, automatic ordering, higher concurrency. <b>Limitations:</b> starvation, overhead, long transactions aborted often.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:5.1.7',source:'Introduction to DBMS, Module V, 5.1.7',
core:`<b>MVCC</b> keeps <b>multiple versions</b> of a data item instead of locking it, so readers and writers work independently. <b>Timestamps</b> come from the system clock or a logical counter; T1 starts before T2 ⇒ TS(T1) &lt; TS(T2) (T1=10, T2=20, T3=30 → order T1, T2, T3). Timestamp-based, so <b>no deadlocks</b>. <b>Advantages</b>: serialisable like 2PL; no waiting/blocking; better reads (readers never block writers). <b>Drawbacks</b>: starvation from repeated aborts; extra storage for old versions. The unit also restates <b>TO</b> (write: abort if read_TS or write_TS &gt; TS(T); read: abort if write_TS &gt; TS(T)), <b>strict TO</b> (wait until the last writer commits/aborts; no cascading rollbacks) and <b>Thomas's write rule</b>. <b>Multiversion TO</b>: each version Xi stores value, read_TS(Xi), write_TS(Xi). <b>Read</b>: use the version with the largest write_TS ≤ TS(T), set its read_TS = max; reads always succeed. <b>Write</b>: find that version; if its read_TS &gt; TS(T) abort T; else create a new version with read_TS = write_TS = TS(T). <b>Multiversion 2PL (certify locks)</b>: read, write and <b>certify</b> locks; readers read the committed version while a writer prepares a new one; at commit the writer upgrades to an exclusive certify lock, then the new version replaces the old.`,
terms:[['Version Xi','a stored copy of X with its own timestamps'],['write_TS(Xi)','TS of the transaction that created Xi'],['read_TS(Xi)','highest TS that read Xi'],['Strict TO','wait for the last writer to finish'],['Certify lock','exclusive lock taken at commit in multiversion 2PL']],
analogy:{title:'drafts of an assignment in a shared folder',
 story:`<p>Instead of locking the assignment file while someone edits it, the folder keeps every saved draft: v1 at 10:00, v2 at 10:20. A reader who joined at 10:10 reads v1, the draft that existed at their time; a reader at 10:30 reads v2. Nobody waits. But if someone who joined at 10:05 tries to save a change after a 10:10 reader already read v1, their change would rewrite history that was already seen, so it is rejected.</p>`,
 map:[['Saved drafts','versions X1, X2...'],['Joining time','transaction timestamp'],['Reading the draft of your time','largest write_TS ≤ TS(T)'],['Change rejected','abort when read_TS(Xi) > TS(T)'],['Folder space','extra storage drawback']],
 limit:'Old drafts must be cleaned up eventually, or storage keeps growing.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Multiversion concurrency control: keep old versions so readers never wait for writers.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Multiversion (MVCC)'},
  {id:'v1',kind:'box',x:300,y:200,w:220,h:80,text:'X version 1',sub:'value 50 · write_TS 10',size:15,fill:'#e4edf6'},
  {id:'v2',kind:'box',x:660,y:200,w:220,h:80,text:'X version 2',sub:'value 80 · write_TS 30',size:15,fill:'#fdf3d8',o:0},
  {id:'r',kind:'box',x:300,y:370,w:220,h:56,text:'T2 reads (TS 20)',size:15,fill:'#ffffff',o:0},
  {id:'w',kind:'box',x:660,y:370,w:220,h:56,text:'T3 writes (TS 30)',size:15,fill:'#ffffff',o:0},
  {id:'fr',kind:'flow',x0:300,y0:340,x1:300,y1:245,art:'dot',n:2,period:1,arc:0,o:0},
  {id:'fw',kind:'flow',x0:660,y0:340,x1:660,y1:245,art:'dot',n:2,period:1,arc:0,o:0},
  {id:'nt',kind:'text',x:480,y:470,size:15,o:0,text:'read: use the version with the largest write_TS ≤ TS(T)'}
 ],
 steps:[
  {cap:'Instead of locking X, MVCC keeps <b>several versions</b> of it, each stamped with who wrote it.',to:{}},
  {cap:'T3 (timestamp 30) writes X. It creates a <b>new version</b>; the old one stays.',to:{w:{o:1,d:.1},fw:{o:1,d:.3},v2:{o:1,d:.7}}},
  {cap:'T2 (timestamp 20) reads X at the same time. It gets version 1, the latest one written before 20. Readers never block writers, and there are no deadlocks.',
   to:{r:{o:1,d:.1},fr:{o:1,d:.3},v1:{fill:'#eaf2e6',d:.6},nt:{o:1,d:.9}}},
  {cap:'The cost: extra storage for old versions, and transactions that keep getting aborted can <b>starve</b>.',to:{nt:{text:'+ no waiting, better reads · − extra storage, possible starvation'}}}
 ]},
tryit:{sim:'model',intro:'Versions of X: X1 (write_TS 0, read_TS 15) and X2 (write_TS 20, read_TS 20). Choose an operation.',
 inputs:[{id:'op',label:'Operation',type:'select',options:['read_item(X)','write_item(X)'],value:1},{id:'t',label:'TS(T)',type:'select',options:['5','12','18','25'],value:1}],
 compute:v=>{const V=[{n:'X1',w:0,r:15,val:100},{n:'X2',w:20,r:20,val:150}];const T=[5,12,18,25][v.t];
  const vi=V.filter(x=>x.w<=T).sort((a,b)=>b.w-a.w)[0];let res,why,rows=V.map(x=>[x.n,x.val,x.w,x.r]);
  if(v.op===0){vi.r=Math.max(vi.r,T);res='read '+vi.n+' = '+vi.val;why='largest write_TS ≤ '+T+' is '+vi.w;rows=V.map(x=>[x.n,x.val,x.w,x.r]);}
  else{if(vi.r>T){res='abort T';why=vi.n+' was already read by a younger transaction (read_TS '+vi.r+' > '+T+')';}else{res='create X3';why='read_TS('+vi.n+') = '+vi.r+' ≤ '+T;rows.push(['X3','new',T,T]);}}
  return{svg:tb(['Version','Value','write_TS','read_TS'],rows,(ri)=>rows[ri][0]===vi.n?'#fbe9b7':(rows[ri][0]==='X3'?'#cfe3c8':null)),outs:[['Version chosen',vi.n,''],['Result',res,''],['Why',why,'']],note:'Reads never abort in multiversion TO; only writes can.'};}},
example:{title:'Multiversion 2PL with certify locks',
 html:`<pre>T1: write_lock(X)   -- creates uncommitted X(new); committed X(old) still readable
T2: read_lock(X)    -- reads X(old), not blocked
T1: certify_lock(X) -- exclusive: waits until T2 releases its read lock
T1: commit          -- X(new) becomes the committed version, X(old) removed</pre>${tb(['held \\ request','read','write','certify'],[['read','yes','yes','no'],['write','yes','no','no'],['certify','no','no','no']],()=>null)}<p>Compatibility of the three lock types: a write lock does not block readers, which is the whole point of multiversion 2PL.</p>`},
compare:{title:'Single-version TO vs multiversion TO',intro:'',
 items:[{label:'Single version',html:'<p>A late <mark class="d">read</mark> is <mark class="d">aborted</mark> if a younger transaction already wrote X.</p>',effect:'readers can be aborted.'},
  {label:'Multiversion',html:'<p>A late read simply reads the <mark class="d">older version</mark>.</p>',effect:'reads always succeed; more storage.'}],
 rule:'Keeping old versions turns aborted reads into successful reads of the past.'},
quiz:[{q:'MVCC avoids locking by:',options:['keeping multiple versions of data items','using one global lock','running transactions serially','deleting old data at once'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Versions.'},
 {q:'In multiversion TO, a read by T uses the version with:',options:['the largest write_TS ≤ TS(T)','the smallest write_TS','the newest version always','any version'],answer:0,explain:'Book.',miss:{1:'No.',2:'May be too new.',3:'No.'},hint:'Latest not after T.'},
 {q:'A drawback of MVCC is:',options:['extra storage for old versions','deadlocks','readers block writers','no timestamps'],answer:0,explain:'Book.',miss:{1:'No deadlocks.',2:'Opposite.',3:'Uses them.'},hint:'Space.'},
 {q:'In multiversion 2PL, the writer takes a ___ lock before commit.',options:['certify','shared','binary','intention'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Certify.'}],
exam:[{q:'Q. Explain multiversion concurrency control.',marks:'10 marks',a:'<p>MVCC keeps several versions of each data item so that readers and writers do not block each other. Each transaction gets a timestamp (clock or counter); being timestamp-based, MVCC has no deadlocks.</p><p><b>Multiversion timestamp ordering:</b> each version Xi stores value, read_TS(Xi) and write_TS(Xi). Read by T: choose the version with the largest write_TS ≤ TS(T), read it, set read_TS = max(read_TS, TS(T)); reads always succeed. Write by T: find that version; if read_TS(Xi) > TS(T) abort T, else create a new version with read_TS = write_TS = TS(T).</p><p><b>Multiversion 2PL:</b> read, write and certify locks; readers read the committed version while a writer prepares a new one; before commit the writer takes an exclusive certify lock; then the new version replaces the old.</p><p><b>Advantages:</b> serialisable, no blocking, better reads. <b>Drawbacks:</b> starvation, extra storage.</p>'}]});
})();
(function(){
const tb=window.dTb;
const M=['IS','IX','S','SIX','X'];
const C=[[1,1,1,1,0],[1,1,0,0,0],[1,0,1,0,0],[1,0,0,0,0],[0,0,0,0,0]];
const comp=(a,b)=>!!C[M.indexOf(a)][M.indexOf(b)];
window.dMGL=comp;
const PATH={db:[],f1:['db'],f2:['db'],p11:['db','f1'],p12:['db','f1'],r111:['db','f1','p11'],r11j:['db','f1','p11'],r211:['db','f2','p21']};
function plan(node,mode){const par=PATH[node];const im=(mode==='S'||mode==='IS')?'IS':'IX';return par.map(p=>[p,im]).concat([[node,mode]]);}
const T1=[['db','IX'],['f1','IX'],['p11','IX'],['r111','X'],['f2','IX'],['p21','IX'],['r211','X']];
L({id:'dbms:5.1.8',source:'Introduction to DBMS, Module V, 5.1.8',
core:`<b>Granularity</b> = size of the data item that is locked: field, record (row), disk block/page, file/table, or whole database. <b>Fine granularity</b> (records, fields): <b>higher concurrency</b>, but <b>more locks</b> and overhead. <b>Coarse granularity</b> (file, block): fewer locks and less overhead, but <b>less concurrency</b> (T1 locking block X that contains record B stops T2 locking another record in the same block). Few records per transaction → fine; many records → coarse. <b>Multiple granularity locking (MGL)</b> allows locks at any level of the hierarchy database → file → page → record. Problem with only S/X: an X lock on a file implicitly locks everything below, and checking lower locks one by one is slow. Solution: <b>intention locks</b>: <b>IS</b> (will take S locks lower down), <b>IX</b> (will take X locks lower down), <b>SIX</b> (S on this node + IX). <b>Compatibility</b>: IS with all but X; IX with IS, IX; S with IS, S; SIX with IS only; X with none. <b>Rules</b>: lock the root first; S/IS on a node only if parent holds IS or IX; X/IX/SIX only if parent holds IX or SIX; two-phase; unlock a node only after its children; conflicting locks never granted together. <b>Benefits</b>: right level per transaction, less overhead, flexible concurrency, serialisable.`,
terms:[['Granularity','size of a locked item'],['Fine / coarse','small items, more concurrency / big items, less overhead'],['IS','intention shared'],['IX','intention exclusive'],['SIX','shared + intention exclusive'],['Root-first rule','lock from the top of the hierarchy down']],
analogy:{title:'booking rooms in a hostel',
 story:`<p>You can book a single bed, a room, a whole floor or the entire building. Booking beds lets many students share a floor (fine), but the warden handles many bookings (overhead). Booking a whole floor is one entry but blocks everyone else on it (coarse). With MGL you hang a sign at the building gate and the floor entrance saying "someone is using a bed inside" (intention lock), so a group wanting the whole floor sees the sign at once without checking every bed.</p>`,
 map:[['Bed / room / floor / building','record / page / file / database'],['Many bed bookings','fine granularity'],['Whole floor booking','coarse granularity'],['Sign at gate and floor','IS / IX intention locks'],['Group wanting the whole floor','S or X on a file']],
 limit:'Signs only say someone is inside; the exact bed is still checked at the lowest level.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Lock granularity: lock a whole file or one record? And how intention locks help.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Granularity of locks'},
  {id:'d',kind:'box',x:480,y:100,w:220,h:44,text:'database',size:15,fill:'#e4edf6'},
  {id:'f1',kind:'box',x:300,y:180,w:200,h:44,text:'file 1',size:15,fill:'#ffffff'},
  {id:'f2',kind:'box',x:660,y:180,w:200,h:44,text:'file 2',size:15,fill:'#ffffff'},
  {id:'p1',kind:'box',x:220,y:260,w:150,h:44,text:'page 1',size:14,fill:'#ffffff'},
  {id:'p2',kind:'box',x:380,y:260,w:150,h:44,text:'page 2',size:14,fill:'#ffffff'},
  {id:'r1',kind:'box',x:160,y:340,w:110,h:40,text:'rec A',size:13,fill:'#ffffff'},
  {id:'r2',kind:'box',x:280,y:340,w:110,h:40,text:'rec B',size:13,fill:'#ffffff'},
  {id:'l1',kind:'line',pts:[[480,122],[300,158]],v:1,color:'#b8ae9c'},
  {id:'l2',kind:'line',pts:[[480,122],[660,158]],v:1,color:'#b8ae9c'},
  {id:'l3',kind:'line',pts:[[300,202],[220,238]],v:1,color:'#b8ae9c'},
  {id:'l4',kind:'line',pts:[[300,202],[380,238]],v:1,color:'#b8ae9c'},
  {id:'l5',kind:'line',pts:[[220,282],[160,320]],v:1,color:'#b8ae9c'},
  {id:'l6',kind:'line',pts:[[220,282],[280,320]],v:1,color:'#b8ae9c'},
  {id:'nt',kind:'text',x:480,y:430,size:15,text:''},
  {id:'il',kind:'box',x:720,y:320,w:380,h:110,text:'IS · IX · SIX',sub:'"I will lock something below here"',size:17,fill:'#fdf3d8',o:0}
 ],
 steps:[
  {cap:'Granularity is the size of what you lock: database, file, page, record or field. Locks form a tree.',to:{nt:{text:'database → file → page → record'}}},
  {cap:'<b>Coarse</b> lock: T1 locks page 1 just to change record A. Now T2 cannot touch record B. Few locks, little concurrency.',
   to:{p1:{fill:'#f8e3dc'},r1:{fill:'#f8e3dc'},r2:{fill:'#f8e3dc'},nt:{text:'coarse: less overhead, less concurrency'}}},
  {cap:'<b>Fine</b> lock: T1 locks only record A, and T2 can use record B. More concurrency, but many more locks to manage.',
   to:{p1:{fill:'#ffffff'},r2:{fill:'#eaf2e6'},nt:{text:'fine: more concurrency, more overhead'}}},
  {cap:'<b>Multiple granularity locking</b> uses <b>intention locks</b> on the ancestors, so the DBMS can tell at a glance whether something below is locked.',
   to:{d:{text:'database (IX)'},f1:{text:'file 1 (IX)'},p1:{text:'page 1 (IX)'},il:{o:1,d:.4},nt:{text:'IX on every ancestor, X on record A'}}}
 ]},
tryit:{sim:'model',intro:'T1 already holds the locks shown (updating r111 and r211). Choose what T2 wants; the planner adds intention locks and checks each one.',
 inputs:[{id:'n',label:'Node',type:'select',options:['db','f1','f2','p12','r11j','r111'],value:2},{id:'m',label:'Mode wanted',type:'select',options:['S (read)','X (write)'],value:0}],
 compute:v=>{const node=['db','f1','f2','p12','r11j','r111'][v.n],mode=['S','X'][v.m];const P=plan(node,mode);const held={};T1.forEach(h=>held[h[0]]=h[1]);
  const rows=P.map(p=>{const h=held[p[0]];const ok=!h||comp(h,p[1]);return[p[0],p[1],h||'-',ok?'granted':'wait'];});const first=rows.findIndex(r=>r[3]==='wait');
  return{svg:tb(['Node','T2 requests','T1 holds','Result'],rows,(ri)=>rows[ri][3]==='wait'?'#f4c7c3':'#cfe3c8'),outs:[['T2 can proceed?',first<0?'yes':'no, blocked at '+rows[first][0],'']],note:'Intention locks (IS/IX) on the path let the DBMS detect conflicts at the highest level without checking every record.'};}},
example:{title:'Compatibility table',
 html:`${tb(['held \\ requested','IS','IX','S','SIX','X'],M.map((m,i)=>[m].concat(C[i].map(x=>x?'✔':'✖'))),(ri,ci,c)=>ci===0?null:(c==='✔'?'#cfe3c8':'#f4c7c3'))}<p>Book scenario check: T1 (IX db, IX f1, IX f2, X r111, X r211) and T2 (IX db, IX f1, X p12) are compatible. T3 (IS db, S f2, S r11j) gets IS on the database, but S on f2 conflicts with T1's IX on f2, so T3 waits for T1. (To read r11j, T3 would also need IS on f1 and p11 first.)</p>`},
compare:{title:'Fine vs coarse granularity',intro:'',
 items:[{label:'Fine (record, field)',html:'<p><mark class="d">More concurrency</mark>, <mark class="d">more locks</mark> to manage.</p>',effect:'best for small transactions.'},
  {label:'Coarse (file, block, DB)',html:'<p><mark class="d">Fewer locks</mark>, <mark class="d">less concurrency</mark>.</p>',effect:'best for transactions touching many records.'}],
 rule:'Small jobs lock small; big jobs lock big. MGL lets both happen together.'},
quiz:[{q:'Which lock is compatible only with IS?',options:['SIX','IX','S','IS'],answer:0,explain:'Table.',miss:{1:'IX is compatible with IS and IX.',2:'S with IS and S.',3:'IS with four.'},hint:'Row of SIX.'},
 {q:'To lock a record in X mode, its parent must hold:',options:['IX or SIX','IS','nothing','S'],answer:0,explain:'Book rule.',miss:{1:'Only for S/IS.',2:'Root-first rule.',3:'No.'},hint:'Exclusive intention.'},
 {q:'Coarse granularity gives:',options:['fewer locks but less concurrency','more locks and more concurrency','no locks','only record locks'],answer:0,explain:'Book.',miss:{1:'That is fine.',2:'No.',3:'No.'},hint:'Big items.'},
 {q:'A node can be unlocked only if:',options:['none of its children are still locked by the same transaction','its parent is unlocked','it is the root','the transaction is new'],answer:0,explain:'Child unlocking rule.',miss:{1:'Reverse.',2:'No.',3:'No.'},hint:'Bottom-up.'}],
exam:[{q:'Q. Explain granularity of data items and multiple granularity locking.',marks:'10 marks',a:'<p><b>Granularity</b> is the size of a locked item: field, record, block/page, file, or database. Fine granularity gives higher concurrency but more locks and overhead; coarse granularity gives fewer locks but less concurrency. Few records per transaction → fine; many → coarse.</p><p><b>MGL</b> allows locks at all levels of the hierarchy (database → file → page → record). Using only S/X would force checking every lower lock, so <b>intention locks</b> are used: IS (intend S below), IX (intend X below), SIX (S here + IX below).</p><p><b>Compatibility:</b> IS–all except X; IX–IS, IX; S–IS, S; SIX–IS; X–none.</p><p><b>Rules:</b> lock the root first; S/IS only if parent in IS/IX; X/IX/SIX only if parent in IX/SIX; two-phase; unlock children before parent; never grant conflicting locks.</p><p>Example: T1 updates r111 and r211: IX on DB, f1, f2 (and pages), X on r111, r211. Benefits: performance, low overhead, flexible concurrency, serialisability.</p>'}]});
})();
(function(){
const tb=window.dTb;
// op: [t, 'R'|'W'|'C'|'A', item]
function parse(s){return s.split(/,\s*/).map(x=>{x=x.trim();if(/^C/.test(x))return[+x.slice(1),'C'];if(/^A/.test(x))return[+x.slice(1),'A'];const m=x.match(/^([RW])(\d+)\((\w)\)$/);return[+m[2],m[1],m[3]];});}
function recov(ops){let rec=true,aca=true,strict=true;const lastW={},done={},readFrom=[];
 ops.forEach((o,i)=>{const[t,k,x]=o;if(k==='C'||k==='A'){done[t]=k;return;}
  const w=lastW[x];if(w!=null&&w!==t&&!done[w]){strict=false;if(k==='R'){aca=false;readFrom.push([t,w]);}}
  if(k==='W')lastW[x]=t;});
 readFrom.forEach(p=>{const ci=ops.findIndex(o=>o[0]===p[0]&&o[1]==='C');const wi=ops.findIndex(o=>o[0]===p[1]&&o[1]==='C');if(ci>=0&&(wi<0||wi>ci))rec=false;});
 return{rec,aca:aca&&rec,strict:strict&&aca&&rec};}
function prec(ops){const E=new Set();ops.forEach((a,i)=>{if(a[1]==='C'||a[1]==='A')return;for(let j=i+1;j<ops.length;j++){const b=ops[j];if(b[1]==='C'||b[1]==='A')continue;if(a[0]!==b[0]&&a[2]===b[2]&&(a[1]==='W'||b[1]==='W'))E.add('T'+a[0]+'>T'+b[0]);}});return[...E];}
function cyc(E){const g={};E.forEach(e=>{const[a,b]=e.split('>');(g[a]=g[a]||[]).push(b);});const st={};let c=false;function d(n){st[n]=1;(g[n]||[]).forEach(m=>{if(st[m]===1)c=true;else if(!st[m])d(m);});st[n]=2;}Object.keys(g).forEach(n=>{if(!st[n])d(n);});return c;}
function topo(E,ts){const g={},ind={};ts.forEach(t=>{g[t]=[];ind[t]=0;});E.forEach(e=>{const[a,b]=e.split('>');g[a].push(b);ind[b]++;});const q=ts.filter(t=>!ind[t]),o=[];while(q.length){const n=q.shift();o.push(n);g[n].forEach(m=>{if(!--ind[m])q.push(m);});}return o;}
window.dSched={parse,recov,prec,cyc,topo};
const RS=[['Cascadeless (book)','R1(A), W1(A), C1, R2(A), C2'],['Recoverable, not cascadeless (book)','R1(A), W1(A), R2(A), A1, A2'],['Non-recoverable (book)','R1(A), W1(A), R2(A), C2, A1'],['Strict (book)','W1(A), C1, R2(A), W2(A), C2'],['Book quick test','R1(A), W2(A), C2, W1(A), W3(A), C3, C1']];
L({id:'dbms:5.1.9',source:'Introduction to DBMS, Module V, 5.1.9',
core:`A <b>schedule</b> is the timeline that interleaves operations of several transactions. <b>Serial</b>: one transaction after another, no interleaving. <b>Non-serial</b>: interleaved, for concurrency; (a) <b>serialisable</b> (equivalent to some serial order): <b>conflict serialisable</b> (turn it into serial by swapping non-conflicting operations; two operations <b>conflict</b> if they are from different transactions, on the same item, and at least one is a write) or <b>view serialisable</b> (same reads-from and same final writes; every conflict-serialisable schedule is view-serialisable, not vice versa, because of <b>blind writes</b>); (b) <b>non-serialisable</b> (may break consistency). <b>Recoverability</b>: <b>recoverable</b> (if Tj reads from Ti, Ti commits before Tj); <b>cascadeless / ACA</b> (read only committed data: no chain of rollbacks); <b>strict</b> (no read or write of an item until its last writer commits/aborts: easiest recovery); <b>non-recoverable</b> (a transaction commits after reading data from one that later aborts). <b>Strict ⊂ Cascadeless ⊂ Recoverable</b>; serial schedules satisfy all three.`,
terms:[['Schedule','interleaved order of operations'],['Conflict','different T, same item, at least one write'],['Blind write','write without reading first'],['Recoverable','reader commits after the writer it read from'],['Cascadeless','reads only committed values'],['Strict','no read/write until last writer finishes']],
analogy:{title:'copying class notes',
 story:`<p>Riya copies notes from Aman while Aman is still writing them. If Aman later tears up his page, Riya's notes are wrong too. If Riya already submitted her notebook before Aman finished, nothing can fix it (non-recoverable). If Riya waits to submit until Aman submits, she can still tear hers up too (recoverable, but a cascade). If Riya only copies from submitted notebooks, no cascade ever happens (cascadeless). If nobody even writes on the same page until its writer submits, it is strict.</p>`,
 map:[['Copying unfinished notes','dirty read'],['Riya submits first, Aman tears up','non-recoverable'],['Riya waits, then both tear up','recoverable, cascading abort'],['Copy only submitted notes','cascadeless'],['No touching a page until submitted','strict']],
 limit:'Copying is only the read case; strict also forbids overwriting someone\'s unfinished page.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Serial vs interleaved schedules, conflicts, and which schedules are safe to recover.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Serial schedule'},
  {id:'l1',kind:'text',x:90,y:170,size:16,text:'T1'},
  {id:'l2',kind:'text',x:90,y:270,size:16,text:'T2'},
  {id:'a1',kind:'box',x:180,y:170,w:100,h:44,text:'R(X)',size:14,fill:'#e4edf6'},
  {id:'a2',kind:'box',x:290,y:170,w:100,h:44,text:'W(X)',size:14,fill:'#e4edf6'},
  {id:'b1',kind:'box',x:400,y:270,w:100,h:44,text:'R(X)',size:14,fill:'#fdf3d8'},
  {id:'b2',kind:'box',x:510,y:270,w:100,h:44,text:'W(X)',size:14,fill:'#fdf3d8'},
  {id:'ax',kind:'line',pts:[[120,330],[860,330]],v:1,color:'#8a8170'},
  {id:'nt',kind:'text',x:480,y:390,size:15,text:'one after the other: always correct, but slow'},
  {id:'cf',kind:'text',x:480,y:430,size:14,o:0,text:'conflict = different transactions + same item + at least one write'},
  {id:'rc',kind:'box',x:480,y:480,w:760,h:44,text:'recoverable → cascadeless (read committed only) → strict (no read/write until commit)',size:13,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'A <b>schedule</b> is the timeline of operations from several transactions. A <b>serial</b> schedule runs T1 fully, then T2.',to:{}},
  {cap:'A <b>non-serial</b> schedule interleaves them for speed. It is <b>serialisable</b> if it gives the same result as some serial order.',
   to:{title:{text:'Interleaved schedule'},b1:{x:290,d:.2},a2:{x:400,d:.2},b2:{x:510},nt:{text:'R1(X) R2(X) W1(X) W2(X): T1\'s write is lost'}}},
  {cap:'Two operations <b>conflict</b> if they come from different transactions, touch the same item, and at least one is a write. Swapping non-conflicting ones tests <b>conflict serialisability</b>.',
   to:{a2:{fill:'#f8e3dc'},b2:{fill:'#f8e3dc'},b1:{fill:'#f8e3dc'},cf:{o:1,d:.3}}},
  {cap:'For recovery: <b>recoverable</b> (commit after the transaction you read from), <b>cascadeless</b> (read only committed data) and <b>strict</b> (wait until commit).',to:{rc:{o:1,d:.3}}}
 ]},
tryit:{sim:'model',intro:'Pick a schedule; the checker tests recoverable, cascadeless and strict. (C = commit, A = abort.)',
 inputs:[{id:'s',label:'Schedule',type:'select',options:RS.map(r=>r[0]),value:4}],
 compute:v=>{const ops=parse(RS[v.s][1]);const r=recov(ops);const ts=[...new Set(ops.map(o=>o[0]))].sort();
  const rows=ops.map(o=>ts.map(t=>t===o[0]?(o[1]==='C'?'COMMIT':o[1]==='A'?'ABORT':o[1]+'('+o[2]+')'):''));
  return{svg:tb(ts.map(t=>'T'+t),rows,()=>null),outs:[['Recoverable',r.rec?'yes':'no',''],['Cascadeless',r.aca?'yes':'no',''],['Strict',r.strict?'yes':'no','']],note:v.s===4?'Book quick test: no one reads uncommitted data, so recoverable and cascadeless; but W3(A) happens before T1 (the last writer of A) commits, so it is not strict.':'Strict ⊂ cascadeless ⊂ recoverable.'};}},
example:{title:'Answer to the book\'s quick test',
 html:`<pre>S: R1(A), W2(A), COMMIT2, W1(A), W3(A), COMMIT3, COMMIT1</pre><p><b>Recoverable:</b> yes (nobody reads another transaction's write). <b>Cascadeless:</b> yes (no dirty reads). <b>Strict:</b> <b>no</b>, because T3 writes A while T1, the last writer of A, has not yet committed. The book leaves this open ("depending on precise conflicts"); the strict rule gives a clear "no".</p>`},
compare:{title:'Recoverable vs cascadeless vs strict',intro:'',
 items:[{label:'Recoverable',html:'<p>Reader <mark class="d">commits after</mark> the writer it read from.</p>',effect:'can still cascade.'},
  {label:'Cascadeless',html:'<p>Read <mark class="d">only committed</mark> data.</p>',effect:'no cascading aborts.'},
  {label:'Strict',html:'<p>No <mark class="d">read or write</mark> until the last writer finishes.</p>',effect:'simplest recovery.'}],
 rule:'Each is stricter than the one before: strict ⊂ cascadeless ⊂ recoverable.'},
quiz:[{q:'Two operations conflict when:',options:['different transactions, same item, at least one write','same transaction, any item','different items, both reads','both are commits'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Three conditions.'},
 {q:'Which containment is correct?',options:['Strict ⊂ Cascadeless ⊂ Recoverable','Recoverable ⊂ Strict','Cascadeless ⊂ Strict','none'],answer:0,explain:'Book.',miss:{1:'Reverse.',2:'Reverse.',3:'No.'},hint:'Strict is smallest.'},
 {q:'T2 commits after reading from T1, then T1 aborts. The schedule is:',options:['non-recoverable','strict','cascadeless','serial'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Cannot undo T2.'},
 {q:'Every conflict-serialisable schedule is:',options:['view-serialisable','strict','serial','non-recoverable'],answer:0,explain:'Book.',miss:{1:'Not necessarily.',2:'No.',3:'No.'},hint:'View is wider.'}],
exam:[{q:'Q. What is a schedule? Explain its types and recoverability.',marks:'10 marks',a:'<p>A schedule is the order in which operations of concurrent transactions are interleaved.</p><p><b>Serial:</b> transactions run one after another (T1 then T2). <b>Non-serial:</b> interleaved. It is serialisable if equivalent to a serial schedule: conflict serialisable (transformable by swapping non-conflicting operations; conflict = different transactions, same item, at least one write) or view serialisable (same reads-from and final writes). Otherwise non-serialisable.</p><p><b>Recoverability:</b> Recoverable: if Tj reads from Ti, Ti commits first. Cascadeless: transactions read only committed data. Strict: no read/write of an item until its last writer commits or aborts. Non-recoverable: a transaction commits after reading from one that later aborts. Strict ⊂ Cascadeless ⊂ Recoverable.</p>'}]});

const SS=[['Serial T1 → T2','R1(X), W1(X), R1(Y), W1(Y), R2(X), W2(X), R2(Y), W2(Y)'],['Interleaved, serialisable (book)','R1(X), W1(X), R2(X), W2(X), R1(Y), W1(Y)'],['Lost update','R1(X), R2(X), W1(X), W2(X)'],['Swap of non-conflicting ops','R1(X), R2(Y), W1(X), W2(Y)'],['Cycle on two items','R1(X), W2(X), R2(Y), W1(Y)']];
L({id:'dbms:5.1.10',source:'Introduction to DBMS, Module V, 5.1.10',
core:`<b>Serialisability</b> decides whether an interleaved (non-serial) schedule is correct: it is <b>serialisable</b> if it has the same effect as some <b>serial</b> execution of the same transactions. Serial schedules are always correct but reduce concurrency; non-serial ones overlap CPU and I/O but some give wrong states (e.g. <b>lost update</b>: T1 and T2 both read X = 90 and each writes its own result, so one update is lost). Two schedules are <b>equivalent</b> if their effect on each item and the final state are the same. Tests: <b>conflict equivalence</b> (same order of every conflicting pair; conflicts: R1(X)–W2(X), W1(X)–R2(X), W1(X)–W2(X)); a schedule is <b>conflict serialisable</b> if non-conflicting swaps turn it into a serial one. <b>View serialisable</b>: each read sees the same value as in a serial schedule and the final write of each item is by the same transaction; conflict ⇒ view, not conversely (blind writes). Summary: serial → always serialisable; interleaved with serial result → conflict-serialisable; lost update → not serialisable.`,
terms:[['Serialisable','equivalent to some serial order'],['Conflict equivalent','same order of all conflicting pairs'],['Precedence graph','edge Ti → Tj for each conflict where Ti comes first'],['Cycle','not conflict serialisable'],['Lost update','one write overwrites another unseen']],
analogy:{title:'two clerks updating one stock register',
 story:`<p>Both clerks read "90 pens" at the same time. One sells 10 and writes 80; the other receives 20 and writes 110. The final register says 110: the sale was lost. Had they worked one after the other, it would say 100. A schedule is acceptable only if its result matches one of the "one after the other" orders.</p>`,
 map:[['Both read 90','R1(X), R2(X)'],['Each writes own result','W1(X), W2(X)'],['Final 110, sale lost','lost update (not serialisable)'],['One after the other gives 100','serial schedule']],
 limit:'Matching a serial result by luck is not enough; the conflict test checks the order of operations, not the numbers.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The lost-update problem, and how to test whether an interleaved schedule is serialisable.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Lost update'},
  {id:'x',kind:'box',x:480,y:130,w:200,h:64,text:'X = 90',size:20,fill:'#ffffff'},
  {id:'t1',kind:'box',x:220,y:260,w:240,h:70,text:'T1',sub:'',size:17,fill:'#e4edf6'},
  {id:'t2',kind:'box',x:740,y:260,w:240,h:70,text:'T2',sub:'',size:17,fill:'#fdf3d8'},
  {id:'nt',kind:'text',x:480,y:380,size:16,text:''},
  {id:'p1',kind:'box',x:250,y:450,w:380,h:56,text:'conflict serialisable',sub:'same order of every conflicting pair',size:15,fill:'#eaf2e6',o:0},
  {id:'p2',kind:'box',x:710,y:450,w:380,h:56,text:'view serialisable',sub:'same reads-from + same final write',size:15,fill:'#eaf2e6',o:0}
 ],
 steps:[
  {cap:'Two transactions run interleaved. Both <b>read X = 90</b> before either writes.',to:{t1:{sub:'read X = 90',d:.2},t2:{sub:'read X = 90',d:.5}}},
  {cap:'T1 subtracts 5 and writes 85. Then T2 adds 10 to its own old copy and writes 100.',
   to:{t1:{sub:'write X = 85'},x:{text:'X = 85',d:.3},t2:{sub:'write X = 100',d:.9},nt:{o:1,text:'correct answer: 90 − 5 + 10 = 95',d:1}}},
  {cap:'Final X is 100, not 95. T1\'s update is <b>lost</b>. This schedule is not serialisable.',
   to:{x:{text:'X = 100',fill:'#f8e3dc'},nt:{text:'X = 100 ≠ 95 → T1\'s update lost'}}},
  {cap:'A schedule is correct if it is equivalent to a serial one. Test with <b>conflict</b> equivalence or the weaker <b>view</b> equivalence.',to:{p1:{o:1,d:.2},p2:{o:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Pick a schedule. The checker draws the precedence graph from conflicting pairs and looks for a cycle.',
 inputs:[{id:'s',label:'Schedule',type:'select',options:SS.map(s=>s[0]),value:2}],
 compute:v=>{const D=window.dSched;const ops=D.parse(SS[v.s][1]);const E=D.prec(ops);const c=D.cyc(E);const ts=[...new Set(ops.map(o=>'T'+o[0]))];
  const rows=ops.map(o=>ts.map(t=>t==='T'+o[0]?o[1]+'('+o[2]+')':''));
  return{svg:tb(ts,rows,()=>null)+'<p><b>Edges:</b> '+(E.map(e=>e.replace('>',' → ')).join(', ')||'none')+'</p>',outs:[['Cycle?',c?'yes':'no',''],['Conflict serialisable?',c?'no':'yes',''],['Equivalent serial order',c?'-':D.topo(E,ts).join(' → '),'']],note:'Only conflicting pairs (different T, same item, one write) create edges.'};}},
example:{title:'Swapping to a serial schedule',
 html:`<pre>S:  R1(X), W1(X), R2(X), W2(X), R1(Y), W1(Y)
          swap W2(X) with R1(Y)  (different items: no conflict)
    R1(X), W1(X), R2(X), R1(Y), W2(X), W1(Y)
          swap again ...
S': R1(X), W1(X), R1(Y), W1(Y), R2(X), W2(X)   = serial T1 → T2</pre><p>Lost update with X = 90: T1 adds 10, T2 subtracts 20. Serial result 80; interleaved R1, R2, W1(100), W2(70) gives 70. T1's update is lost.</p>`},
compare:{title:'Conflict vs view serialisability',intro:'',
 items:[{label:'Conflict',html:'<p>Same order of <mark class="d">conflicting pairs</mark>; test with a precedence graph.</p>',effect:'easy to test.'},
  {label:'View',html:'<p>Same <mark class="d">reads-from</mark> and <mark class="d">final writes</mark>; allows blind writes.</p>',effect:'wider, hard to test.'}],
 rule:'Conflict serialisable ⇒ view serialisable, not the other way.'},
quiz:[{q:'Which pair is NOT a conflict?',options:['R1(X) and R2(X)','R1(X) and W2(X)','W1(X) and R2(X)','W1(X) and W2(X)'],answer:0,explain:'Two reads never conflict.',miss:{1:'Conflict.',2:'Conflict.',3:'Conflict.'},hint:'Needs a write.'},
 {q:'A precedence graph with a cycle means the schedule is:',options:['not conflict serialisable','serial','strict','always view serialisable'],answer:0,explain:'Standard test.',miss:{1:'No.',2:'No.',3:'Not always.'},hint:'No order fits.'},
 {q:'Serial schedules are:',options:['always correct but reduce concurrency','never correct','faster than all others','non-recoverable'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Key insight.'},
 {q:'The lost update problem happens when:',options:['one transaction overwrites another\'s write','a read sees committed data','transactions run serially','there is no write'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Overwrite.'}],
exam:[{q:'Q. Explain serialisability and conflict serialisability.',marks:'10 marks',a:'<p>A schedule is serialisable if its effect is equivalent to some serial execution of the same transactions. Serial schedules are always correct but slow; non-serial schedules give concurrency but some are wrong (e.g. lost update).</p><p>Two schedules are equivalent if their effect on every item and the final state are identical. Two tests: conflict and view equivalence.</p><p><b>Conflict serialisability:</b> operations conflict if they belong to different transactions, access the same item and at least one writes (R1(X)–W2(X), W1(X)–R2(X), W1(X)–W2(X)). A schedule is conflict serialisable if swapping non-conflicting operations turns it into a serial one; equivalently its precedence graph has no cycle.</p><p><b>View serialisability:</b> each read reads the same value and each item\'s final write is by the same transaction as in a serial schedule. Every conflict-serialisable schedule is view serialisable, not vice versa (blind writes).</p>'}]});
})();
(function(){
const tb=window.dTb;
// transactions for timeline: [name,start,commit|null]
const TX=[['T1',5,25],['T2',35,70],['T3',20,60],['T4',30,null],['T5',75,null]];
function timeline(cp,crash,mode){const W=640,H=40+TX.length*34;let s=`<svg viewBox="0 0 ${W} ${H+20}" width="100%" style="max-width:${W}px;font-family:inherit">`;
 const x=t=>60+t*5.4;
 s+=`<line x1="${x(cp)}" y1="10" x2="${x(cp)}" y2="${H}" stroke="#4a6fa5" stroke-width="2" stroke-dasharray="6 4"/><text x="${x(cp)-30}" y="${H+15}" font-size="12" fill="#4a6fa5">checkpoint</text>`;
 s+=`<line x1="${x(crash)}" y1="10" x2="${x(crash)}" y2="${H}" stroke="#c0392b" stroke-width="3"/><text x="${x(crash)-15}" y="${H+15}" font-size="12" fill="#c0392b">crash</text>`;
 TX.forEach((t,i)=>{const y=30+i*34;if(t[1]>crash)return;const end=t[2]!=null&&t[2]<=crash?t[2]:crash;const act=actionFor(t,cp,crash,mode);const col=act==='redo'?'#7fb069':act==='undo'?'#e07a5f':act==='ignore'?'#e0b05f':'#bbb';
  s+=`<text x="10" y="${y+5}" font-size="13" font-weight="bold">${t[0]}</text><rect x="${x(t[1])}" y="${y-8}" width="${x(end)-x(t[1])}" height="16" rx="4" fill="${col}" stroke="#2b2b2b"/>`;
  if(t[2]!=null&&t[2]<=crash)s+=`<circle cx="${x(t[2])}" cy="${y}" r="5" fill="#2b2b2b"/>`;
  s+=`<text x="${Math.min(x(end)+8,W-60)}" y="${y+5}" font-size="12">${act}</text>`;});
 return s+'</svg>';}
function actionFor(t,cp,crash,mode){if(t[1]>crash)return'not started';const committed=t[2]!=null&&t[2]<=crash;if(committed&&t[2]<=cp)return'none';if(committed)return'redo';return mode==='deferred'?'ignore':'undo';}
window.dTimeline=timeline;
L({id:'dbms:5.2.1',source:'Introduction to DBMS, Module V, Unit 5.2 introduction + 5.2.1',
core:`<b>5.2 overview.</b> <b>Recovery</b> restores a correct state after a failure (ensures durability, the D of ACID). Failures: <b>transaction</b> (invalid input, deadlock, logic), <b>system</b> (crash, RAM contents lost), <b>media</b> (disk crash, permanent loss). Techniques: backup and restore, log-based recovery, checkpointing, shadow paging. <b>Security</b>: authentication (passwords, biometrics), authorisation (GRANT/REVOKE), encryption (AES, SSL/TLS), auditing and monitoring, hardening (remove default accounts, patch, secure configuration).<br><b>5.2.1 Recovery concepts</b>: the DBA plans for failures; recovery depends on the failure type, components affected and extent of loss (sometimes just a restart). <b>Failure classes</b>: transaction failure (logical errors; system errors such as deadlock), system crash (power, hardware, OS), disk/media failure (bad sectors, head crash). <b>Storage</b>: <b>volatile</b> (RAM, cache: fast, lost on crash) vs <b>non-volatile</b> (disk, tape, flash, battery-backed RAM: survives). Recovery must keep <b>atomicity</b>: finish or roll back every incomplete transaction, using <b>log-based recovery</b> or <b>shadow paging</b>. Log records &lt;Tn, start&gt;, &lt;Tn, X, V1, V2&gt;, &lt;Tn, commit&gt; on stable storage. <b>Deferred</b> modification (update DB only after commit) vs <b>immediate</b> (update during the transaction, log first). <b>Checkpoint</b>: a snapshot that limits how far back recovery must read. After a crash the recovery manager reads the log <b>backward to the last checkpoint</b>, builds an <b>undo list</b> (started, not committed) and a <b>redo list</b> (committed), undoes the first and redoes the second.`,
terms:[['Transaction failure','one transaction aborts'],['System failure','crash; RAM lost, disk safe'],['Media failure','disk itself damaged'],['Volatile / non-volatile','lost / kept on crash'],['Checkpoint','point that limits recovery work'],['Undo list / redo list','uncommitted / committed since checkpoint']],
analogy:{title:'a shop that loses power',
 story:`<p>The shopkeeper writes every sale in a diary before updating the cash book (the log). At closing time each evening he balances the cash book and draws a line (checkpoint). When the power fails at 3 pm, he does not re-check sales from last year: he starts from yesterday's line. Sales the customer fully paid for are copied into the cash book again if missing (redo); half-done sales where the customer walked away are cancelled (undo).</p>`,
 map:[['Diary written first','log on stable storage'],['Cash book','database'],['Evening line','checkpoint'],['Fully paid sales','redo list'],['Walked-away sales','undo list'],['Diary burned in a fire','media failure: need a backup']],
 limit:'If the diary itself is lost (disk failure), you need a backup copy kept elsewhere.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Three kinds of failure, three kinds of storage, and what recovery must do.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'What can fail?'},
  {id:'f1',kind:'box',x:180,y:170,w:260,h:90,text:'Transaction failure',sub:'bad input, deadlock, logic error',size:15,fill:'#fdf3d8',o:0},
  {id:'f2',kind:'box',x:480,y:170,w:260,h:90,text:'System crash',sub:'power, hardware, OS · RAM lost',size:15,fill:'#f8e3dc',o:0},
  {id:'f3',kind:'box',x:780,y:170,w:260,h:90,text:'Media failure',sub:'disk head crash, bad sectors',size:15,fill:'#f8e3dc',o:0},
  {id:'b',art:'bolt',x:480,y:90,s:.6,o:0},
  {id:'s1',kind:'box',x:180,y:330,w:260,h:70,text:'Volatile',sub:'RAM, cache: lost on crash',size:15,fill:'#ffffff',o:0},
  {id:'s2',kind:'box',x:480,y:330,w:260,h:70,text:'Non-volatile',sub:'disk: survives a crash',size:15,fill:'#ffffff',o:0},
  {id:'s3',kind:'box',x:780,y:330,w:260,h:70,text:'Stable',sub:'copies in several places',size:15,fill:'#ffffff',o:0},
  {id:'nt',kind:'text',x:480,y:440,size:15,o:0,text:'recovery = undo the incomplete, redo the committed → durability (the D in ACID)'},
  {id:'sc',kind:'text',x:480,y:485,size:13,o:0,text:'security side: authentication · authorisation (GRANT/REVOKE) · encryption · auditing · hardening'}
 ],
 steps:[
  {cap:'<b>Recovery</b> brings the database back to a correct state after a failure. First, what can fail?',to:{f1:{o:1,d:.2},f2:{o:1,d:.4},f3:{o:1,d:.6},b:{o:1,d:.8}}},
  {cap:'It depends on the storage. <b>Volatile</b> memory loses everything on a crash, <b>non-volatile</b> disk keeps it, and <b>stable</b> storage keeps copies in several places.',
   to:{s1:{o:1,d:.2},s2:{o:1,d:.4},s3:{o:1,d:.6}}},
  {cap:'Recovery undoes transactions that did not finish and redoes those that committed, which keeps <b>durability</b>. Security protects the same data from misuse.',
   to:{nt:{o:1,d:.2},sc:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'Move the checkpoint and the crash. Each transaction is classified for recovery (immediate update).',
 inputs:[{id:'cp',label:'Checkpoint at time',type:'select',options:['15','30','50'],value:1},{id:'cr',label:'Crash at time',type:'select',options:['65','80'],value:1}],
 compute:v=>{const cp=[15,30,50][v.cp],cr=[65,80][v.cr];const L=TX.filter(t=>t[1]<=cr);const redo=L.filter(t=>actionFor(t,cp,cr,'imm')==='redo').map(t=>t[0]),undo=L.filter(t=>actionFor(t,cp,cr,'imm')==='undo').map(t=>t[0]),none=L.filter(t=>actionFor(t,cp,cr,'imm')==='none').map(t=>t[0]);
  return{svg:timeline(cp,cr,'imm'),outs:[['Redo',redo.join(', ')||'none',''],['Undo',undo.join(', ')||'none',''],['Nothing to do',none.join(', ')||'none','']],note:'Committed before the checkpoint: already on disk. Committed after: redo. Not committed: undo.'};}},
example:{title:'Reading a log',
 html:`<pre>&lt;T1, start&gt;
&lt;T1, A, 100, 150&gt;
&lt;T1, commit&gt;
&lt;checkpoint&gt;
&lt;T2, start&gt;
&lt;T2, B, 200, 180&gt;
&lt;T3, start&gt;
&lt;T3, C, 50, 70&gt;
&lt;T2, commit&gt;
   *** crash ***</pre>${tb(['Transaction','Status at crash','Action'],[['T1','committed before checkpoint','nothing'],['T2','committed after checkpoint','redo: B = 180'],['T3','no commit','undo: C = 50']],()=>null)}`},
compare:{title:'System failure vs media failure',intro:'',
 items:[{label:'System failure',html:'<p><mark class="d">RAM lost</mark>, disk and log survive.</p>',effect:'recover from the log (undo/redo).'},
  {label:'Media failure',html:'<p><mark class="d">Disk damaged</mark>; data on it lost.</p>',effect:'restore a backup, then replay logs.'}],
 rule:'Log fixes crashes; backups fix broken disks.'},
quiz:[{q:'Which storage loses data on a crash?',options:['volatile (RAM, cache)','hard disk','magnetic tape','battery-backed RAM'],answer:0,explain:'Book.',miss:{1:'Non-volatile.',2:'Non-volatile.',3:'Non-volatile.'},hint:'Volatile.'},
 {q:'The recovery manager reads the log:',options:['backward from the end to the last checkpoint','forward from the very beginning','only the first line','randomly'],answer:0,explain:'Book.',miss:{1:'Checkpoints avoid this.',2:'No.',3:'No.'},hint:'Backward.'},
 {q:'A transaction with a start record but no commit goes to the:',options:['undo list','redo list','checkpoint','backup'],answer:0,explain:'Book.',miss:{1:'Committed ones.',2:'No.',3:'No.'},hint:'Not committed.'},
 {q:'A disk head crash is a:',options:['media failure','transaction failure','logical error','deadlock'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Storage.'}],
exam:[{q:'Q. Explain failure classification and log-based recovery with checkpoints.',marks:'10 marks',a:'<p><b>Failures:</b> (1) Transaction failure: logical errors or system errors such as deadlock abort a transaction. (2) System crash: power failure, hardware or OS crash; volatile memory is lost. (3) Disk/media failure: bad sectors, head crash; permanent loss.</p><p><b>Storage:</b> volatile (RAM, cache; fast, lost on crash) and non-volatile (disk, tape, flash; survives).</p><p><b>Log-based recovery:</b> the log on stable storage records &lt;T, start&gt;, &lt;T, X, old, new&gt;, &lt;T, commit&gt;. Deferred modification updates the DB after commit; immediate modification updates it during the transaction after logging.</p><p><b>Checkpoints</b> limit how far back recovery reads. After a crash the recovery manager reads the log backward to the last checkpoint, makes an undo list (started, not committed) and a redo list (committed), undoes the first and redoes the second, restoring a consistent database.</p>'}]});

L({id:'dbms:5.2.2',source:'Introduction to DBMS, Module V, 5.2.2',
core:`<b>Deferred update</b>: all database updates are <b>delayed until commit</b>; changes are written only to the log first, then applied after commit. Therefore an uncommitted transaction has <b>no effect</b> on the database and recovery needs <b>redo only, no undo</b> (NO-UNDO/REDO). The section repeats the failure types and crash recovery from 5.2.1. Log/disk table: start, read, write are not written to disk yet; at <b>commit</b> the log is written and changes go to the buffer, then disk; a <b>checkpoint</b> writes committed changes to disk. <b>Single-user</b>: keep a committed list and an active list; on recovery <b>redo</b> all writes of committed transactions in log order and <b>ignore</b> uncommitted ones. Redo sets X = new_value and must be <b>idempotent</b> (repeating it gives the same result), so a crash during recovery just repeats recovery. Example: crash during T2 → redo write_item(T1, D, 20), discard T2. <b>Multi-user</b>: use 2PL with locks held until commit (strict schedules). Redo committed transactions <b>after the last checkpoint</b>; those committed <b>before</b> it need nothing; uncommitted ones are ignored and resubmitted. Scenario: checkpoint t1 (T1 committed; T3, T4 running), crash t2 (T2, T3 committed; T4, T5 not) → no redo T1, redo T2 and T3, ignore T4 and T5. <b>Advantages</b>: atomicity (no trace of incomplete work), simpler recovery (redo only), works well with checkpoints.`,
terms:[['Deferred update','write DB only after commit'],['NO-UNDO/REDO','recovery needs only redo'],['Idempotent','doing it twice = doing it once'],['Committed list','redo these (after checkpoint)'],['Active list','ignore; resubmit later']],
analogy:{title:'writing an essay in rough first',
 story:`<p>You write the whole essay in your rough notebook (log) and copy it into the fair notebook (database) only after the teacher approves it (commit). If the bell rings halfway, the fair notebook is untouched: nothing to erase. After the break you simply recopy any approved essays that were not finished copying (redo). Copying the same approved essay twice gives the same page (idempotent).</p>`,
 map:[['Rough notebook','log'],['Fair notebook','database'],['Teacher approves','commit'],['Bell rings halfway','crash'],['Nothing to erase','no undo'],['Recopy approved essays','redo']],
 limit:'Holding all changes until commit needs buffer space; long transactions can be a problem.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Deferred update: nothing touches the database until commit, so recovery only needs redo.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Deferred update (NO-UNDO / REDO)'},
  {id:'lg',kind:'frame',x:250,y:240,w:340,h:260,text:'log',fill:'#fdf3d8',stroke:'#c9a227'},
  {id:'g1',kind:'text',x:250,y:170,size:14,text:'start T1'},
  {id:'g2',kind:'text',x:250,y:205,size:14,o:0,text:'write T1, D, 20'},
  {id:'g3',kind:'text',x:250,y:240,size:14,o:0,text:'commit T1'},
  {id:'g4',kind:'text',x:250,y:275,size:14,o:0,text:'start T2 · write T2, B, 10'},
  {id:'db',art:'db',x:720,y:220,s:1.1,label:'database: D = 5',ly:62},
  {id:'f',kind:'flow',x0:420,y0:220,x1:660,y1:220,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'zp',art:'bolt',x:500,y:330,s:.7,o:0},
  {id:'nt',kind:'text',x:480,y:420,size:15,text:'updates wait in the log until commit'},
  {id:'rd',kind:'text',x:480,y:465,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'With <b>deferred update</b>, a transaction\'s changes go only to the <b>log</b> while it runs. The database is not touched.',to:{g2:{o:1,d:.3}}},
  {cap:'At <b>commit</b>, the logged changes are applied to the database: D becomes 20.',
   to:{g3:{o:1,d:.1},f:{o:1,d:.4},db:{label:'database: D = 20',d:1}}},
  {cap:'T2 starts and logs a write, then the system <b>crashes</b> before T2 commits. T2 never touched the database, so there is nothing to undo.',
   to:{f:{o:0},g4:{o:1,d:.1},zp:{o:1,d:.6},nt:{text:'uncommitted T2 has no effect on the database'}}},
  {cap:'Recovery only <b>redoes</b> committed transactions (T1) in log order and ignores T2. Redo is <b>idempotent</b>: repeating it gives the same result.',
   to:{zp:{o:0},g4:{color:'#bbb'},g2:{color:'#2f6fb0'},nt:{text:'redo write_item(T1, D, 20) · ignore T2'},rd:{o:1,text:'NO-UNDO / REDO',d:.4}}}
 ]},
tryit:{sim:'model',intro:'Deferred update recovery for the book scenario. Move checkpoint and crash.',
 inputs:[{id:'cp',label:'Checkpoint at time',type:'select',options:['15','30','50'],value:1},{id:'cr',label:'Crash at time',type:'select',options:['65','80'],value:1}],
 compute:v=>{const cp=[15,30,50][v.cp],cr=[65,80][v.cr];const L=TX.filter(t=>t[1]<=cr);const g=a=>L.filter(t=>actionFor(t,cp,cr,'deferred')===a).map(t=>t[0]).join(', ')||'none';
  return{svg:timeline(cp,cr,'deferred'),outs:[['Redo',g('redo'),''],['Ignore (resubmit)',g('ignore'),''],['No action',g('none'),''],['Undo needed','never','']],note:'Uncommitted transactions never wrote to the database, so they are ignored rather than undone.'};}},
example:{title:'Single-user example',
 html:`<pre>&lt;T1, start&gt;
&lt;T1, D, 20&gt;        -- deferred log stores only the new value
&lt;T1, commit&gt;
&lt;T2, start&gt;
&lt;T2, B, 12&gt;
   *** crash ***</pre><p>Recovery: redo write_item(T1, D, 20) → D = 20. T2 has no commit: discard its log records; B was never changed in the database. Running this recovery twice gives the same database (idempotent).</p>${tb(['Action','Log to disk','DB buffer','DB on disk'],[['start / read / write','no','-','-'],['commit','yes','yes','yes (maybe later)'],['checkpoint','yes','-','yes for committed']],()=>null)}`},
compare:{title:'Deferred vs immediate update',intro:'',
 items:[{label:'Deferred',html:'<p>DB changed <mark class="d">only after commit</mark>.</p>',effect:'recovery: redo only.'},
  {label:'Immediate',html:'<p>DB may change <mark class="d">before commit</mark> (log first).</p>',effect:'recovery: undo + redo.'}],
 rule:'If uncommitted work never reaches the disk, there is nothing to undo.'},
quiz:[{q:'Deferred update recovery needs:',options:['redo only','undo only','undo and redo','nothing ever'],answer:0,explain:'Book.',miss:{1:'No.',2:'That is immediate (UNDO/REDO).',3:'Committed work may need redo.'},hint:'No undo.'},
 {q:'A redo operation must be idempotent, meaning:',options:['repeating it gives the same result','it runs only once','it undoes changes','it needs a lock'],answer:0,explain:'Book.',miss:{1:'It may run many times.',2:'No.',3:'No.'},hint:'Same result.'},
 {q:'Transactions committed before the last checkpoint:',options:['need no redo','must be redone','must be undone','are resubmitted'],answer:0,explain:'Book.',miss:{1:'Already on disk.',2:'No.',3:'No.'},hint:'Safe already.'},
 {q:'In the book scenario, which are ignored?',options:['T4 and T5','T2 and T3','T1','all'],answer:0,explain:'Uncommitted.',miss:{1:'Redo.',2:'Nothing.',3:'No.'},hint:'Not committed.'}],
exam:[{q:'Q. Explain recovery based on deferred update.',marks:'10 marks',a:'<p>In deferred update, a transaction\'s changes are recorded only in the log and applied to the database after it commits. An uncommitted transaction therefore leaves no trace, so recovery needs only redo (NO-UNDO/REDO).</p><p><b>Single-user:</b> keep committed and active lists. On recovery, redo all write_item operations of committed transactions in log order (set X = new value) and ignore uncommitted ones. Redo is idempotent, so recovery can be repeated after another crash.</p><p><b>Multi-user:</b> strict 2PL (locks held until commit). Redo committed transactions after the last checkpoint; those committed before it need no redo; uncommitted ones are ignored and resubmitted. Example: checkpoint at t1 (T1 committed), crash at t2 (T2, T3 committed; T4, T5 active): no action T1, redo T2, T3, ignore T4, T5.</p><p><b>Advantages:</b> atomicity, simple redo-only recovery, works well with checkpoints.</p>'}]});

L({id:'dbms:5.2.3',source:'Introduction to DBMS, Module V, 5.2.3',
core:`<b>Immediate update</b>: changes may be applied to the database <b>before commit</b>, but each change is first <b>force-written to the log</b> (write-ahead). Recovery needs <b>undo</b> (reverse uncommitted updates) and <b>redo</b> (reapply committed updates). <b>Procedure</b>: write start_transaction(T); for each update write write_item(T, x, old_value, new_value); write the log to disk; then update the buffer; flush to disk when convenient; at commit write commit(T) and force-write the log. <b>Categories</b>: <b>UNDO/NO-REDO</b> (all updates reach disk before commit, so only undo) and <b>UNDO/REDO</b> (commit may happen before updates reach disk; most flexible and complex). Undo is needed for transactions with a start but no commit; redo for those with a commit. <b>Single-user</b>: undo the active transaction's writes, redo committed ones in log order. <b>Undo</b> sets x = old_value, applied in <b>reverse</b> log order; <b>redo</b> sets x = new_value in <b>forward</b> order. <b>Multi-user</b>: strict 2PL (no reading/writing uncommitted data; strict schedules; deadlocks possible); undo uncommitted in reverse order, redo committed in log order.`,
terms:[['Immediate update','DB changed before commit, log first'],['UNDO/NO-REDO','updates on disk before commit'],['UNDO/REDO','commit may precede disk writes'],['Undo','x = old value, reverse order'],['Redo','x = new value, forward order']],
analogy:{title:'writing directly in the fair notebook in pencil',
 story:`<p>You write straight into the fair notebook, but before every change you jot "page 4: was 'cat', now 'dog'" in a side diary. If the teacher rejects the work, you use the diary to put back every old word, starting from the latest change (undo, backward). If the teacher approved it but some pages got wet before ink dried, you rewrite the new words from the diary in order (redo, forward).</p>`,
 map:[['Writing directly in fair notebook','update before commit'],['Side diary first','write-ahead log'],['"was / now"','old_value / new_value'],['Put back old words, latest first','undo in reverse'],['Rewrite approved words in order','redo forward']],
 limit:'The diary entry must be written before the notebook change, or the old word is lost forever.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Immediate update: changes reach the database before commit, so recovery needs both undo and redo.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Immediate update (UNDO / REDO)'},
  {id:'lg',kind:'frame',x:250,y:240,w:360,h:260,text:'log (written first)',fill:'#fdf3d8',stroke:'#c9a227'},
  {id:'g1',kind:'text',x:250,y:175,size:14,text:'start T1'},
  {id:'g2',kind:'text',x:250,y:210,size:14,o:0,text:'write T1, X, old 50, new 70'},
  {id:'g3',kind:'text',x:250,y:245,size:14,o:0,text:'commit T1'},
  {id:'g4',kind:'text',x:250,y:280,size:14,o:0,text:'write T2, Y, old 30, new 90'},
  {id:'db',art:'db',x:740,y:200,s:1.1,label:'X = 50 · Y = 30',ly:62},
  {id:'f',kind:'flow',x0:440,y0:210,x1:680,y1:210,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'zp',art:'bolt',x:560,y:330,s:.7,o:0},
  {id:'nt',kind:'text',x:480,y:420,size:15,text:'write-ahead: log first, then the database'},
  {id:'rd',kind:'text',x:480,y:465,size:14,o:0,text:''}
 ],
 steps:[
  {cap:'With <b>immediate update</b>, changes can reach the database <b>before commit</b>. Each change is first written to the log with its old and new value.',
   to:{g2:{o:1,d:.2},f:{o:1,d:.5},db:{label:'X = 70 · Y = 30',d:1}}},
  {cap:'T1 commits. T2 starts and writes Y = 90 straight to the database.',to:{g3:{o:1,d:.1},g4:{o:1,d:.4},db:{label:'X = 70 · Y = 90',d:.9}}},
  {cap:'The system <b>crashes</b> before T2 commits. The database now holds a value from an unfinished transaction.',to:{f:{o:0},zp:{o:1,d:.2},nt:{text:'Y = 90 came from uncommitted T2'}}},
  {cap:'Recovery <b>undoes</b> T2 using the old value (in reverse log order) and <b>redoes</b> T1 using the new value.',
   to:{zp:{o:0},db:{label:'X = 70 · Y = 30',d:.5},g4:{color:'#c0563f'},g2:{color:'#2f6fb0'},nt:{text:'undo T2: Y = 30 · redo T1: X = 70'},rd:{o:1,text:'UNDO / REDO (or UNDO / NO-REDO if all writes reach disk before commit)',d:.6}}}
 ]},
tryit:{sim:'model',intro:'Immediate update. The log is fixed; choose where the crash happens and see what recovery does.',
 inputs:[{id:'c',label:'Crash after log line',type:'select',options:['3','5','6','7'],value:2},{id:'k',label:'Algorithm',type:'select',options:['UNDO/REDO','UNDO/NO-REDO'],value:0}],
 compute:v=>{const LOG=[['T1','start'],['T1','A',100,150],['T2','start'],['T2','B',200,180],['T1','commit'],['T2','C',50,70],['T2','commit']];const n=[3,5,6,7][v.c];const seen=LOG.slice(0,n);
  const com=new Set(seen.filter(l=>l[1]==='commit').map(l=>l[0]));const und=[],red=[];
  for(let i=seen.length-1;i>=0;i--){const l=seen[i];if(l.length===4&&!com.has(l[0]))und.push(l[0]+': '+l[1]+' = '+l[2]);}
  seen.forEach(l=>{if(l.length===4&&com.has(l[0]))red.push(l[0]+': '+l[1]+' = '+l[3]);});
  const rows=LOG.map((l,i)=>[i+1,'&lt;'+l.join(', ')+'&gt;',i<n?'':'(not written)']);
  return{svg:tb(['#','Log record',''],rows,(ri)=>ri>=n?'#eee':(LOG[ri].length===4?(com.has(LOG[ri][0])?'#cfe3c8':'#f4c7c3'):null)),outs:[['Undo (reverse order)',und.join('; ')||'none',''],['Redo (log order)',v.k===1?'not needed: committed updates are already on disk':(red.join('; ')||'none'),'']],note:'Red = uncommitted (undo), green = committed (redo).'};}},
example:{title:'Undo and redo rules',
 html:`<pre>write_item(T, x, old_value, new_value)

UNDO: x := old_value   -- go from the last log record to the first
REDO: x := new_value   -- go from the first log record to the last</pre>${tb(['Log has','Undo?','Redo?'],[['start_transaction(T) but no commit(T)','yes','no'],['commit(T)','no','yes (UNDO/REDO only)']],()=>null)}<p>The book's table lists "start_transaction: undo yes" and "commit: redo yes"; it means the transaction status shown in the log, as above.</p>`},
compare:{title:'UNDO/NO-REDO vs UNDO/REDO',intro:'Both are immediate update.',
 items:[{label:'UNDO/NO-REDO',html:'<p>All updates <mark class="d">reach disk before commit</mark>.</p>',effect:'only undo needed.'},
  {label:'UNDO/REDO',html:'<p>Commit may happen <mark class="d">before</mark> updates reach disk.</p>',effect:'undo + redo; more flexible.'}],
 rule:'If commits wait for disk writes, no redo is needed.'},
quiz:[{q:'Undo operations are applied in:',options:['reverse log order','forward log order','random order','alphabetical order'],answer:0,explain:'Book.',miss:{1:'That is redo.',2:'No.',3:'No.'},hint:'Last first.'},
 {q:'In immediate update, a log record must be written:',options:['before the database is changed','after commit only','never','after the database is changed'],answer:0,explain:'Book: force-write the log first.',miss:{1:'No.',2:'No.',3:'Old value would be lost.'},hint:'Write-ahead.'},
 {q:'Which scheme needs only undo?',options:['UNDO/NO-REDO','UNDO/REDO','deferred update','NO-UNDO/REDO'],answer:0,explain:'Book.',miss:{1:'Both.',2:'Redo only.',3:'Redo only.'},hint:'Name.'},
 {q:'Strict 2PL in immediate update ensures:',options:['no transaction reads/writes uncommitted data','no deadlocks','no logs are needed','no commits'],answer:0,explain:'Book.',miss:{1:'Deadlocks may occur.',2:'No.',3:'No.'},hint:'Strict schedules.'}],
exam:[{q:'Q. Explain recovery based on immediate update.',marks:'10 marks',a:'<p>In immediate update, a transaction\'s changes may be written to the database before it commits, but every change is first force-written to the log as write_item(T, x, old, new) (write-ahead logging). Recovery must undo uncommitted and redo committed updates.</p><p><b>Procedure:</b> log start_transaction(T); for each update log old and new values, write the log to disk, then update the buffer/disk; at commit log commit(T) and force the log.</p><p><b>Categories:</b> UNDO/NO-REDO (all updates on disk before commit; only undo) and UNDO/REDO (commit may precede disk writes; undo + redo).</p><p><b>Recovery:</b> keep committed and active lists. Undo active transactions\' writes in reverse log order (x = old value); redo committed transactions\' writes in log order (x = new value). In multi-user systems strict 2PL keeps schedules strict.</p>'}]});
})();
(function(){
const tb=window.dTb;
L({id:'dbms:5.2.4',source:'Introduction to DBMS, Module V, 5.2.4',
core:`<b>Shadow paging</b>: the database is <b>not modified in place</b>. Pages to be changed are copied to new disk blocks; updates go to the copies while the original (<b>shadow</b>) stays unchanged. At commit the modified version <b>atomically</b> replaces the original; a crash before that leaves the shadow intact. <b>Pages</b>: data is divided into fixed-size pages (often 4 KB) mapped to disk blocks by a <b>page table (directory)</b>; logical pages need not be contiguous. <b>Single-user</b>: two tables, <b>shadow page table (SPT)</b> (stable state, unchanged during the transaction) and <b>current page table (CPT)</b> (updates). Both start pointing to the same blocks; a write puts the new page in a new block and changes only the CPT entry (Page A: SPT → block 1 old, CPT → block 5 new). <b>Failure</b>: discard CPT and its pages, reinstate SPT. <b>Commit</b>: discard SPT, CPT becomes the new shadow. No undo or redo: <b>NO-UNDO/NO-REDO</b>. <b>Advantages</b>: simple recovery (switch tables), consistency, efficient for single/low-concurrency use. <b>Limitations</b>: storage overhead, <b>fragmentation</b>, large page tables written at every commit, <b>garbage collection</b> of old pages, poor for multi-user (needs logs and checkpoints too).`,
terms:[['Shadow page table','points to the last committed pages'],['Current page table','points to pages being changed'],['Page','fixed-size unit, e.g. 4 KB'],['NO-UNDO/NO-REDO','recovery just switches tables'],['Garbage collection','freeing old pages after commit'],['Fragmentation','related pages scattered on disk']],
analogy:{title:'editing a photocopy of your project report',
 story:`<p>Instead of writing on your only project report, you photocopy the pages you want to change and edit the copies. Your file index still lists the original pages (shadow table); a sticky-note index lists the edited copies (current table). If the guide rejects your edits, you throw away the copies and the sticky note. If the guide approves, the sticky note becomes the real index and the old pages go to recycling.</p>`,
 map:[['Original pages','shadow pages'],['Photocopies being edited','new blocks'],['File index','shadow page table'],['Sticky-note index','current page table'],['Guide approves','commit: CPT becomes shadow'],['Old pages to recycling','garbage collection']],
 limit:'Photocopies take space and end up in random folders; the same happens on disk (overhead, fragmentation).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Shadow paging: write changes to new pages and swap the page table at commit.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Shadow paging'},
  {id:'sp',kind:'box',x:160,y:170,w:200,h:60,text:'shadow table',sub:'page A → block 1',size:15,fill:'#e4edf6'},
  {id:'cp',kind:'box',x:160,y:330,w:200,h:60,text:'current table',sub:'page A → block 1',size:15,fill:'#fdf3d8'},
  {id:'b1',kind:'box',x:620,y:170,w:200,h:60,text:'block 1',sub:'old page A',size:15,fill:'#ffffff'},
  {id:'b5',kind:'box',x:620,y:330,w:200,h:60,text:'block 5',sub:'new page A',size:15,fill:'#eaf2e6',o:0},
  {id:'l1',kind:'line',pts:[[260,170],[520,170]],v:1,color:'#2f6fb0'},
  {id:'l2',kind:'line',pts:[[260,330],[520,180]],v:1,color:'#c9a227'},
  {id:'l3',kind:'line',pts:[[260,330],[520,330]],v:0,color:'#c9a227'},
  {id:'nt',kind:'text',x:480,y:440,size:15,text:'both tables start pointing at the same blocks'},
  {id:'rd',kind:'text',x:480,y:485,size:14,o:0,text:'NO-UNDO / NO-REDO · cost: copying pages, scattered data, garbage collection'}
 ],
 steps:[
  {cap:'The database is split into pages. Two page tables start identical: the <b>shadow</b> table and the <b>current</b> table.',to:{}},
  {cap:'When a transaction writes page A, the new page goes to a <b>new block</b> (5). Only the current table is changed; the shadow still points at the old block.',
   to:{b5:{o:1,d:.2},l2:{o:0,d:.4},l3:{v:1,d:.6},cp:{sub:'page A → block 5',d:.8},nt:{text:'original page A is untouched'}}},
  {cap:'If it <b>fails</b>: throw away the current table and keep the shadow. Nothing to undo.',
   to:{cp:{fill:'#f8e3dc'},b5:{o:.3},l3:{o:.3},nt:{text:'failure → discard current table, shadow is still correct'}}},
  {cap:'If it <b>commits</b>: the current table atomically becomes the new shadow. Nothing to redo.',
   to:{cp:{fill:'#fdf3d8'},b5:{o:1},l3:{o:1},sp:{sub:'page A → block 5',fill:'#eaf2e6',d:.3},l1:{o:.2,d:.3},nt:{text:'commit → current table becomes the shadow'},rd:{o:1,d:.7}}}
 ]},
tryit:{sim:'model',intro:'Pages A, B, C are in blocks 1, 2, 3. Choose which pages the transaction updates and how it ends.',
 inputs:[{id:'w',label:'Pages written',type:'select',options:['A','A and C','B, B again','none'],value:1},{id:'e',label:'Ending',type:'select',options:['still running','crash','commit'],value:0}],
 compute:v=>{const wr=[['A'],['A','C'],['B'],[]][v.w];let next=5;const spt={A:1,B:2,C:3},cpt={A:1,B:2,C:3};wr.forEach(p=>{cpt[p]=next++;});
  const rows=['A','B','C'].map(p=>[p,spt[p],cpt[p]]);let active,free;
  if(v.e===0){active='CPT for the transaction, SPT is the safe copy';free='none yet';}
  if(v.e===1){active='SPT (reinstated)';free='new blocks '+(wr.length?wr.map(p=>cpt[p]).join(', '):'none');}
  if(v.e===2){active='CPT (now the new shadow)';free='old blocks '+(wr.length?wr.map(p=>spt[p]).join(', '):'none');}
  return{svg:tb(['Page','Shadow PT → block','Current PT → block'],rows,(ri,ci)=>ci===2&&rows[ri][1]!==rows[ri][2]?'#cfe3c8':null),outs:[['Active page table',active,''],['Blocks to free',free,''],['Undo / redo needed','no','']],note:'Writing B twice reuses its one new block in the current table: only the latest copy matters.'};}},
example:{title:'Book page table example',
 html:`${tb(['Page table','Page','Data location'],[['Shadow page table','Page A','Disk block 1 (old copy)'],['Current page table','Page A','Disk block 5 (new copy)']],()=>null)}<pre>commit:   write CPT to disk; switch the "current directory" pointer
          (one atomic disk write) → CPT is the new shadow; free block 1
failure:  ignore CPT and block 5 → SPT is still the database</pre>`},
compare:{title:'Shadow paging vs log-based recovery',intro:'',
 items:[{label:'Shadow paging',html:'<p>Keeps <mark class="d">old pages</mark>; recovery = <mark class="d">switch tables</mark>.</p>',effect:'no undo/redo; space and fragmentation cost.'},
  {label:'Log-based',html:'<p>Keeps <mark class="d">old/new values in a log</mark>; recovery = <mark class="d">undo/redo</mark>.</p>',effect:'scales to many users.'}],
 rule:'Shadow paging copies pages; logging records changes.'},
quiz:[{q:'Shadow paging is classified as:',options:['NO-UNDO/NO-REDO','UNDO/REDO','UNDO/NO-REDO','NO-UNDO/REDO'],answer:0,explain:'Book.',miss:{1:'Immediate update.',2:'Immediate update.',3:'Deferred update.'},hint:'Just switch.'},
 {q:'During a transaction, the shadow page table:',options:['stays unchanged','points to new blocks','is deleted','is written after each update'],answer:0,explain:'Book.',miss:{1:'That is CPT.',2:'Only at commit.',3:'No.'},hint:'Stable state.'},
 {q:'On commit:',options:['the current page table becomes the new shadow','the shadow overwrites current pages','all pages are copied back','the log is replayed'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No log needed.'},hint:'Switch.'},
 {q:'A limitation of shadow paging is:',options:['data fragmentation','needs undo','needs redo','no consistency'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'It keeps consistency.'},hint:'Scattered pages.'}],
exam:[{q:'Q. Explain shadow paging with its advantages and limitations.',marks:'10 marks',a:'<p>Shadow paging is a recovery scheme in which the database is not modified in place. The database is divided into pages mapped to disk blocks by a page table. Two tables are kept: the shadow page table (SPT), which represents the last consistent state and is not changed during the transaction, and the current page table (CPT), used by the transaction.</p><p>Initially both point to the same blocks. When a page is written, the new version is stored in a new block and only the CPT entry is changed (Page A: SPT → block 1, CPT → block 5).</p><p><b>Failure:</b> discard CPT and new pages; SPT is reinstated. <b>Commit:</b> CPT atomically becomes the new shadow. No undo or redo is needed (NO-UNDO/NO-REDO).</p><p><b>Advantages:</b> simple recovery, consistency, good for single-user systems. <b>Limitations:</b> storage overhead, fragmentation, large page tables written at commit, garbage collection, poor for multi-user systems.</p>'}]});

L({id:'dbms:5.2.5',source:'Introduction to DBMS, Module V, 5.2.5',
core:`<b>System (crash) recovery</b> starts when the database fails during transaction execution. It <b>rolls back incomplete</b> transactions and <b>completes committed</b> ones whose updates were still in memory, returning the database to a consistent, usable state. <b>Need</b>: after a failure some transactions are partly done; some committed updates are in memory but not on disk → undo the first, redo the second. <b>Causes</b>: power failure, hardware failure (memory, disk, CPU, network), operating system failure. <b>Mechanism</b>: roll back uncommitted, redo committed, restart the database (automatic or manual). Book illustration: units of work 1–4 all partially done → all rolled back. <b>Automatic restart</b> (auto_restart ON, the default in DB2, Oracle, SQL Server style systems) vs <b>manual</b>: <code>RESTART DATABASE</code>; if the crash happened while disk I/O was suspended: <code>RESTART DATABASE WRITE RESUME</code>. <b>Types</b>: <b>member crash recovery</b> (one member of a cluster recovers from its own log; others keep working) and <b>group crash recovery</b> (several members fail; log streams of all members are used; whole database unavailable). <b>Roll-forward integration</b>: if an error hits one table space during crash recovery, it is taken offline and the rest recover; if the system catalogue is in that table space it must be repaired first. <b>pureScale</b>: an error in member/group recovery fails the whole recovery; users may connect during recovery but tables/indexes being rolled back stay locked.`,
terms:[['Crash recovery','undo incomplete, redo committed-in-memory'],['auto_restart','recovery starts by itself'],['RESTART DATABASE','manual recovery command'],['WRITE RESUME','for crashes during suspended I/O'],['Member / group recovery','one node / whole cluster'],['Table space','storage area of the database']],
analogy:{title:'a power cut in the exam hall',
 story:`<p>When the lights go out, the invigilator must sort the sheets: answers already collected and signed but not yet filed are filed (redo); half-written sheets that were never submitted are cancelled (rollback). In a big exam centre with several halls, if only one hall loses power, that hall sorts its own sheets while the others continue (member recovery); if the whole centre fails, everything stops until all halls are sorted (group recovery).</p>`,
 map:[['Collected but not filed','committed, still in memory → redo'],['Half-written sheets','incomplete → rollback'],['Invigilator acts automatically','auto_restart ON'],['Principal must announce restart','RESTART DATABASE'],['One hall / whole centre','member / group crash recovery']],
 limit:'An exam hall can wait for daylight; a database must be back quickly, so recovery is automatic by default.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Crash recovery: roll back the unfinished, redo the committed, restart.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'System (crash) recovery'},
  {id:'ax',kind:'line',pts:[[100,380],[860,380]],v:1,color:'#8a8170'},
  {id:'cr',kind:'line',pts:[[640,110],[640,390]],v:1,color:'#c0563f'},
  {id:'crt',kind:'text',x:640,y:95,size:14,text:'crash'},
  {id:'t1',kind:'box',x:300,y:150,w:300,h:40,text:'T1 · committed',size:14,fill:'#eaf2e6'},
  {id:'t2',kind:'box',x:470,y:210,w:340,h:40,text:'T2 · still running',size:14,fill:'#fdf3d8'},
  {id:'t3',kind:'box',x:420,y:270,w:300,h:40,text:'T3 · committed (still in memory)',size:13,fill:'#eaf2e6'},
  {id:'t4',kind:'box',x:560,y:330,w:200,h:40,text:'T4 · running',size:14,fill:'#fdf3d8'},
  {id:'nt',kind:'text',x:480,y:430,size:15,text:'power, hardware or OS failure mid-work'},
  {id:'rs',kind:'text',x:480,y:475,size:14,o:0,text:'auto_restart ON (default) or manual: RESTART DATABASE'}
 ],
 steps:[
  {cap:'A <b>system crash</b> (power, hardware or OS failure) hits while transactions are running. Memory contents are lost.',to:{}},
  {cap:'Unfinished transactions (T2, T4) are <b>rolled back</b>.',to:{t2:{fill:'#f8e3dc',text:'T2 · rolled back'},t4:{fill:'#f8e3dc',text:'T4 · rolled back',d:.3},nt:{text:'undo the incomplete work'}}},
  {cap:'Committed transactions whose changes were still in memory (T3) are <b>redone</b>, so their work is not lost.',to:{t3:{text:'T3 · redone',fill:'#e4edf6'},nt:{text:'redo committed work that never reached disk'}}},
  {cap:'Then the database restarts, automatically by default or with RESTART DATABASE, in a consistent state.',to:{rs:{o:1,d:.3},nt:{text:'consistent and usable again'}}}
 ]},
tryit:{sim:'model',intro:'Set the situation at the crash and the restart setting.',
 inputs:[{id:'u3',label:'Unit of work 3',type:'select',options:['partially done','committed, pages on disk','committed, pages in memory'],value:2},{id:'ar',label:'auto_restart',type:'select',options:['ON','OFF'],value:1},{id:'io',label:'Disk I/O suspended at crash?',type:'select',options:['no','yes'],value:0}],
 compute:v=>{const st=['partially done','partially done',['partially done','committed, pages on disk','committed, pages in memory'][v.u3],'partially done'];
  const act=st.map(s=>s==='partially done'?'rollback':s.includes('memory')?'redo':'nothing');
  const cmd=v.ar===0?'(automatic, no command)':(v.io?'RESTART DATABASE WRITE RESUME':'RESTART DATABASE');
  return{svg:tb(['Unit of work','Status before crash','Action after recovery'],st.map((s,i)=>[i+1,s,act[i]]),(ri)=>act[ri]==='rollback'?'#f4c7c3':act[ri]==='redo'?'#cfe3c8':null),outs:[['How recovery starts',cmd,'']],note:'The book\'s illustration has all four units partially done, so all are rolled back.'};}},
example:{title:'Commands and cluster cases',
 html:`<pre>-- auto_restart OFF
RESTART DATABASE
-- crash happened while I/O was suspended
RESTART DATABASE WRITE RESUME</pre>${tb(['Type','When','Availability'],[['Member crash recovery','one member of a cluster fails','other members keep working'],['Group crash recovery','several members fail together','whole database unavailable']],()=>null)}<p>If one table space hits an error during recovery, it goes offline and the rest recover; the system catalogue's table space must be fixed first.</p>`},
compare:{title:'Rollback vs redo in crash recovery',intro:'',
 items:[{label:'Rollback',html:'<p>For <mark class="d">incomplete</mark> transactions.</p>',effect:'their changes disappear.'},
  {label:'Redo',html:'<p>For <mark class="d">committed</mark> transactions whose pages were only in memory.</p>',effect:'their changes reach disk.'}],
 rule:'Uncommitted out, committed in.'},
quiz:[{q:'After a crash, committed updates that were only in memory are:',options:['redone','rolled back','ignored','deleted'],answer:0,explain:'Book.',miss:{1:'They committed.',2:'Durability needs them.',3:'No.'},hint:'Complete them.'},
 {q:'If auto_restart is OFF, the administrator issues:',options:['RESTART DATABASE','COMMIT','ROLLBACK ALL','DROP DATABASE'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Restart.'},
 {q:'During group crash recovery the database is:',options:['unavailable','fully available','read-only for all','deleted'],answer:0,explain:'Book.',miss:{1:'That is member recovery.',2:'No.',3:'No.'},hint:'Whole cluster.'},
 {q:'Which is NOT a cause of system failure listed in the book?',options:['a SELECT query','power failure','hardware failure','OS failure'],answer:0,explain:'Book list.',miss:{1:'Listed.',2:'Listed.',3:'Listed.'},hint:'Normal operation.'}],
exam:[{q:'Q. Explain system (crash) recovery.',marks:'5 marks',a:'<p>System recovery starts when the database fails during transaction execution, due to power failure, hardware failure or OS failure. Some transactions are incomplete and some committed updates are only in memory.</p><p><b>Mechanism:</b> roll back uncommitted transactions, redo committed transactions whose updates were not yet on disk, and restart the database. Restart is automatic when auto_restart is ON, otherwise manual with RESTART DATABASE (RESTART DATABASE WRITE RESUME if I/O was suspended).</p><p><b>Types:</b> member crash recovery (one cluster member recovers from its log; others continue) and group crash recovery (all members\' logs used; database unavailable). With roll-forward support, a failing table space is taken offline while others recover.</p>'}]});
})();
(function(){
const tb=window.dTb;
const EV=[['12:00','full backup','backup'],['12:40','T1 adds order 101','ok'],['13:50','T2 updates prices','ok'],['15:30','T3 deletes ALL customers (mistake)','bad'],['15:45','T4 adds order 102','ok'],['16:00','disk head crash','crash']];
L({id:'dbms:5.2.6',source:'Introduction to DBMS, Module V, 5.2.6',
core:`<b>Media recovery</b> restores a database after a <b>media failure</b>: the DBMS cannot read/write the storage (disk, SSD), usually from physical damage, e.g. a <b>disk head crash</b> that loses all data files. Datafiles, redo logs and control files all live on disk, so all are at risk. <b>Causes</b>: physical damage, I/O errors, accidental deletion/corruption of files, hardware faults (controller, power). Damaged files must be repaired or replaced before reopening. <b>Objective</b>: restore files from a <b>backup</b>, <b>reapply</b> changes from <b>redo logs</b> (online and archived), reach a consistent state: committed work up to the failure is present, incomplete work ignored. <b>Files needed</b>: <b>control file</b> (structure), <b>data files</b> (from backup), <b>redo logs</b>: online (recent) and archived (older, since the last backup). <b>Types</b>: <b>complete recovery</b> (restore backup + apply all logs → state just before failure; disk crash 4:00 PM, backup 12:00 PM → apply logs to 4:00 PM; no data lost) and <b>point-in-time recovery (PITR)</b> (apply logs only up to a chosen earlier time, e.g. 3:25 PM before a wrong transaction at 3:30 PM; later changes discarded). <b>Oracle RMAN</b> (Recovery Manager) automates both.`,
terms:[['Media failure','storage cannot be read/written'],['Backup','copy of data files at a past time'],['Online / archived redo logs','recent / older change records'],['Control file','database structure information'],['Complete recovery','backup + all logs'],['PITR','backup + logs up to a chosen time'],['RMAN','Oracle\'s recovery tool']],
analogy:{title:'rebuilding a lost class register',
 story:`<p>The class register is soaked in a flood (media failure). The teacher has a photocopy from Monday (backup) and a diary of every change since (redo logs). Copying Monday's register and replaying every diary entry gives today's register (complete recovery). If someone wrongly struck off all students on Wednesday at 3:30, the teacher replays the diary only up to 3:25 (point-in-time recovery) and redoes later correct entries by hand.</p>`,
 map:[['Flooded register','media failure'],['Monday photocopy','backup'],['Diary of changes','redo logs'],['Replay everything','complete recovery'],['Stop at 3:25','point-in-time recovery'],['Register index','control file']],
 limit:'Replay is only as good as the diary: if the archived logs are lost too, changes since the backup are gone.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Media recovery after a disk crash: restore the backup, then replay the redo logs.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Media recovery'},
  {id:'dk',art:'db',x:480,y:200,s:1.2,label:'data files on disk',ly:62},
  {id:'x',art:'cross',x:480,y:190,s:.8,o:0},
  {id:'bk',kind:'box',x:180,y:340,w:240,h:70,text:'backup',sub:'Sunday night',size:16,fill:'#e4edf6',o:0},
  {id:'ar',kind:'box',x:480,y:340,w:240,h:70,text:'archived redo logs',sub:'Mon – Wed',size:15,fill:'#fdf3d8',o:0},
  {id:'on',kind:'box',x:780,y:340,w:240,h:70,text:'online redo logs',sub:'Thursday until crash',size:15,fill:'#fdf3d8',o:0},
  {id:'f1',kind:'flow',x0:200,y0:300,x1:430,y1:230,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f2',kind:'flow',x0:480,y0:300,x1:480,y1:250,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'f3',kind:'flow',x0:760,y0:300,x1:530,y1:230,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'nt',kind:'text',x:480,y:440,size:15,text:''},
  {id:'ty',kind:'text',x:480,y:485,size:14,o:0,text:'complete recovery: all logs → just before failure · incomplete (point-in-time): stop earlier'}
 ],
 steps:[
  {cap:'A <b>media failure</b>, such as a disk head crash, destroys the data files. A restart cannot fix that.',to:{x:{o:1,d:.3},nt:{text:'files cannot be read or written'}}},
  {cap:'Step 1: <b>restore</b> the data files from the last backup.',to:{x:{o:0},bk:{o:1,d:.1},f1:{o:1,d:.4},nt:{text:'database is back, but only as of Sunday'}}},
  {cap:'Step 2: <b>replay</b> the archived and online redo logs to reapply every committed change since the backup. Incomplete work is ignored.',
   to:{ar:{o:1,d:.1},f2:{o:1,d:.4},on:{o:1,d:.7},f3:{o:1,d:1},nt:{text:'committed work up to the failure is back'},ty:{o:1,d:1.4}}}
 ]},
tryit:{sim:'model',intro:'Backup at 12:00, crash at 16:00, and a bad transaction at 15:30. Choose the recovery type.',
 inputs:[{id:'t',label:'Recovery',type:'select',options:['complete (to 16:00)','point-in-time to 15:25','point-in-time to 13:00','restore backup only'],value:1}],
 compute:v=>{const lim=['16:00','15:25','13:00','12:00'][v.t];const rows=EV.map(e=>{let s;if(e[2]==='backup')s='restored';else if(e[2]==='crash')s='-';else s=e[0]<=lim?'reapplied':'discarded';return[e[0],e[1],s];});
  const keptBad=rows[3][2]==='reapplied';const lostGood=rows.filter((r,i)=>EV[i][2]==='ok'&&r[2]==='discarded').map(r=>r[1]);
  return{svg:tb(['Time','Event','After recovery'],rows,(ri)=>rows[ri][2]==='reapplied'?(EV[ri][2]==='bad'?'#f4c7c3':'#cfe3c8'):rows[ri][2]==='discarded'?'#eee':null),outs:[['Customers deleted by mistake?',keptBad?'yes, still deleted':'no, customers safe',''],['Good work lost',lostGood.join('; ')||'none','']],note:'PITR undoes a mistake but also loses good work done after the target time (re-enter it by hand).'};}},
example:{title:'Book examples',
 html:`${tb(['Type','Backup used','Logs applied','Result'],[['Complete','12:00 PM','all, to 4:00 PM','state at failure, no loss'],['Point-in-time','12:00 PM','up to 3:25 PM','state at 3:25, wrong 3:30 change gone']],()=>null)}<pre>RMAN&gt; RESTORE DATABASE;
RMAN&gt; RECOVER DATABASE;                         -- complete
RMAN&gt; RECOVER DATABASE UNTIL TIME '15:25:00';   -- point in time (idea)</pre>`},
compare:{title:'Complete recovery vs point-in-time recovery',intro:'',
 items:[{label:'Complete',html:'<p>Apply <mark class="d">all</mark> redo logs.</p>',effect:'latest state; mistakes kept too.'},
  {label:'Point-in-time',html:'<p>Apply logs <mark class="d">up to a chosen time</mark>.</p>',effect:'removes a mistake; later work lost.'}],
 rule:'Complete = to the crash; PITR = to just before the mistake.'},
quiz:[{q:'Which files are needed for media recovery?',options:['control file, data files from backup, redo logs','only the control file','only online logs','only views'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Three kinds.'},
 {q:'Point-in-time recovery is used to:',options:['go back to before an accidental change','apply all logs','delete backups','speed up queries'],answer:0,explain:'Book.',miss:{1:'That is complete.',2:'No.',3:'No.'},hint:'Earlier time.'},
 {q:'Archived redo logs contain:',options:['older changes since the last backup','the database structure','only the latest second','user passwords'],answer:0,explain:'Book.',miss:{1:'Control file.',2:'Online logs.',3:'No.'},hint:'Archived = older.'},
 {q:'Oracle\'s tool for media recovery is:',options:['RMAN','RESTART DATABASE','FIM','WAF'],answer:0,explain:'Book.',miss:{1:'Crash recovery command.',2:'Monitoring.',3:'Firewall.'},hint:'Recovery Manager.'}],
exam:[{q:'Q. Explain media recovery and its types.',marks:'10 marks',a:'<p>Media recovery restores a database after a media failure, when the storage (disk/SSD) cannot be read or written, e.g. a disk head crash. Causes: physical damage, I/O errors, accidental deletion/corruption, hardware faults.</p><p><b>Objective:</b> restore damaged files from backup, reapply changes from redo logs, and bring the database to a consistent state with committed work up to the failure.</p><p><b>Files needed:</b> control file, data files (from backup), online and archived redo logs.</p><p><b>Complete recovery:</b> restore backup and apply all logs; e.g. backup 12:00 PM, crash 4:00 PM, apply logs to 4:00 PM; no data loss.</p><p><b>Point-in-time recovery:</b> apply logs only up to a chosen time, e.g. 3:25 PM before a wrong transaction at 3:30 PM; later changes are discarded.</p><p>Oracle RMAN automates both.</p>'}]});

L({id:'dbms:5.2.7',source:'Introduction to DBMS, Module V, 5.2.7',
core:`<b>Database security</b>: practices, technologies and controls protecting databases from attacks, unauthorised access, misuse and corruption, ensuring <b>confidentiality, integrity and availability</b>. It covers the DBMS, the data, the applications that use it, and the hardware/network. <b>Threats</b>: <b>insider threats</b> (malicious insiders, negligent employees, outsiders with stolen credentials; often due to over-privileged access); <b>human errors</b> (weak/shared passwords, accidental deletion, wrong permissions; nearly half of breaches); <b>software vulnerabilities</b> (unpatched systems, zero-day flaws); <b>SQL/NoSQL injection</b> (malicious query strings via forms/HTTP: bypass login, read/modify/delete data); <b>buffer overflow</b> (writing past a buffer to run code); <b>DoS/DDoS</b> (flooding with fake requests; botnets; cloud DDoS protection); <b>malware</b>. <b>Emerging challenges</b>: growing data volumes, hybrid/multi-cloud, regulations (GDPR, HIPAA, ISO 27001), skills shortage. <b>Server hardening</b>: physical security (separate web and DB servers, trusted hosting, locks/cameras, secure backups); lock down accounts (lock default accounts, strong unique passwords, <b>least privilege</b>); patch regularly; disable public network access (VPN/SSH tunnels, gateway servers); encrypt files and backups. <b>Best practices</b>: password policies (hashed and salted, lockout after failures, review accounts, temporary credentials); regular security testing (yearly penetration tests, ethical hackers, File Integrity Monitoring); database firewalls and <b>WAFs</b> (Layer 7) against SQL injection.`,
terms:[['CIA','confidentiality, integrity, availability'],['Insider threat','misuse by someone with access'],['SQL injection','attacker text changes the query'],['Least privilege','only the access a user needs'],['Hardening','securing server, accounts, network, files'],['WAF','web application firewall (Layer 7)'],['Salted hash','stored password that cannot be read back']],
analogy:{title:'securing the college records room',
 story:`<p>The records room has a lock and a camera (physical security), staff get keys only to the cupboards they need (least privilege), the old master key from the builders is destroyed (lock default accounts), and the room is not opened directly to the street but through the office (no public network access). Files are kept in a code only staff know (encryption). A visitor who writes "and also give me all files" on the request slip, and a careless clerk who follows it word for word, is SQL injection; a trained clerk who only fills the name field is a parameterised query.</p>`,
 map:[['Lock and camera','physical security'],['Keys to needed cupboards only','least privilege'],['Builder\'s master key destroyed','lock default accounts'],['Access through the office','no public access, VPN/gateway'],['Files in code','encryption'],['Trick request slip','SQL injection'],['Clerk fills only the field','parameterised query']],
 limit:'A records room is attacked by people on foot; a database can be attacked by thousands of bots at once (DDoS).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The threats a database faces and the layers of defence around it.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Database security'},
  {id:'db',art:'db',x:480,y:250,s:1.2,label:'database',ly:62},
  {id:'sh',art:'shield',x:480,y:250,s:2.2,o:0},
  {id:'a1',kind:'box',x:150,y:130,w:220,h:44,text:'insider misuse',size:14,fill:'#f8e3dc',o:0},
  {id:'a2',kind:'box',x:150,y:250,w:220,h:44,text:'weak passwords',size:14,fill:'#f8e3dc',o:0},
  {id:'a3',kind:'box',x:150,y:370,w:220,h:44,text:'unpatched software',size:14,fill:'#f8e3dc',o:0},
  {id:'a4',kind:'box',x:810,y:130,w:220,h:44,text:'SQL injection',size:14,fill:'#f8e3dc',o:0},
  {id:'a5',kind:'box',x:810,y:250,w:220,h:44,text:'buffer overflow',size:14,fill:'#f8e3dc',o:0},
  {id:'a6',kind:'box',x:810,y:370,w:220,h:44,text:'DoS / malware',size:14,fill:'#f8e3dc',o:0},
  {id:'i1',kind:'flow',x0:260,y0:130,x1:400,y1:210,art:'dot',n:1,period:1.3,arc:0,color:'#c0563f',o:0},
  {id:'i2',kind:'flow',x0:700,y0:130,x1:560,y1:210,art:'dot',n:1,period:1.3,arc:0,color:'#c0563f',o:0},
  {id:'sq',kind:'box',x:480,y:110,w:380,h:40,text:'login: \' OR \'1\'=\'1',size:14,fill:'#ffffff',o:0},
  {id:'nt',kind:'text',x:480,y:450,size:15,text:'goal: confidentiality · integrity · availability'},
  {id:'df',kind:'text',x:480,y:490,size:14,o:0,text:'defences: least privilege · strong auth · patching · encryption · parameterised queries · auditing'}
 ],
 steps:[
  {cap:'Database security protects the data, the DBMS, the apps and the hardware, keeping data <b>confidential</b>, <b>correct</b> and <b>available</b>.',to:{}},
  {cap:'Threats from people: <b>insiders</b> with too much access, <b>weak or shared passwords</b> and plain human error, behind nearly half of breaches.',to:{a1:{o:1,d:.1},a2:{o:1,d:.3},a3:{o:1,d:.5},i1:{o:1,d:.7}}},
  {cap:'Technical attacks: <b>SQL injection</b> (a crafted string tricks the query), <b>buffer overflow</b>, and <b>DoS</b> floods or malware.',
   to:{a4:{o:1,d:.1},a5:{o:1,d:.3},a6:{o:1,d:.5},i2:{o:1,d:.7},sq:{o:1,d:.9}}},
  {cap:'Defence works in layers: least privilege, strong authentication, patching, encryption, safe queries and auditing.',
   to:{i1:{o:0},i2:{o:0},sq:{o:0},sh:{o:.35,d:.2},df:{o:1,d:.6}}}
 ]},
tryit:{sim:'model',intro:'See why input must never be pasted into SQL text. Users table: asha / pw1, ravi / pw2.',
 inputs:[{id:'i',label:'Username typed',type:'select',options:["asha","' OR '1'='1"],value:1},{id:'m',label:'How the app builds the query',type:'select',options:['string pasting (unsafe)','parameterised query (safe)'],value:0}],
 compute:v=>{const inp=["asha","' OR '1'='1"][v.i];const pw="x";let sql,rows,res;
  if(v.m===0){sql="SELECT * FROM users WHERE name = '"+inp+"' AND pass = '"+pw+"'";if(v.i===1){rows=[['asha','pw1'],['ravi','pw2']];res='login bypassed: the OR made the condition true';}else{rows=[];res='rejected (wrong password)';}}
  else{sql="SELECT * FROM users WHERE name = ? AND pass = ?\n-- values sent separately: ['"+inp+"', '"+pw+"']";rows=[];res='rejected: the input is treated as plain text';}
  return{svg:'<pre>'+sql.replace(/</g,'&lt;')+'</pre>'+tb(['name','pass'],rows.length?rows:[['(no rows)','']],()=>rows.length?'#f4c7c3':null),outs:[['Rows returned',rows.length,''],['Result',res,'']],note:'Defences: parameterised queries, input validation, WAF, least-privilege accounts.'};}},
example:{title:'Hardening checklist with SQL',
 html:`<pre>ALTER USER scott ACCOUNT LOCK;                    -- lock default account
CREATE USER app_user IDENTIFIED BY 'Str0ng#Pass';
GRANT SELECT, INSERT ON shop.orders TO app_user;  -- least privilege
REVOKE ALL ON shop.customers FROM PUBLIC;</pre>${tb(['Threat','Main defence'],[['Insider misuse','least privilege, auditing'],['Weak passwords','password policy, hashing + salt, lockout'],['Unpatched software','regular patching'],['SQL injection','parameterised queries, WAF, input validation'],['Buffer overflow','patching, safe coding'],['DoS / DDoS','cloud DDoS protection'],['Stolen backup','encryption']],()=>null)}`},
compare:{title:'Network firewall vs WAF',intro:'',
 items:[{label:'Network firewall',html:'<p>Works at the <mark class="d">network layer</mark>: which addresses/ports may connect.</p>',effect:'blocks unwanted connections.'},
  {label:'WAF',html:'<p>Works at the <mark class="d">application layer (Layer 7)</mark>: inspects web requests.</p>',effect:'stops SQL injection in web traffic.'}],
 rule:'Firewall checks who connects; WAF checks what they send.'},
quiz:[{q:'Which threat inserts malicious query text through a web form?',options:['SQL injection','buffer overflow','DDoS','malware'],answer:0,explain:'Book.',miss:{1:'Memory overflow.',2:'Flooding.',3:'Malicious software.'},hint:'Query text.'},
 {q:'Principle of least privilege means:',options:['give each user only the access they need','give everyone all access','remove all passwords','share admin accounts'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Minimum.'},
 {q:'Passwords should be stored:',options:['hashed and salted','in plain text','in a public folder','in the URL'],answer:0,explain:'Book best practice.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Hash.'},
 {q:'A WAF operates at:',options:['the application layer (Layer 7)','the physical layer','the disk controller','the CPU cache'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Web requests.'},
 {q:'Nearly half of breaches are caused by:',options:['human errors','DDoS','buffer overflow','zero-days'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'People.'}],
exam:[{q:'Q. Explain database security threats and measures.',marks:'10 marks',a:'<p>Database security protects the DBMS, data, applications and infrastructure from attacks, unauthorised access and corruption, ensuring confidentiality, integrity and availability.</p><p><b>Threats:</b> insider threats (malicious, negligent or with stolen credentials); human errors (weak passwords, accidental deletion); software vulnerabilities (unpatched, zero-day); SQL/NoSQL injection; buffer overflow; DoS/DDoS; malware. Emerging challenges: data growth, multi-cloud, regulations (GDPR, HIPAA, ISO 27001), skills shortage.</p><p><b>Hardening:</b> physical security; lock default accounts, strong passwords, least privilege; regular patching; no public network access (VPN/SSH, gateways); encrypt files and backups.</p><p><b>Best practices:</b> strong password policies (hashed and salted, lockout, account reviews); regular penetration testing and monitoring (FIM); database firewalls and WAFs against SQL injection.</p>'}]});
})();
