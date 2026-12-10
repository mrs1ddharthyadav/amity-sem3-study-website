/* ===================== OOP USING JAVA ===================== */
(function(){
const CUST=['class Customer {','    String name;','    int budget;','    void buy(int price) {','        budget = budget - price;','    }','}','public class Shop {','  public static void main(String[] args) {','    Customer c1 = new Customer();','    c1.name = "Ashok";','    c1.budget = 20000;','    Customer c2 = new Customer();','    c2.name = "Ravi";','    c2.budget = 10000;','    c1.buy(4500);','    System.out.println(c1.name + " " + c1.budget);','    System.out.println(c2.name + " " + c2.budget);','  }','}'];
const SAME=['Customer c1 = new Customer();','c1.budget = 20000;','Customer c2 = new Customer();','c2.budget = 20000;','c2.budget = 5000;','System.out.println(c1.budget);'];
const ALIAS=['Customer c1 = new Customer();','c1.budget = 20000;','Customer c2 = c1;','','c2.budget = 5000;','System.out.println(c1.budget);'];

L({id:'java:1.1.2',source:'OOP Using Java, Module I, 1.1.2',
core:'A <b>class</b> is a user-defined design (blueprint) from which objects are created. It lists the <b>attributes</b> (fields) and <b>methods</b> that all objects of that type share. An <b>object</b> is an instance of a class: a real entity with <b>state</b> (its own field values) and <b>behaviour</b> (methods). Your book\'s example: Pepperfry customers <b>Ashok</b> (budget ₹20000) and <b>Ravi</b> (budget ₹10000) are two objects of one Customer class. Both have name, phone number and budget, and both can <b>buy()</b> and <b>getBudget()</b>, but their values are independent.',
terms:[['Class','design/template; no memory for data until objects are made'],['Object','instance of a class; takes memory, has an address'],['State','current values of an object\'s attributes'],['Behaviour','what an object can do: its methods'],['new','keyword that creates an object in heap memory']],
analogy:{title:'a blank admission form and filled forms',
 story:'<p>Your college prints one admission form design with boxes: Name, Course, Fees paid. That design is not a student. When Ashok fills one copy and Ravi fills another, you get two separate forms. If the office updates "Fees paid" on Ashok\'s form, Ravi\'s form does not change. Both forms also go through the same steps, like "verify" and "approve".</p>',
 map:[['The form design with empty boxes','<b>Class</b> Customer with fields name, budget'],['A filled copy for Ashok','An <b>object</b> created with <code>new Customer()</code>'],['What is written in the boxes','The object\'s <b>state</b> (field values)'],['Steps like "verify", "approve"','<b>Methods</b> like buy(), getBudget()'],['Updating Ashok\'s fees only','Calling <code>c1.buy()</code> changes only c1\'s fields']],
 limit:'a paper form has no behaviour of its own; in Java, the methods belong to the class and run on the object\'s own data.'},
watch:{sim:'trace',intro:'Step through the program. Watch the <b>heap</b> get a new object at each <code>new</code>, and watch <b>budget</b> change only in Ashok\'s object when <code>buy()</code> runs.',code:CUST,
 steps:[{line:0,note:'<b>class Customer</b> is only a design. No Customer object exists yet, so the heap is empty.'},
  {line:9,vars:{c1:{ref:'o1'}},heap:{o1:{cls:'Customer',f:{name:'null',budget:0}}},note:'<b>new Customer()</b> creates an object in heap memory. Fields start with default values: <b>null</b> for String, <b>0</b> for int. Variable <b>c1</b> stores a reference (the coloured arrow) to it.'},
  {line:10,heap:{o1:{f:{name:'"Ashok"'}}},note:'c1.name = "Ashok" fills one field of <b>this</b> object.'},
  {line:11,heap:{o1:{f:{budget:20000}}},note:'Ashok\'s budget becomes 20000. This is now the object\'s <b>state</b>.'},
  {line:12,vars:{c2:{ref:'o2'}},heap:{o2:{cls:'Customer',f:{name:'null',budget:0}}},note:'A second <b>new</b> creates a <b>separate</b> object with its own copy of name and budget.'},
  {line:13,heap:{o2:{f:{name:'"Ravi"'}}},note:'Ravi\'s object gets its own name.'},
  {line:14,heap:{o2:{f:{budget:10000}}},note:'Same class, different state: Ashok 20000, Ravi 10000.'},
  {line:15,note:'<b>c1.buy(4500)</b>: the method is called <b>on c1</b>, so inside buy() the word budget means <b>c1\'s</b> budget.'},
  {line:4,vars:{price:4500},heap:{o1:{f:{budget:15500}}},note:'budget = 20000 − 4500 = <b>15500</b>. Only object #1 changed. This is <b>behaviour changing state</b>.'},
  {line:16,vars:{price:null},out:'Ashok 15500',note:'The method finished; its local variable <b>price</b> is gone. Printing c1 shows the new state.'},
  {line:17,out:'Ravi 10000',note:'Ravi\'s object was never touched, so it still has 10000. Each object keeps its <b>own</b> state.'}]},
tryit:{sim:'objlab',cls:'Customer',intro:'Create Customer objects with your own values, then call methods on one of them. Watch which object\'s fields change.',
 ctor:[{name:'name',value:'Ashok'},{name:'budget',value:20000,num:true}],
 make:a=>({name:'"'+a[0]+'"',budget:a[1]}),
 methods:[{name:'buy',args:[{name:'price',value:4500,num:true}],run:(f,a)=>{if(a[0]>f.budget)return{out:'Not enough budget',note:'buy() checked the budget first and refused: the object protects its own state. budget did not change.'};f.budget-=a[0];}},
  {name:'getBudget',run:f=>({out:f.budget,note:'getBudget() only <b>reads</b> state and returns it. Reading a field does not change it.'})}],
 prompt:'Press <b>new Customer(…)</b> twice with different names and budgets. Then press <b>c1.buy(price)</b> and compare c1 and c2. (To save typing, this demo fills the fields through a constructor; constructors are covered in 3.1.1.)',
 after:'<b>Why the result changes:</b> each <code>new</code> makes a separate object with its own fields. A method call like <code>c1.buy()</code> works on the object before the dot, so only that object\'s state changes.'},
example:{title:'the Customer class with output',
 html:`<p>Parts of a class declaration from your book, in order: <b>modifiers</b> (public/default), the <b>class</b> keyword, the <b>class name</b> (capital first letter), <b>superclass</b> after <code>extends</code> (if any), <b>interfaces</b> after <code>implements</code> (if any), and the <b>body</b> in { }.</p>
<pre class="code">public class Customer {            // modifier + class keyword + name
    String name;                    // attributes (state)
    long phone;
    int budget;

    void buy(int price) {           // behaviour
        budget = budget - price;
        System.out.println(name + " bought for Rs." + price);
    }
    int getBudget() {               // behaviour
        return budget;
    }

    public static void main(String[] args) {
        Customer ashok = new Customer();     // object 1
        ashok.name = "Ashok"; ashok.phone = 1234567890L; ashok.budget = 20000;
        Customer ravi = new Customer();      // object 2
        ravi.name = "Ravi";   ravi.phone = 2134567890L;  ravi.budget = 10000;

        ashok.buy(4500);
        System.out.println("Ashok budget: " + ashok.getBudget());
        System.out.println("Ravi budget: " + ravi.getBudget());
    }
}</pre>
<pre class="out">Ashok bought for Rs.4500
Ashok budget: 15500
Ravi budget: 10000</pre>
<p class="note">One class, two objects, independent state. <code>buy()</code> changed only the object it was called on.</p>`},
compare:{title:'new Customer() vs copying a reference',intro:'Only line 3 is different. Switch between the two and step through: count the objects in the heap.',
 items:[{label:'Customer c2 = new Customer();',html:'<pre class="code">Customer c1 = new Customer();\nc1.budget = 20000;\nCustomer c2 = <mark class="d">new Customer()</mark>;\nc2.budget = 5000;\nSystem.out.println(c1.budget);</pre><pre class="out">20000</pre>',effect:'<code>new</code> creates a <b>second object</b>. c1 and c2 point to different objects, so changing c2 does not touch c1. Output: <b>20000</b>.'},
  {label:'Customer c2 = c1;',html:'<pre class="code">Customer c1 = new Customer();\nc1.budget = 20000;\nCustomer c2 = <mark class="d">c1</mark>;\nc2.budget = 5000;\nSystem.out.println(c1.budget);</pre><pre class="out">5000</pre>',effect:'no new object is made. c2 receives a <b>copy of the reference</b>, so both names point to the <b>same</b> object. Changing c2.budget changes what c1 sees. Output: <b>5000</b>.'}],
 sim:{sim:'switcher',variants:[{sim:'trace',dwell:2200,code:SAME,steps:[{line:0,vars:{c1:{ref:'a'}},heap:{a:{cls:'Customer',f:{budget:0}}},note:'One object.'},{line:1,heap:{a:{f:{budget:20000}}},note:'c1.budget = 20000'},{line:2,vars:{c2:{ref:'b'}},heap:{b:{cls:'Customer',f:{budget:0}}},note:'<b>new</b>: a second, separate object appears.'},{line:3,heap:{b:{f:{budget:20000}}},note:'Give c2 its own budget.'},{line:4,heap:{b:{f:{budget:5000}}},note:'Only object #2 changes.'},{line:5,out:'20000',note:'c1 still shows 20000.'}]},
  {sim:'trace',dwell:2200,code:ALIAS,steps:[{line:0,vars:{c1:{ref:'a'}},heap:{a:{cls:'Customer',f:{budget:0}}},note:'One object.'},{line:1,heap:{a:{f:{budget:20000}}},note:'c1.budget = 20000'},{line:2,vars:{c2:{ref:'a'}},note:'No <b>new</b>: c2 gets the <b>same arrow</b> (same colour) as c1. Still one object.'},{line:4,heap:{a:{f:{budget:5000}}},note:'Changing through c2 changes the only object.'},{line:5,out:'5000',note:'c1 now shows 5000, because c1 and c2 are two names for one object.'}]}]},
 rule:'<b>new</b> makes an object; <b>=</b> between two reference variables only copies the arrow.'},
quiz:[{q:'class Phone has a field <code>int battery</code>. You write <code>Phone p1 = new Phone(); Phone p2 = new Phone(); p1.battery = 80;</code>. What is <code>p2.battery</code>?',options:['80','0','null','Compile error'],answer:1,explain:'p2 is a separate object; an int field starts at the default value 0.',miss:{0:'p1 and p2 are two different objects made by two separate new calls, so setting p1\'s battery does not affect p2.',2:'null is the default for references like String; battery is an int, whose default is 0.',3:'Fields get default values automatically, so this compiles.'},hint:'two separate new calls, and the default value of an int field'},
 {q:'Which statement about a class is correct?',options:['A class takes memory for each field as soon as it is written','A class is a design; memory for fields is given when an object is created with new','A class and an object are the same thing','An object can exist without a class in Java'],answer:1,explain:'Objects are created from the class; each object gets its own memory.',miss:{0:'Instance fields get memory only inside objects, when new runs.',2:'A class is the template; an object is an instance made from it.',3:'Every Java object is an instance of some class.'},hint:'the blueprint vs the house'},
 {q:'<code>Customer a = new Customer(); a.budget = 100; Customer b = a; b.budget = 40;</code> What does <code>a.budget</code> print?',options:['100','40','0','60'],answer:1,explain:'b = a copies the reference, so both point to one object.',miss:{0:'b = a does not create a new object; there is only one object, and b changed it.',2:'0 would only appear for a fresh object never assigned a budget.',3:'Assignment replaces the value; nothing is subtracted here.'},hint:'how many times new is used'}],
exam:[{q:'Q. Define class and object.',marks:'2 marks',a:'<p>A <b>class</b> is a user-defined blueprint or template from which objects are created. It defines the attributes (fields) and methods common to all objects of that type. An <b>object</b> is an instance of a class. It has a state (values of its attributes) and behaviour (methods) and occupies memory. Example: Customer is a class; Ashok and Ravi are objects.</p>'},
 {q:'Q. Explain the concept of class and object in Java with an example.',marks:'5 marks',a:`<p><b>Class:</b> A class is a user-defined design or sample from which objects are created. It represents the set of properties and methods common to all objects of one type. A class declaration has: (1) modifiers (public/default), (2) the class keyword, (3) the class name, (4) superclass after <code>extends</code> (if any), (5) interfaces after <code>implements</code> (if any), (6) the body in { }.</p>
<p><b>Object:</b> An object is an instance of a class and represents a real-life entity. It has <b>state</b> (values of attributes), <b>behaviour</b> (methods) and identity (its own memory address). Example: a cat has state (colour, name, breed) and behaviour (eating, playing).</p>
<pre class="diagram">          class Customer   (design)
          ┌──────────────────────┐
          │ name, phone, budget  │  attributes
          │ buy(), getBudget()   │  methods
          └──────────┬───────────┘
          new        │        new
     ┌───────────────┴───────────────┐
  Object: Ashok                   Object: Ravi
  name=Ashok, budget=20000        name=Ravi, budget=10000</pre>
<pre class="code">class Customer {
    String name; int budget;
    void buy(int price) { budget = budget - price; }
}
Customer c1 = new Customer();
c1.name = "Ashok"; c1.budget = 20000;
c1.buy(4500);          // c1.budget is now 15500</pre>
<p>Both objects share the same attribute and method definitions from the class, but their values are independent. The <code>new</code> keyword creates the object in memory.</p>`}]
});

/* ---------- 3.3.4 String vs StringBuffer ---------- */
const SB=['String s = "Hi";','s = s + "!";','s = s + "!";','StringBuffer sb = new StringBuffer("Hi");','sb.append("!");','sb.append("!");','System.out.println(s + " " + sb);'];
L({id:'java:3.3.4',source:'OOP Using Java, Module III, 3.3.4',
core:'<b>String</b> is <b>immutable</b>: once created, its characters cannot change. Every "change" such as <code>a = a + "tpoint"</code> creates a <b>new</b> String object and moves the reference to it, so the old one becomes garbage. <b>StringBuffer</b> is <b>mutable</b>: <code>append()</code> changes the same object in heap memory. That is why your book says String is slower and uses more memory when concatenating many times, while StringBuffer is faster. Also: String overrides <code>equals()</code> to compare contents; StringBuffer does not (it compares references). String literals use the <b>String constant pool</b>; StringBuffer uses heap memory.',
terms:[['Immutable','cannot be changed after creation'],['Mutable','can be changed in place'],['Concatenation','joining strings, e.g. a + b'],['String constant pool','special area where string literals are stored and shared']],
analogy:{title:'a printed notice vs a whiteboard',
 story:'<p>The college prints a notice: "Exam on Monday". If the date changes, they cannot edit the printed paper. They print a <b>new</b> notice and throw the old one away. A whiteboard is different: the teacher just adds or erases words on the <b>same</b> board. Changing it ten times costs nothing extra, while ten printed notices waste ten sheets.</p>',
 map:[['Printed notice','String object (immutable)'],['Printing a new notice for each change','a + "x" creates a new String object'],['Old notice in the dustbin','Old String with no reference becomes garbage'],['Whiteboard','StringBuffer object (mutable)'],['Writing more on the same board','sb.append("x") changes the same object']],
 limit:'Java reuses identical string literals from the constant pool, a bit like sharing one printed notice between many notice boards.'},
watch:{sim:'trace',intro:'Step through. Count the objects in the heap: String keeps creating new ones; StringBuffer keeps one.',code:SB,heapTitle:'Heap (objects)',
 steps:[{line:0,vars:{s:{ref:'s1'}},heap:{s1:{cls:'String',f:{value:'"Hi"',status:'in use'}}},note:'A String object "Hi" is created; <b>s</b> points to it.'},
  {line:1,vars:{s:{ref:'s2'}},heap:{s1:{f:{status:'garbage (no reference)'}},s2:{cls:'String',f:{value:'"Hi!"',status:'in use'}}},note:'s + "!" cannot change "Hi" because String is <b>immutable</b>. Java builds a <b>new</b> object "Hi!" and moves s to it. The old "Hi" is now garbage.'},
  {line:2,vars:{s:{ref:'s3'}},heap:{s2:{f:{status:'garbage (no reference)'}},s3:{cls:'String',f:{value:'"Hi!!"',status:'in use'}}},note:'Again a <b>third</b> object. Two changes made three String objects, and every character was copied each time.'},
  {line:3,vars:{sb:{ref:'b1'}},heap:{b1:{cls:'StringBuffer',f:{value:'"Hi"',status:'in use'}}},note:'One StringBuffer object "Hi".'},
  {line:4,heap:{b1:{f:{value:'"Hi!"'}}},note:'append("!") changes the <b>same</b> object in place: the value flashes, but no new object appears. That is <b>mutable</b>.'},
  {line:5,heap:{b1:{f:{value:'"Hi!!"'}}},note:'Still one StringBuffer object. sb never stopped pointing at StringBuffer#4.'},
  {line:6,out:'Hi!! Hi!!',note:'Same text, different cost: String made 3 objects, StringBuffer made 1.'}]},
tryit:{sim:'model',intro:'Choose how many times a loop adds "tpoint" (6 characters) to "Java", as in your book\'s performance test.',
 inputs:[{id:'n',label:'Number of concatenations in the loop',min:1,max:10000,step:1,value:10}],
 assumptions:['String: each a = a + "tpoint" copies the whole current text into a new object, so characters copied = sum of all intermediate lengths.','StringBuffer: append() writes 6 new characters; when the buffer is full it doubles its capacity and copies once (default capacity 16 + initial length).','Copying characters is used as a stand-in for time. Your book measured 10,000 iterations: String 578 ms, StringBuffer 0 ms (times vary by computer).'],
 compute:v=>{const n=v.n;let sc=0,len=4;for(let i=0;i<n;i++){len+=6;sc+=len;}let cap=20,l=4,bc=4;for(let i=0;i<n;i++){if(l+6>cap){bc+=l;cap=cap*2+2;}l+=6;bc+=6;}
  return{svg:SIMS.bars([{label:'String: chars copied',value:sc,text:sc.toLocaleString('en-IN'),color:'#d9480f'},{label:'StringBuffer: chars copied',value:bc,text:bc.toLocaleString('en-IN'),color:'#1f9d55'},{label:'String: objects made',value:n+1,text:(n+1).toLocaleString('en-IN'),color:'#f08c00'},{label:'StringBuffer: objects made',value:1,text:'1',color:'#2b8a3e'}]),
   outs:[['Final length',4+6*n,'chars'],['String copies ÷ StringBuffer copies',+(sc/bc).toFixed(1),'times more']],
   note:n<5?'With only a few joins the difference is tiny. Push the slider to 1,000 or 10,000.':'<b>Why it changed:</b> String copies the <b>whole</b> text every time, so the work grows roughly with n² ('+n+' joins → '+sc.toLocaleString('en-IN')+' characters copied). StringBuffer only adds the new 6 characters plus an occasional resize, so its work grows roughly with n. This is why your book\'s String loop took 578 ms and StringBuffer took about 0 ms.'};}},
example:{title:'your book\'s two tests',
 html:`<p><b>1. Performance test</b> (from the book):</p>
<pre class="code">public class ConcatTestdemo {
  public static String concatString() {
    String a = "Java";
    for (int x = 0; x &lt; 10000; x++) { a = a + "Tpoint"; }
    return a;
  }
  public static String concatStringBuffer() {
    StringBuffer b = new StringBuffer("Java");
    for (int x = 0; x &lt; 10000; x++) { b.append("Tpoint"); }
    return b.toString();
  }
  public static void main(String[] args) {
    long startTime = System.currentTimeMillis();
    concatString();
    System.out.println("Time taken by Concating with String: " + (System.currentTimeMillis() - startTime) + "ms");
    startTime = System.currentTimeMillis();
    concatStringBuffer();
    System.out.println("Time taken by Concating with StringBuffer: " + (System.currentTimeMillis() - startTime) + "ms");
  }
}</pre>
<pre class="out">Time taken by Concating with String: 578ms
Time taken by Concating with StringBuffer: 0ms</pre>
<p><b>2. hashCode test</b> (from the book): the String's hashCode changes after <code>a = a + "tpoint"</code> (3254818 → 229541438 in the book) because <code>a</code> now refers to a different String with different content. The StringBuffer's hashCode stays the same (118352462 both times) because <code>append()</code> changed the same object. The exact numbers on your computer may differ.</p>
<p><b>A clearer test you can run:</b></p>
<pre class="code">String a = "Java";       String oldA = a;
a = a + "tpoint";
System.out.println(oldA == a);     // false: a new object

StringBuffer b = new StringBuffer("Java");  StringBuffer oldB = b;
b.append("tpoint");
System.out.println(oldB == b);     // true: same object</pre>
<pre class="out">false
true</pre>
<table class="t"><tr><th>String</th><th>StringBuffer</th></tr><tr><td>Immutable</td><td>Mutable</td></tr><tr><td>Slow, more memory when concatenating many times (new instance each time)</td><td>Fast, less memory when concatenating</td></tr><tr><td>Overrides equals() of Object: compares contents</td><td>Does not override equals(): compares references</td></tr><tr><td>Uses String constant pool</td><td>Uses heap memory</td></tr></table>`},
compare:{title:'a = a + "x" vs b.append("x")',intro:'Both lines add text. Switch between them and step through: watch the number of objects.',
 items:[{label:'String: a = a + "tpoint";',html:'<pre class="code">String a = "Java";\n<mark class="d">a = a + "tpoint";</mark></pre><p>Result text: Javatpoint</p>',effect:'the <b>+</b> builds a <b>new</b> String and the <b>=</b> moves <code>a</code> to it. The old "Java" object is left behind. 2 objects.'},
  {label:'StringBuffer: b.append("tpoint");',html:'<pre class="code">StringBuffer b = new StringBuffer("Java");\n<mark class="d">b.append("tpoint");</mark></pre><p>Result text: Javatpoint</p>',effect:'<b>append()</b> writes into the <b>same</b> object; there is no <b>=</b> and no new object. 1 object.'}],
 sim:{sim:'switcher',variants:[{sim:'trace',dwell:2000,code:['String a = "Java";','a = a + "tpoint";','System.out.println(a);'],steps:[{line:0,vars:{a:{ref:'x'}},heap:{x:{cls:'String',f:{value:'"Java"'}}},note:'One String.'},{line:1,vars:{a:{ref:'y'}},heap:{x:{f:{value:'"Java" (garbage)'}},y:{cls:'String',f:{value:'"Javatpoint"'}}},note:'A <b>new</b> object; a moved to it.'},{line:2,out:'Javatpoint',note:'2 objects were made.'}]},
  {sim:'trace',dwell:2000,code:['StringBuffer b = new StringBuffer("Java");','b.append("tpoint");','System.out.println(b);'],steps:[{line:0,vars:{b:{ref:'x'}},heap:{x:{cls:'StringBuffer',f:{value:'"Java"'}}},note:'One StringBuffer.'},{line:1,heap:{x:{f:{value:'"Javatpoint"'}}},note:'Same object changed in place.'},{line:2,out:'Javatpoint',note:'Only 1 object.'}]}]},
 rule:'if a String "changes", look for the <b>=</b>: a new object was created. StringBuffer methods change the object itself.'},
quiz:[{q:'<code>String t = "Pen"; t.concat("cil"); System.out.println(t);</code> What is printed?',options:['Pencil','Pen','cil','Compile error'],answer:1,explain:'concat() returns a new String, but the result was not stored, and t still points to "Pen".',miss:{0:'Strings are immutable; t.concat() returns a new object, and the code never assigns it back with t = ….',2:'concat joins, it does not replace.',3:'This is valid code; it just ignores the returned value.'},hint:'immutability and the missing "="'},
 {q:'<code>StringBuffer u = new StringBuffer("Pen"); u.append("cil"); System.out.println(u);</code> What is printed?',options:['Pen','Pencil','cil','PenPencil'],answer:1,explain:'append() changes the same StringBuffer object.',miss:{0:'StringBuffer is mutable; append modified u in place.',2:'append adds to the end, it does not replace.',3:'append adds "cil" once to "Pen".'},hint:'mutable objects'},
 {q:'A program builds a 50,000-line report by adding one line at a time in a loop. Which is the better choice and why?',options:['String, because it uses the constant pool','StringBuffer, because it changes one object instead of creating a new object each time','String, because equals() compares contents','Both are the same speed'],answer:1,explain:'Many concatenations: StringBuffer avoids creating and copying a new object each time.',miss:{0:'The constant pool helps with repeated literals, not with building a long text in a loop.',2:'equals() is about comparing, not about building text quickly.',3:'Your book\'s test showed 578 ms vs 0 ms for 10,000 joins.'},hint:'what happens to memory with each String +'}],
exam:[{q:'Q. Differentiate between String and StringBuffer (any four points).',marks:'4 marks',a:`<table class="t"><tr><th>String</th><th>StringBuffer</th></tr><tr><td>Immutable: its value cannot be changed once created.</td><td>Mutable: its value can be changed.</td></tr><tr><td>Slow and uses more memory when we concatenate many strings, because every time a new instance is created.</td><td>Fast and uses less memory when concatenating.</td></tr><tr><td>Overrides equals() of Object class, so contents can be compared with equals().</td><td>Does not override equals(), so it compares references.</td></tr><tr><td>Uses String constant pool.</td><td>Uses heap memory.</td></tr></table>`},
 {q:'Q. Write a program to show the difference between String and StringBuffer.',marks:'6 marks',a:`<pre class="code">public class Diff {
  public static void main(String[] args) {
    String s = "Java";
    s.concat("tpoint");             // new object, result not stored
    System.out.println(s);          // Java

    StringBuffer sb = new StringBuffer("Java");
    sb.append("tpoint");            // same object changed
    System.out.println(sb);         // Javatpoint
  }
}</pre><pre class="out">Java
Javatpoint</pre>
<p><b>Explanation:</b> String is immutable, so <code>concat()</code> creates a new String and the original <code>s</code> is unchanged. StringBuffer is mutable, so <code>append()</code> changes the same object. When text is joined many times (for example 10,000 times in a loop), String creates a new object each time and is slow (578 ms in the book's test), while StringBuffer is fast (0 ms). So StringBuffer is preferred for frequent modification and String for fixed text.</p>`}]
});

/* ---------- 2.2.2 try-catch ---------- */
const EX=['class Excdemo {','  public static void main(String args[]) {','    int x, y;','    try {','      x = 0;','      y = 24 / x;','      System.out.println("Error.");','    } catch (ArithmeticException e) {','      System.out.println("Division by zero.");','    }','    System.out.println("After catch statement.");','  }','}'];
const EX2=EX.map(l=>l.replace('ArithmeticException','ArrayIndexOutOfBoundsException'));
function tryHTML(xv,ct,wrap){const types=['ArithmeticException','ArrayIndexOutOfBoundsException','Exception'];const T=types[ct];const zero=xv===0;const caught=zero&&(T==='ArithmeticException'||T==='Exception');
  const L=[['int x = '+xv+', y;','run'],[wrap?'try {':'','run'],['  y = 24 / x;',zero?'throw':'run'],['  System.out.println("y = " + y);',zero?'skip':'run'],[wrap?'} catch ('+T+' e) {':'',zero?(caught?'run':'skip'):'skip'],[wrap?'  System.out.println("Division by zero.");':'',zero&&caught&&wrap?'run':'skip'],[wrap?'}':'','none'],['System.out.println("After catch statement.");',!zero||(caught&&wrap)?'run':'skip']].filter(r=>r[0]);
  if(!wrap&&zero)L.forEach(r=>{if(r[1]==='run'&&r[0].startsWith('System'))r[1]='skip';});
  const col={run:'#d3f9d8',skip:'#f1f3f5',throw:'#ffc9c9',none:'#fff'};
  let s='<div style="width:100%;font-family:ui-monospace,monospace;font-size:14px">';L.forEach(r=>{s+='<div style="white-space:pre;padding:4px 10px;margin:2px 0;border-radius:6px;background:'+col[r[1]]+';'+(r[1]==='skip'?'color:#adb5bd;text-decoration:line-through':'')+'">'+UI.esc(r[0])+(r[1]==='throw'?'  ⚡ throws ArithmeticException':'')+'</div>';});
  s+='<div style="font-size:12px;color:#5b6475;margin-top:6px">green = runs · red = exception thrown here · grey = skipped</div></div>';
  let out=[],res;if(!zero){out.push('y = '+Math.trunc(24/xv));out.push('After catch statement.');res='Normal run: no exception, so the catch block is skipped.';}
  else if(wrap&&caught){out.push('Division by zero.');out.push('After catch statement.');res='Exception thrown and <b>caught</b>: control jumped from the throwing line to the catch block, then continued after it.';}
  else{out.push('Exception in thread "main" java.lang.ArithmeticException: / by zero');out.push('    at Excdemo.main(Excdemo.java)');res=wrap?'The catch block is for <b>'+T+'</b>, which does not match ArithmeticException, so the exception is <b>not caught</b>: the default handler prints a stack trace and the program stops.':'No try-catch: the <b>default exception handler</b> prints the stack trace and the program <b>terminates</b>. "After catch statement." never prints.';}
  return{s,out,res,caught};}
L({id:'java:2.2.2',source:'OOP Using Java, Module II, 2.2.2',
core:'Put the code you want to <b>monitor</b> inside a <b>try</b> block. Immediately after it, write a <b>catch</b> clause naming the exception type you want to handle. When an exception is thrown inside try, control <b>jumps</b> straight to the matching catch: the rest of the try block is skipped, and control never "returns" to try. After catch runs, the program continues with the next statement after the try/catch. Handling exceptions yourself has two advantages (book): it lets you <b>fix the error</b>, and it <b>prevents the program from terminating</b> abruptly with a stack trace.',
terms:[['Exception','an abnormal event at run time, e.g. division by zero'],['try','block of code to monitor'],['catch','block that handles one exception type'],['Default handler','Java\'s built-in handler: prints stack trace, stops the program']],
analogy:{title:'a safety net under a trapeze artist',
 story:'<p>A trapeze artist performs a sequence of moves. A safety net is stretched under the risky part. If she slips during that part, she does not finish the remaining moves; she falls into the net, climbs down safely and the show <b>continues</b> with the next act. Without a net, a slip ends the whole show. And a net placed under a different part of the stage does not help.</p>',
 map:[['The risky sequence of moves','try block'],['A slip','an exception is thrown'],['Skipping the remaining moves','statements after the throwing line inside try are skipped'],['The net catching her','matching catch block runs'],['The show continues with the next act','execution continues after the try/catch'],['No net / net in the wrong place','no try-catch / catch of the wrong exception type: program terminates']],
 limit:'in Java, one try can have several catch blocks, each like a net for a different kind of slip.'},
watch:{sim:'trace',intro:'This is the <b>Excdemo</b> program from your book. Watch where control jumps when 24 / 0 happens.',code:EX,stackTitle:'Variables in main',heapTitle:'Exception object',
 steps:[{line:2,vars:{x:'?',y:'?'},note:'x and y are declared.'},{line:3,note:'Enter the <b>try</b> block: from here, Java watches for exceptions.'},{line:4,vars:{x:0},note:'x = 0'},
  {line:5,heap:{e:{cls:'ArithmeticException',f:{message:'"/ by zero"'}}},ex:'ArithmeticException thrown!',note:'24 / 0 is impossible for integers. Java <b>creates an ArithmeticException object and throws it</b>. The rest of the try block will be skipped.'},
  {line:7,vars:{e:{ref:'e'}},note:'Control jumps straight to the catch whose type matches. Line 7 (<code>println("Error.")</code>) is <b>never executed</b>. The variable e now refers to the exception object.'},
  {line:8,out:'Division by zero.',note:'The catch block handles the error.'},
  {line:10,vars:{e:null},out:'After catch statement.',note:'After catch, execution <b>continues</b> after the whole try/catch. The program did not crash.'}]},
tryit:{sim:'model',intro:'Change x, the catch type and whether the code is wrapped in try-catch. Watch which lines run and what the console shows.',
 inputs:[{id:'x',type:'select',label:'Value of x',options:['x = 0','x = 4','x = 6'],value:0},{id:'t',type:'select',label:'catch ( ? e )',options:['ArithmeticException','ArrayIndexOutOfBoundsException','Exception'],value:0},{id:'w',type:'toggle',label:'Wrap the division in try-catch',value:true}],
 compute:v=>{const xv=[0,4,6][v.x];const r=tryHTML(xv,v.t,v.w);return{svg:r.s,outs:[['Console output',r.out.join(' ⏎ ')],['Program finished normally?',r.out.some(o=>o.includes('After'))?'Yes ✔':'No ✘ (terminated)']],note:'<b>Why:</b> '+r.res+(v.t===2&&xv===0&&v.w?' <b>Exception</b> is the parent class of all these exceptions, so it catches ArithmeticException too.':'')};}},
example:{title:'handling the error and moving on',
 html:`<p>Book idea: a good catch clause resolves the problem and lets the program continue as if the error never happened. Here a loop divides by several numbers; one of them is 0.</p>
<pre class="code">public class Average {
  public static void main(String[] args) {
    int[] d = {4, 0, 3};
    int x;
    for (int i = 0; i &lt; d.length; i++) {
      try {
        x = 12 / d[i];
      } catch (ArithmeticException e) {
        System.out.println("Division by zero.");
        x = 0;                     // set x to zero and continue
      }
      System.out.println("x: " + x);
    }
  }
}</pre>
<pre class="out">x: 3
Division by zero.
x: 0
x: 4</pre>
<ol class="steps-list"><li>i = 0: 12 / 4 = 3, no exception, catch skipped → prints x: 3.</li><li>i = 1: 12 / 0 throws ArithmeticException → jump to catch → prints "Division by zero.", sets x = 0 → prints x: 0.</li><li>i = 2: 12 / 3 = 4 → prints x: 4. The loop was <b>not</b> stopped by the error.</li></ol>`},
compare:{title:'catch (ArithmeticException e) vs catch (ArrayIndexOutOfBoundsException e)',intro:'The two programs differ in one word: the exception type in catch. Switch and step through.',
 items:[{label:'catch (ArithmeticException e)',html:'<pre class="code">try {\n  y = 24 / x;   // x = 0\n} catch (<mark class="d">ArithmeticException</mark> e) {\n  System.out.println("Division by zero.");\n}\nSystem.out.println("After catch statement.");</pre><pre class="out">Division by zero.\nAfter catch statement.</pre>',effect:'the thrown exception <b>matches</b> the catch type, so it is caught and the program continues.'},
  {label:'catch (ArrayIndexOutOfBoundsException e)',html:'<pre class="code">try {\n  y = 24 / x;   // x = 0\n} catch (<mark class="d">ArrayIndexOutOfBoundsException</mark> e) {\n  System.out.println("Division by zero.");\n}\nSystem.out.println("After catch statement.");</pre><pre class="out">Exception in thread "main" java.lang.ArithmeticException: / by zero</pre>',effect:'the type <b>does not match</b>, so this catch is ignored. The exception goes to the default handler, the stack trace prints and the program <b>terminates</b>. "After catch statement." never prints.'}],
 sim:{sim:'switcher',variants:[{sim:'trace',dwell:2000,code:EX,steps:[{line:4,vars:{x:0}},{line:5,heap:{e:{cls:'ArithmeticException',f:{message:'"/ by zero"'}}},ex:'ArithmeticException thrown',note:'Thrown.'},{line:7,note:'Type matches → caught.'},{line:8,out:'Division by zero.'},{line:10,out:'After catch statement.',note:'Program continues.'}]},
  {sim:'trace',dwell:2000,code:EX2,steps:[{line:4,vars:{x:0}},{line:5,heap:{e:{cls:'ArithmeticException',f:{message:'"/ by zero"'}}},ex:'ArithmeticException thrown',note:'Thrown.'},{line:7,note:'catch expects ArrayIndexOutOfBoundsException. <b>No match</b>, so this block is skipped.'},{line:11,out:'Exception in thread "main" java.lang.ArithmeticException: / by zero\n    at Excdemo.main(Excdemo.java:6)',ex:'Uncaught: program terminated',note:'Default handler prints the stack trace and stops the program.'}]}]},
 rule:'a catch block only catches exceptions of <b>its type or a subclass</b> of it. Wrong type = no catch.'},
quiz:[{q:'<pre class="code" style="font-weight:400">try {\n  int[] a = new int[2];\n  a[5] = 10;\n  System.out.println("A");\n} catch (ArrayIndexOutOfBoundsException e) {\n  System.out.println("B");\n}\nSystem.out.println("C");</pre>What is printed?',options:['A C','B C','A B C','Only the stack trace'],answer:1,explain:'a[5] throws, so "A" is skipped; the catch matches and prints B; then C.',miss:{0:'Once a[5] throws, the remaining lines in try (printing A) are skipped, and the catch does run.',2:'"A" comes after the throwing line inside try, so it is skipped.',3:'The catch type matches ArrayIndexOutOfBoundsException, so there is no crash.'},hint:'what happens to the lines after the throwing line inside try'},
 {q:'Which is an advantage of handling an exception with try-catch (as listed in your book)?',options:['It makes the program run faster','It prevents the program from terminating abruptly','It removes the need for testing','It converts run-time errors into compile-time errors'],answer:1,explain:'The book lists: it lets you fix the error and it prevents automatic termination.',miss:{0:'try-catch is about handling errors, not speed.',2:'You still test; try-catch only handles run-time problems.',3:'Exceptions remain run-time events.'},hint:'what the default handler does'},
 {q:'In the Excdemo program, why is "Error." never printed?',options:['Because println cannot be inside try','Because after the exception is thrown, control jumps to catch and never returns to try','Because catch runs before try','Because x is not initialised'],answer:1,explain:'catch is not "called" like a method; control does not return to the try block.',miss:{0:'println works fine inside try; it was skipped only because of the jump.',2:'try always starts first; catch runs only if something is thrown.',3:'x is set to 0 before the division.'},hint:'the direction control moves after a throw'}],
exam:[{q:'Q. What is the use of try and catch?',marks:'2 marks',a:'<p>The <b>try</b> block contains code that may cause an exception. The <b>catch</b> block, written right after try, handles a specific type of exception. If an exception occurs in try, control moves to the matching catch, so the program can fix the error and continue instead of terminating.</p>'},
 {q:'Q. Explain exception handling using try-catch with an example.',marks:'5 marks',a:`<p>An exception is a run-time error such as division by zero. If it is not handled, Java's default exception handler prints a stack trace and stops the program. To handle it ourselves we use try-catch. This gives two advantages: (1) it allows us to fix the error, (2) it prevents the program from terminating abruptly.</p>
<p><b>Working:</b> The statements to be monitored are kept inside the <b>try</b> block. A <b>catch</b> clause immediately after it names the exception type to catch. When an exception is thrown in try, the remaining statements of try are skipped and control jumps to the matching catch. Control never returns to try. After catch, execution continues with the next statement after the try/catch.</p>
<pre class="code">class Excdemo {
  public static void main(String args[]) {
    int x, y;
    try {
      x = 0;
      y = 24 / x;
      System.out.println("Error.");      // not executed
    } catch (ArithmeticException e) {
      System.out.println("Division by zero.");
    }
    System.out.println("After catch statement.");
  }
}</pre><pre class="out">Division by zero.
After catch statement.</pre>
<pre class="diagram">try { statement 1
      statement 2  ── exception thrown ──┐
      statement 3 (skipped)              │
}                                         ▼
catch (MatchingType e) { handle error }
next statement ...   (program continues)</pre>`}]
});
})();
L({id:'java:1.1.1',source:'OOP Using Java, Module I, 1.1 and 1.1.1',
core:`Topic 1.1: <b>Object-Oriented Programming (OOP)</b> is a programming paradigm that organises software around <b>objects</b> rather than functions and logic. Objects are instances of <b>classes</b>, templates that define <b>attributes</b> (properties) and <b>methods</b> (behaviour). OOP helps write modular, reusable, maintainable code. 1.1.1: every program has two building blocks, <b>data</b> (variables and types) and <b>instructions</b> (control structures and subroutines), e.g. <code>interest = principal * 0.012;</code>. <b>Procedure Oriented Programming (POP)</b> comes from structured programming and is based on calling <b>procedures</b> (functions, routines). It uses <b>top-down</b> design: break a big problem into smaller pieces until each can be solved directly (C, ALGOL, COBOL). Its weakness: it pays little attention to the <b>data</b>, and work is hard to <b>reuse</b>. <b>OOP</b> is based on <b>objects</b> that contain data (attributes) and code (methods); it follows <b>bottom-up</b> design from reusable modules, uses <b>information hiding</b>, and models the real world (Java, C++, Python). An object has an internal <b>state</b> and answers <b>messages</b> (calls to its methods), like Ashok sending a <b>takeOrder</b> message to salesperson Mukesh at Pepperfry.`,
terms:[['Paradigm','a style or method of programming'],['Procedure / function','a named chain of steps that can be called'],['Top-down','split the big problem into smaller sub-problems'],['Bottom-up','start from small reusable parts and build upward'],['Information hiding','the rest of the system need not know what happens inside a module'],['Message','a request sent to an object, i.e. a method call']],
analogy:{title:'a hotel run by a checklist vs a hotel run by staff',
 story:`<p>Imagine running a hotel from <b>one big checklist</b>: "check-in steps", "check-out steps", "reservation steps". Every step reads and writes the same register on the desk. Anyone can scribble in it. That is POP.</p><p>Now run it with <b>staff</b>: a receptionist keeps the bookings register, a cashier keeps the bills. You do not touch their registers. You <b>ask</b> them: "Book room 12 for Friday". They know how to do it and reply. That is OOP: each object keeps its own data and you send it messages.</p>`,
 map:[['Big checklist of steps','POP program made of functions'],['One shared register on the desk','Global data used by all functions'],['Receptionist with own register','Object with its own attributes (state)'],['"Book room 12 for Friday"','A message: calling a method with parameters'],['You do not know how she books it','Information hiding / encapsulation']],
 limit:'real staff can refuse or forget; an object always runs the same method code when it gets a message.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Procedure-oriented vs object-oriented programming, and objects that answer messages.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Two building blocks'},
  {id:'da',kind:'box',x:300,y:200,w:260,h:70,text:'Data',sub:'variables + types',o:0,s:.6,fill:'#e6eef6'},
  {id:'in',kind:'box',x:660,y:200,w:260,h:70,text:'Instructions',sub:'control + subroutines',o:0,s:.6,fill:'#eaf2e6'},
  {id:'ex',kind:'text',x:480,y:310,size:18,text:'interest = principal * 0.012;',o:0},
  {id:'big',kind:'box',x:480,y:120,w:260,h:50,text:'Big problem',size:16,o:0,s:.6,fill:'#f8e3dc'},
  {id:'p1',kind:'box',x:260,y:220,w:180,h:46,text:'procedure',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'p2',kind:'box',x:480,y:220,w:180,h:46,text:'procedure',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'p3',kind:'box',x:700,y:220,w:180,h:46,text:'procedure',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'t1',kind:'flow',from:'big',to:'p1',art:'dot',n:1,period:1.2,o:0},
  {id:'t2',kind:'flow',from:'big',to:'p2',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'t3',kind:'flow',from:'big',to:'p3',art:'dot',n:1,period:1.2,o:0},
  {id:'gd',art:'db',x:480,y:340,s:.8,o:0,label:'global data: little care',ly:62},
  {id:'pop',kind:'text',x:480,y:430,size:15,text:'POP: top-down · C, ALGOL, COBOL · hard to reuse',o:0},
  {id:'o1',kind:'box',x:220,y:230,w:240,h:110,text:'Object',sub:'data + methods',o:0,s:.6,fill:'#eaf2e6'},
  {id:'o2',kind:'box',x:480,y:230,w:240,h:110,text:'Object',sub:'data + methods',o:0,s:.6,fill:'#e6eef6'},
  {id:'o3',kind:'box',x:740,y:230,w:240,h:110,text:'Object',sub:'data + methods',o:0,s:.6,fill:'#fff6dc'},
  {id:'oop',kind:'text',x:480,y:380,size:15,text:'OOP: bottom-up · information hiding · Java, C++, Python',o:0},
  {id:'as',art:'person',x:220,y:260,s:1,o:0,label:'Ashok (customer)',ly:62},
  {id:'mk',art:'user',x:740,y:260,s:1,o:0,label:'Mukesh (salesperson)',ly:62},
  {id:'msg',kind:'flow',from:'as',to:'mk',art:'doc',n:1,period:2,arc:-50,o:0},
  {id:'mt',kind:'text',x:480,y:150,size:18,text:'mukesh.takeOrder(...)',o:0},
  {id:'st',kind:'text',x:480,y:400,size:15,text:'the object has its own state and answers messages',o:0}
 ],
 steps:[
  {cap:'Every program has two building blocks: <b>data</b> (variables and types) and <b>instructions</b> (control structures and subroutines).',
   to:{da:{o:1,s:1,d:.2},in:{o:1,s:1,d:.6},ex:{o:1,d:1.2}}},
  {cap:'<b>Procedure-oriented programming (POP)</b> splits a big problem <b>top-down</b> into procedures. It pays little attention to data, so work is hard to reuse.',
   to:{title:{text:'POP: top-down'},da:{o:0},in:{o:0},ex:{o:0},big:{o:1,s:1,d:.2},p1:{o:1,s:1,d:.6},p2:{o:1,s:1,d:.8},p3:{o:1,s:1,d:1},t1:{o:1,d:.6},t2:{o:1,d:.8},t3:{o:1,d:1},gd:{o:1,d:1.4},pop:{o:1,d:1.8}}},
  {cap:'<b>Object-oriented programming (OOP)</b> builds <b>bottom-up</b> from objects that hold both <b>data</b> and <b>methods</b>, hide their details, and model the real world.',
   to:{title:{text:'OOP: bottom-up'},big:{o:0},p1:{o:0},p2:{o:0},p3:{o:0},t1:{o:0},t2:{o:0},t3:{o:0},gd:{o:0},pop:{o:0},o1:{o:1,s:1,d:.2},o2:{o:1,s:1,d:.5},o3:{o:1,s:1,d:.8},oop:{o:1,d:1.4}}},
  {cap:'Objects talk by <b>messages</b>: Ashok sends a <b>takeOrder</b> message to salesperson Mukesh at Pepperfry, and Mukesh handles it his own way.',
   to:{title:{text:'Objects answer messages'},o1:{o:0},o2:{o:0},o3:{o:0},oop:{o:0},as:{o:1,d:.2},mk:{o:1,d:.4},msg:{o:1,d:.8},mt:{o:1,d:1},st:{o:1,d:1.8}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each feature into the paradigm it belongs to.',prompt:'Tap a card, then tap POP or OOP.',
 buckets:['POP (procedure oriented)','OOP (object oriented)'],
 items:[{text:'Program divided into functions',bucket:0,why:'POP splits a program into small parts called functions.'},{text:'Program divided into objects',bucket:1,why:'OOP splits a program into objects.'},
  {text:'Top-down approach',bucket:0,why:'POP solves a big problem by breaking it down.'},{text:'Bottom-up approach',bucket:1,why:'OOP builds from reusable parts upward.'},
  {text:'Access specifiers: public, private, protected',bucket:1,why:'OOP controls access with specifiers.'},{text:'Most functions share global data',bucket:0,why:'In POP data moves freely between functions.'},
  {text:'Data hiding, so more secure',bucket:1,why:'OOP hides data inside objects.'},{text:'Overloading not possible',bucket:0,why:'POP has no overloading; OOP allows function and operator overloading.'},
  {text:'Examples: C, ALGOL, COBOL',bucket:0,why:'These are procedural languages.'},{text:'Examples: Java, C++, Python',bucket:1,why:'These are object-oriented languages.'}]},
example:{title:'the same simple-interest task in both styles',
 html:`<p><b>POP style</b> (one function works on loose data):</p>
<pre class="code">// data and function are separate
static double principal = 10000;      // global-like data
static double interest(double p) {    // procedure
    return p * 0.012;
}
public static void main(String[] a) {
    principal = -500;                 // anyone can set a wrong value
    System.out.println(interest(principal));
}</pre><pre class="out">-6.0</pre>
<p><b>OOP style</b> (data and method live together in an object):</p>
<pre class="code">class Account {
    private double principal;                 // hidden data
    Account(double p) { if (p &gt; 0) principal = p; }
    double interest() { return principal * 0.012; }
}
public class Bank {
    public static void main(String[] a) {
        Account acc = new Account(10000);
        System.out.println(acc.interest());   // send a message
    }
}</pre><pre class="out">120.0</pre>
<p class="note">In OOP the wrong value -500 cannot be put in from outside, because <code>principal</code> is private and the object checks its own data.</p>`},
compare:{title:'POP vs OOP: where the data lives',intro:'Switch between the two. The highlighted part is what changes.',
 items:[{label:'POP',html:'<pre class="code"><mark class="d">int stock = 5;            // global</mark>\nvoid takeOrder(int q) { stock = stock - q; }\nvoid audit() { stock = 0; }  // can also change it</pre>',effect:'data is <b>outside</b> the functions, so <b>every</b> function can change it. Hard to protect and hard to reuse.'},
  {label:'OOP',html:'<pre class="code">class Warehouse {\n  <mark class="d">private int stock = 5;   // inside the object</mark>\n  void takeOrder(int q) { if (q &lt;= stock) stock -= q; }\n}</pre>',effect:'data is <b>inside</b> the object and private. Only its own methods change it, and they can check the request first.'}],
 rule:'POP: functions first, data shared. OOP: data first, wrapped with its own methods.'},
quiz:[{q:'Which approach does Procedure Oriented Programming follow?',options:['Bottom-up','Top-down','Left-right','Object-first'],answer:1,explain:'POP breaks a large problem into smaller sub-problems: top-down.',miss:{0:'Bottom-up is the OOP approach of building from reusable modules.',2:'There is no such approach in your book.',3:'Object-first describes OOP, not POP.'},hint:'Big problem broken into pieces.'},
 {q:'In the Pepperfry example, what is <b>takeOrder</b>?',options:['An object','A class','A message sent to Mukesh','A global variable'],answer:2,explain:'Ashok sends a takeOrder message to Mukesh; the bed set and date are its parameters.',miss:{0:'Mukesh and Ashok are the objects; takeOrder is what one sends to the other.',1:'A class is a template, not a request.',3:'No data is shared globally in the OOP example.'},hint:'Ashok asks Mukesh to do something.'},
 {q:'Why is OOP described as more secure than POP?',options:['It runs faster','It provides data hiding with access specifiers','It has no functions','It uses global data'],answer:1,explain:'OOP hides data inside objects and uses public/private/protected.',miss:{0:'Speed is not the reason given in the book.',2:'OOP still has functions, called methods.',3:'Global data is the POP weakness.'},hint:'private keyword.'},
 {q:'Which list is all procedural languages?',options:['Java, C++, Python','C, ALGOL, COBOL','Java, C, Python','C++, COBOL, Java'],answer:1,explain:'The book lists C, ALGOL, COBOL as procedural.',miss:{0:'These are object-oriented.',2:'Java and Python are object-oriented.',3:'C++ and Java are object-oriented.'},hint:'Older languages.'}],
exam:[{q:'Q. Define Object Oriented Programming.',marks:'2 marks',a:'<p>Object Oriented Programming is a programming paradigm that organises software around <b>objects</b> rather than functions and logic. Objects contain data (attributes) and code (methods) and are instances of classes. Examples: Java, C++, Python.</p>'},
 {q:'Q. Differentiate between Procedure Oriented Programming and Object Oriented Programming.',marks:'5 marks',a:`<table class="t"><tr><th>POP</th><th>OOP</th></tr>
<tr><td>Program divided into functions</td><td>Program divided into objects</td></tr>
<tr><td>Importance to functions and sequence of actions</td><td>Importance to data</td></tr>
<tr><td>Top-down approach</td><td>Bottom-up approach</td></tr>
<tr><td>No access specifiers</td><td>Public, private, protected</td></tr>
<tr><td>Data moves freely; global data shared</td><td>Objects communicate through member functions</td></tr>
<tr><td>Adding new data and functions is not easy</td><td>Easy to add new data and functions</td></tr>
<tr><td>No data hiding, less secure</td><td>Data hiding, more secure</td></tr>
<tr><td>Overloading not possible</td><td>Function and operator overloading possible</td></tr>
<tr><td>Examples: C, ALGOL, COBOL</td><td>Examples: Java, C++, Python</td></tr></table>
<p>Example: in a hotel system, POP writes functions for check-in, check-out and reservation that share data. OOP models objects like Guest, Room and Receptionist that send messages to each other.</p>`}]
});

L({id:'java:1.1.3',source:'OOP Using Java, Module I, 1.1.3',
core:`Java has <b>8 primitive types</b> (byte 1 B, short 2 B, int 4 B, long 8 B, float 4 B, double 8 B, char 2 B, boolean), the building blocks of all objects. <b>Object reference:</b> a Java variable of a class type does <b>not contain the object</b>, only a <b>reference</b> (the address where the object is stored). Literal objects like "xyz" are allocated at compile time; all other objects must be created by an explicit statement (<code>new</code>). Two variables can refer to the <b>same</b> object. A reference can also be <b>null</b> (refers to no object), which is different from a variable that is <b>not initialised</b> (has no value at all). <b>Abstraction:</b> hiding needless details and showing only what is relevant, e.g. a hotel app keeps the customer's name, address, contact number and favourite food, but drops favourite actor, movie and band. The selected data can be reused as <b>master data</b> for other apps. <b>Encapsulation:</b> wrapping data and the methods that work on it into a <b>single unit</b> (a class). It rests on <b>bundling</b> (data plus its methods together) and <b>information hiding</b> (users see what a method does, not how). Book example: an HR officer cannot read finance data directly but must ask the finance section. In Java: <code>private</code> fields with public <b>get/set</b> methods.`,
terms:[['Reference','the address of an object, stored in a variable'],['null','special reference value meaning "no object"'],['Abstraction','show only relevant details, hide the rest'],['Encapsulation','data + methods wrapped in one unit'],['Bundling','putting related data and methods together'],['Getter / setter','public methods that read / change a private field']],
analogy:{title:'a house address, a form, and a bank locker',
 story:`<p><b>Reference:</b> your contact list stores a friend's <b>address</b>, not the house itself. Two people can have the same address saved. A blank entry means "no house" (null).</p><p><b>Abstraction:</b> a hotel form asks for your name, phone and food choice, not your favourite movie. It keeps only what matters.</p><p><b>Encapsulation:</b> a bank locker holds your valuables. Nobody reaches in directly; you go through the bank officer, who follows rules.</p>`,
 map:[['Address in contact list','Reference stored in variable a'],['Two people saving the same address','a and b refer to the same object'],['Empty contact entry','null reference'],['Hotel form keeps only useful fields','Abstraction'],['Locker + officer as one unit','Class with private data + public methods'],['Asking the officer','Calling getAge()/setAge()']],
 limit:'a real house can be visited by anyone with the address; in Java, private fields stay hidden even from code that has the reference.'},
watch:{sim:'trace',intro:'Step through. The stack holds <b>references</b> (arrows), the heap holds <b>objects</b>.',code:['String a;','a = "xyz";','String b;','b = a;','a = null;','System.out.println(b);'],
 steps:[{line:0,vars:{a:'(not initialised)'},note:'<b>String a;</b> declares a variable. It is <b>not initialised</b>: it has no value, not even null.'},
  {line:1,vars:{a:{ref:'s'}},heap:{s:{cls:'String',f:{value:'"xyz"'}}},note:'The literal "xyz" is an object. <b>a</b> now stores a <b>reference</b> (arrow) to it, not the text itself.'},
  {line:2,vars:{b:'(not initialised)'},note:'A second variable, also without a value.'},
  {line:3,vars:{b:{ref:'s'}},note:'<b>b = a</b> copies the <b>reference</b>. Both arrows have the same colour: one object, two references.'},
  {line:4,vars:{a:'null'},note:'<b>a = null</b>: a now refers to no object. The object is still there because b still refers to it.'},
  {line:5,out:'xyz',note:'Printing b shows "xyz". Changing a reference does not change or delete the object.'}]},
tryit:{sim:'objlab',cls:'Encapsulate',intro:'An encapsulated class from your book. Fields are private, so you can only use the public methods.',
 ctor:[{name:'name',value:'Amit'}],
 make:a=>({name:'"'+a[0]+'"',age:0,roll:0}),
 methods:[{name:'setAge',args:[{name:'newAge',value:20,num:true}],run:(f,a)=>{if(a[0]<0||a[0]>120)return{out:'rejected',note:'Because age is <b>private</b>, the setter can check values. A wrong age like '+a[0]+' is refused. A public field could not protect itself.'};f.age=a[0];}},
  {name:'setRoll',args:[{name:'newRoll',value:1,num:true}],run:(f,a)=>{f.roll=a[0];}},
  {name:'getAge',run:f=>({out:f.age,note:'getAge() returns the hidden value. The caller does not know how it is stored.'})}],
 prompt:'Make an object, then try <b>setAge(20)</b> and then <b>setAge(-5)</b>. Watch the setter protect the data.',
 after:'<b>Why it changed:</b> data and methods are bundled in one unit, and the only way in is through methods. That is encapsulation.'},
example:{title:'encapsulation program from your book',
 html:`<pre class="code">class Encapsulate {
    private String demoName;        // hidden data
    private int demoRoll;
    private int demoAge;
    public int getAge()       { return demoAge; }
    public String getName()   { return demoName; }
    public int getRoll()      { return demoRoll; }
    public void setAge(int newAge)       { demoAge = newAge; }
    public void setName(String newName)  { demoName = newName; }
    public void setRoll(int newRoll)     { demoRoll = newRoll; }
}
public class TestEncapsulation {
    public static void main(String[] args) {
        Encapsulate obj = new Encapsulate();
        obj.setName("Amit");
        obj.setAge(20);
        obj.setRoll(01);
        System.out.println("Demo's name: " + obj.getName());
        System.out.println("Demo's age: " + obj.getAge());
        System.out.println("Demo's roll: " + obj.getRoll());
    }
}</pre>
<pre class="out">Demo's name: Amit
Demo's age: 20
Demo's roll: 1</pre>
<p class="note">Your book prints "01", but an int stores the number 1, so Java prints <b>1</b>. Also, writing <code>obj.demoAge = 20;</code> in main would give a compile error, because demoAge is private.</p>`},
compare:{title:'Abstraction vs Encapsulation',intro:'They sound alike. Switch to see what each one does.',
 items:[{label:'Abstraction',html:'<p>Customer gives 8 details. Hotel app <mark class="d">keeps only</mark> name, address, contact number, favourite food.</p>',effect:'decides <b>what to show</b>: select relevant data, hide needless detail. It is about design.'},
  {label:'Encapsulation',html:'<pre class="code">class Customer {\n  <mark class="d">private</mark> String name;\n  public String getName() { return name; }\n}</pre>',effect:'decides <b>how to protect</b>: wrap data with its methods in one unit and allow access only through them. It is about implementation.'}],
 rule:'Abstraction = show only what matters. Encapsulation = wrap and guard it.'},
quiz:[{q:'<code>String a, b; a = "xyz"; b = a;</code> How many String objects exist?',options:['0','1','2','3'],answer:1,explain:'b = a copies the reference; both refer to the one "xyz" object.',miss:{0:'"xyz" is an object.',2:'No new object is made by b = a.',3:'Only one literal is used.'},hint:'Copying an arrow.'},
 {q:'What is the difference between a null variable and an uninitialised variable?',options:['None','null means "no object"; uninitialised has no value at all','Uninitialised means 0','null means the object was deleted'],answer:1,explain:'Your book stresses: an uninitialised variable has no value, not even null.',miss:{0:'The book says not to confuse them.',2:'A local variable that is not initialised has no value.',3:'null only means the reference points nowhere.'},hint:'Not even null.'},
 {q:'A hotel app keeps a customer\'s name and phone but ignores favourite movie. This is:',options:['Encapsulation','Inheritance','Abstraction','Polymorphism'],answer:2,explain:'Selecting only relevant data is abstraction.',miss:{0:'Encapsulation wraps and protects data.',1:'Inheritance reuses parent properties.',3:'Polymorphism means many forms.'},hint:'Hide needless details.'},
 {q:'The two concepts that support encapsulation are:',options:['Bundling and information hiding','Overloading and overriding','Top-down and bottom-up','byte and short'],answer:0,explain:'Bundling puts data with methods; information hiding hides the how.',miss:{1:'Those are kinds of polymorphism.',2:'Those are design approaches.',3:'Those are data types.'},hint:'B and I.'}],
exam:[{q:'Q. What is an object reference?',marks:'2 marks',a:'<p>In Java a variable of a class type does not hold the object itself but a <b>reference</b> to it, i.e. the address of the memory where the object is stored. Two variables can refer to the same object. A reference can be <b>null</b>, meaning it refers to no object. Example: <code>String a = "xyz"; String b = a;</code> both refer to one object.</p>'},
 {q:'Q. Explain abstraction and encapsulation with examples.',marks:'5 marks',a:`<p><b>Abstraction</b> means hiding unnecessary details and showing only relevant information. Example: for a hotel application, out of a customer's full name, address, contact number, tax information, favourite actor, food, movie and band, we keep only name, address, contact number and favourite food. The selected data can be reused as master data.</p>
<p><b>Encapsulation</b> means wrapping data and the methods that operate on it into a single unit (class). It is supported by <b>bundling</b> and <b>information hiding</b>. Example: the HR section cannot directly read finance data; it must ask the finance section.</p>
<pre class="code">class Student {
    private int age;                     // hidden
    public void setAge(int a) { age = a; }
    public int getAge() { return age; }
}</pre>
<p>Here age can be accessed only through getAge() and setAge(). Difference: abstraction is about <b>what</b> to show; encapsulation is about <b>how</b> data is wrapped and protected.</p>`}]
});

L({id:'java:1.1.4',source:'OOP Using Java, Module I, 1.1.4',
core:`<b>Inheritance</b> is the capability of a <b>subclass</b> to take on the common properties of its <b>superclasses</b>, so they need not be declared again (software <b>reuse</b>). In the book's hierarchy, <b>Person</b> (name, getName) → <b>Employee</b> (employee number, basic salary) → <b>Manager</b> (allowance), <b>SalesPerson</b> (commission, takeOrder) and <b>Recruiter</b>. Properties flow <b>only downward</b>, never upward: commission is not part of Employee. In Java the relationship is written with <code>extends</code>, and a subclass constructor calls its parent's with <code>super(...)</code>. Output of Code 1: "The Manager Simon (employee number 01234M) has a salary of 9000". <b>Polymorphism</b> means "many forms": the same message behaves differently in different situations (a woman is a mother, wife and employee at once). Two types: <b>compile-time / static binding</b> = <b>method overloading</b> (same name, parameters differ in type, order or number; compiler picks), and <b>runtime / dynamic binding</b> = <b>method overriding</b> (a subclass gives its own version; the call is decided at run time by the actual object). Dynamic is slower but more flexible.`,
terms:[['Superclass','parent class whose properties are inherited'],['Subclass','child class that inherits; written with extends'],['super(...)','calls the parent class constructor'],['Overloading','same method name, different parameter list (compile time)'],['Overriding','subclass redefines a parent method (run time)'],['Late binding','choosing the method at run time']],
analogy:{title:'a family recipe and a word with many meanings',
 story:`<p><b>Inheritance:</b> Grandmother's dal recipe passes to your mother, and from her to you. You do not rewrite it; you get it automatically and add your own tadka. You cannot send your tadka back up into grandmother's recipe.</p><p><b>Polymorphism:</b> when someone says "play", a cricketer bats, a musician plays guitar, a child runs around. Same word, different action, depending on <b>who</b> hears it.</p>`,
 map:[['Grandmother\'s recipe','Person: name, getName()'],['Mother adds her twist','Employee adds employee number, salary'],['You add tadka','Manager adds allowance'],['Recipe cannot flow upward','No upward propagation of properties'],['"play" heard by different people','ref.m1() on different objects'],['Who hears decides the action','Run-time (dynamic) binding']],
 limit:'a child can change a recipe freely; in Java a final method cannot be overridden (see 1.4).'},
watch:{sim:'trace',intro:'Your book\'s Dispatch program. Watch <b>ref</b> change its arrow, and see which m1() runs.',code:['ABC a = new ABC();','XYZ b = new XYZ();','MNO c = new MNO();','ABC ref;','ref = a;','ref.m1();','ref = b;','ref.m1();','ref = c;','ref.m1();'],
 steps:[{line:0,vars:{a:{ref:'o1'}},heap:{o1:{cls:'ABC',f:{m1:'ABC version'}}},note:'An ABC object.'},
  {line:1,vars:{b:{ref:'o2'}},heap:{o2:{cls:'XYZ',f:{m1:'XYZ version (overrides)'}}},note:'XYZ <b>extends</b> ABC and <b>overrides</b> m1().'},
  {line:2,vars:{c:{ref:'o3'}},heap:{o3:{cls:'MNO',f:{m1:'MNO version (overrides)'}}},note:'MNO also extends ABC and overrides m1().'},
  {line:3,vars:{ref:'(not initialised)'},note:'<b>ref</b> has type ABC, so it may refer to an ABC <b>or any subclass</b> object.'},
  {line:4,vars:{ref:{ref:'o1'}},note:'ref now points to the ABC object.'},
  {line:5,out:'Inside ABC\'s m1 method',note:'The <b>object</b> is ABC, so ABC\'s m1() runs.'},
  {line:6,vars:{ref:{ref:'o2'}},note:'Same variable, now pointing to an XYZ object.'},
  {line:7,out:'Inside XYZ\'s m1 method',note:'Same line of code <b>ref.m1()</b>, different output. Java looked at the actual object at <b>run time</b>: dynamic binding.'},
  {line:8,vars:{ref:{ref:'o3'}},note:'ref now refers to the MNO object.'},
  {line:9,out:'Inside MNO\'s m1 method',note:'One call, many forms: this is <b>runtime polymorphism</b>.'}]},
tryit:{sim:'model',intro:'Call an overloaded method <code>area(...)</code>. Pick the arguments; the compiler chooses the matching version.',
 inputs:[{id:'k',label:'Call',type:'select',options:['area(5)','area(4, 6)','area(2.5)','area(3, 2.0)'],value:0}],
 compute:v=>{const C=[['area(int side)','25','square: 5 × 5','one int'],['area(int l, int b)','24','rectangle: 4 × 6','two ints'],['area(double r)','19.625','circle: 3.14 × 2.5 × 2.5','one double'],['area(int base, double h)','3.0','triangle: 0.5 × 3 × 2.0','int then double']][v.k];
  const code=`class Shape {
  int area(int side)            { return side*side; }
  int area(int l, int b)        { return l*b; }
  double area(double r)         { return 3.14*r*r; }
  double area(int base, double h){ return 0.5*base*h; }
}`;
  return{svg:`<pre class="code" style="font-size:12px">${code.split('\n').map(l=>l.includes(C[0].split('(')[1].split(')')[0])&&l.includes(C[0].split(' ')[0].split('(')[0])&&l.indexOf('area('+C[0].split('(')[1])>-1?'<mark class="d">'+l+'</mark>':l).join('\n')}</pre><pre class="out">${C[1]}</pre>`,outs:[['Version chosen',C[0],''],['Matched by',C[3],'']],note:'<b>Why:</b> all four methods are called area, but their <b>parameter lists</b> differ. The compiler matches the number, type and order of your arguments, so the choice is made at <b>compile time</b> ('+C[2]+'). This is static polymorphism.'};}},
example:{title:'inheritance hierarchy from your book (Code 1, shortened)',
 html:`<pre class="code">class Person {
    private String name;
    Person(String aName) { name = aName; }
    public String getName() { return name; }
}
class Employee extends Person {
    private float basicSalary;
    private String employeeNumber;
    Employee(String n, String no, float sal) {
        super(n);                       // Person's constructor
        employeeNumber = no; basicSalary = sal;
    }
    public String getEmployeeNumber() { return employeeNumber; }
    public float getBasicSalary() { return basicSalary; }
}
class Manager extends Employee {
    private float allowance;
    Manager(String n, String no, float sal, float alw) {
        super(n, no, sal);  allowance = alw;
    }
    public float getAllowance() { return allowance; }
}
public class Test {
    public static void main(String[] args) {
        Manager m = new Manager("Simon", "01234M", 9000.0f, 2200.0f);
        System.out.println("The Manager " + m.getName() + " (employee number "
            + m.getEmployeeNumber() + ") has a salary of " + m.getBasicSalary());
        System.out.println("The Manager " + m.getName()
            + " also has an allowance of " + m.getAllowance());
    }
}</pre>
<pre class="out">The Manager Simon (employee number 01234M) has a salary of 9000.0
The Manager Simon also has an allowance of 2200.0</pre>
<p class="note">Manager never declares getName() or getBasicSalary(); it inherits them. (Java prints a float as 9000.0; the book shows 9000.)</p>`},
compare:{title:'Overloading vs Overriding',intro:'Both are polymorphism. Switch to see what changes.',
 items:[{label:'Overloading',html:'<pre class="code">class Calc {\n  int add(int a, int b) { ... }\n  int add(<mark class="d">int a, int b, int c</mark>) { ... }\n}</pre>',effect:'same class, same name, <b>different parameters</b>. Chosen by the compiler: <b>compile-time / static / early binding</b>.'},
  {label:'Overriding',html:'<pre class="code">class ABC { void m1() { ... } }\nclass XYZ <mark class="d">extends ABC</mark> {\n  void m1() { ... }  // same signature\n}</pre>',effect:'parent and child, <b>same name and same parameters</b>. Chosen by the real object at run time: <b>runtime / dynamic / late binding</b>.'}],
 rule:'Overloading: different parameters, decided at compile time. Overriding: same signature in a subclass, decided at run time.'},
quiz:[{q:'SalesPerson extends Employee. Which is true?',options:['Employee gets commission from SalesPerson','SalesPerson gets name and employee number without declaring them','SalesPerson cannot have its own fields','Inheritance flows both ways'],answer:1,explain:'Properties flow downward only.',miss:{0:'There is no upward propagation.',2:'It adds commission and takeOrder.',3:'Only downward.'},hint:'Downward only.'},
 {q:'Which keyword shows the superclass–subclass relationship in Java?',options:['implements','extends','super','this'],answer:1,explain:'class Employee extends Person.',miss:{0:'implements is for interfaces.',2:'super calls the parent constructor/method.',3:'this refers to the current object.'},hint:'"is an extension of".'},
 {q:'<code>ABC ref = new XYZ(); ref.m1();</code> XYZ overrides m1(). Which runs?',options:['ABC\'s m1','XYZ\'s m1','Both','Compile error'],answer:1,explain:'The actual object is XYZ; overriding is resolved at run time.',miss:{0:'The variable type is ABC, but the object decides.',2:'Only one method runs.',3:'A parent reference can hold a child object.'},hint:'Look at the object, not the variable.'},
 {q:'Method overloading is an example of:',options:['Runtime polymorphism','Compile-time polymorphism','Encapsulation','Abstraction'],answer:1,explain:'The compiler picks the version by parameters.',miss:{0:'That is overriding.',2:'Encapsulation wraps data.',3:'Abstraction hides details.'},hint:'Static binding.'}],
exam:[{q:'Q. What is inheritance? Which keyword is used?',marks:'2 marks',a:'<p>Inheritance is the capability of a subclass to take on the common properties (attributes and methods) of its superclass, so they need not be declared again. It supports reuse. In Java it is written with the keyword <b>extends</b>, e.g. <code>class Employee extends Person</code>. Properties flow only downward.</p>'},
 {q:'Q. Explain polymorphism and its types with examples.',marks:'5 marks',a:`<p><b>Polymorphism</b> means having many forms: the same message behaves differently in different situations. Example: a woman is at the same time a mother, a wife and an employee.</p>
<p><b>1. Compile-time (static) polymorphism</b> is achieved by <b>method overloading</b>: same method name, but parameters differ in number, type or order. The compiler selects the method (early binding).</p>
<pre class="code">int add(int a, int b)
int add(int a, int b, int c)</pre>
<p><b>2. Runtime (dynamic) polymorphism</b> is achieved by <b>method overriding</b>: a subclass provides its own version of a parent method. The method is chosen at run time by the actual object (late binding). It is slower but more flexible.</p>
<pre class="code">ABC ref = new XYZ();
ref.m1();   // Inside XYZ's m1 method</pre>`}]
});
L({id:'java:1.2.1',source:'OOP Using Java, Module I, 1.2 and 1.2.1',
core:`Topic 1.2: Java was designed to be <b>platform independent</b>: a program runs on any device or OS without recompiling, because the compiler turns source code into <b>bytecode</b> that any machine with a <b>JVM</b> can run. 1.2.1: Java was introduced in <b>1995</b> as an easy, secure object-oriented language; within two years there were about <b>400,000 Java programmers</b> and over <b>100 books</b>. Reasons for its popularity: Web technologies matured in 1995 and Java ran on any computer on the Internet; it is <b>similar to C/C++</b> so easy to learn; it has <b>safe programming</b> and <b>automatic memory management</b>; <b>applets</b> embedded in HTML with &lt;APPLET&gt; tags gave cheap distribution; rich <b>class libraries</b> (windowing/GUI, networking, multimedia). <b>Java vs C++:</b> C++ is platform dependent, Java independent; C++ for system programming, Java for application (web, enterprise, mobile); Java has <b>no multiple inheritance through classes</b> (use interfaces), <b>no operator overloading</b>, <b>no pointers</b> you can write, <b>no goto</b>, <b>no structures/unions</b>, only <b>call by value</b>; Java uses <b>compiler + interpreter</b>; built-in <b>thread</b> support; <b>/** */</b> documentation comments; <b>&gt;&gt;&gt;</b> unsigned right shift; no <b>virtual</b> keyword (non-static methods are virtual by default); a <b>single root</b> inheritance tree under <code>java.lang.Object</code>.`,
terms:[['Platform independent','same compiled program runs on any OS'],['Bytecode','the .class output of javac, run by the JVM'],['Applet','small Java program embedded in a web page'],['Call by value','a method receives a copy of the argument'],['java.lang.Object','root class of every Java class']],
analogy:{title:'a film with subtitles vs a film dubbed per country',
 story:`<p>A C++ program is like a film <b>re-dubbed for each country</b>: you must produce a new version (compile again) for Windows, for Linux, for Mac. A Java program is like one film with a <b>subtitle player</b> in every cinema: you send the same reel (bytecode) everywhere, and each cinema's player (JVM) shows it in the local language (machine code).</p>`,
 map:[['One film reel','Bytecode (.class file)'],['Subtitle player in each cinema','JVM on each OS'],['Re-dubbing per country','C++ compiling per platform'],['"Write once, show anywhere"','Platform independence']],
 limit:'the subtitle player still has to be installed in each cinema; Java needs a JVM on each machine.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Why Java became popular, and how it differs from C++.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Write once, run anywhere'},
  {id:'src',art:'doc',x:150,y:250,s:1,label:'Hello.java',ly:62},
  {id:'bc',art:'doc',x:400,y:250,s:1,o:0,label:'Hello.class (bytecode)',ly:62},
  {id:'c1',kind:'flow',from:'src',to:'bc',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'ct',kind:'text',x:275,y:200,size:14,text:'javac',o:0},
  {id:'m1',art:'pc',x:740,y:140,s:.8,o:0,label:'Windows + JVM',ly:56},
  {id:'m2',art:'laptop',x:740,y:260,s:.8,o:0,label:'macOS + JVM',ly:56},
  {id:'m3',art:'phone',x:740,y:380,s:.7,o:0,label:'device + JVM',ly:64},
  {id:'r1',kind:'flow',from:'bc',to:'m1',art:'dot',n:2,period:1.4,o:0},
  {id:'r2',kind:'flow',from:'bc',to:'m2',art:'dot',n:2,period:1.4,arc:0,o:0},
  {id:'r3',kind:'flow',from:'bc',to:'m3',art:'dot',n:2,period:1.4,o:0},
  {id:'y',kind:'text',x:480,y:120,size:18,text:'1995',o:0},
  {id:'w',art:'globe',x:200,y:250,s:.9,o:0,label:'runs on any Internet computer',ly:62},
  {id:'cc',art:'book',x:480,y:250,s:.9,o:0,label:'C/C++-like: easy to learn',ly:62},
  {id:'sf',art:'shield',x:760,y:250,s:.9,o:0,label:'safe + auto memory',ly:62},
  {id:'ap',kind:'text',x:480,y:380,size:15,text:'applets in HTML · rich libraries: GUI, networking, multimedia',o:0},
  {id:'pg',kind:'text',x:480,y:430,size:14,text:'~400,000 Java programmers within two years',o:0},
  {id:'cp',kind:'frame',x:265,y:265,w:400,h:170,o:0},
  {id:'ch',kind:'text',x:265,y:165,size:20,text:'C++',o:0},
  {id:'jv',kind:'frame',x:695,y:265,w:400,h:170,o:0},
  {id:'jh',kind:'text',x:695,y:165,size:20,text:'Java',o:0},
  {id:'ct1',kind:'text',x:265,y:240,size:14,text:'platform dependent · pointers',o:0},
  {id:'ct2',kind:'text',x:265,y:275,size:14,text:'multiple inheritance · operator overloading',o:0},
  {id:'ct3',kind:'text',x:265,y:310,size:14,text:'goto · structs/unions · virtual keyword',o:0},
  {id:'jt1',kind:'text',x:695,y:240,size:14,text:'platform independent · no pointers',o:0},
  {id:'jt2',kind:'text',x:695,y:275,size:14,text:'interfaces only · no operator overloading',o:0},
  {id:'jt3',kind:'text',x:695,y:310,size:14,text:'built-in threads · /** */ docs · >>>',o:0}
 ],
 steps:[
  {cap:'The compiler turns source code into <b>bytecode</b>. Any machine with a <b>JVM</b> can run that bytecode without recompiling. This is <b>platform independence</b>.',
   to:{c1:{o:1,d:.3},ct:{o:1,d:.3},bc:{o:1,d:.8},m1:{o:1,d:1.2},m2:{o:1,d:1.3},m3:{o:1,d:1.4},r1:{o:1,d:1.6},r2:{o:1,d:1.7},r3:{o:1,d:1.8}}},
  {cap:'Java came in <b>1995</b>. It spread fast because it ran on any computer on the Internet, looked like C/C++, was safe with automatic memory management, and had <b>applets</b> and rich libraries.',
   to:{title:{text:'Why Java became popular'},src:{o:0},bc:{o:0},c1:{o:0},ct:{o:0},m1:{o:0},m2:{o:0},m3:{o:0},r1:{o:0},r2:{o:0},r3:{o:0},y:{o:1,d:.1},w:{o:1,d:.3},cc:{o:1,d:.7},sf:{o:1,d:1.1},ap:{o:1,d:1.5},pg:{o:1,d:2}}},
  {cap:'<b>C++ vs Java</b>: C++ is platform dependent with pointers, multiple inheritance by classes, operator overloading and goto. Java drops these, uses interfaces, and adds built-in threads.',
   to:{title:{text:'C++ vs Java'},y:{o:0},w:{o:0},cc:{o:0},sf:{o:0},ap:{o:0},pg:{o:0},cp:{o:1,d:.2},ch:{o:1,d:.2},jv:{o:1,d:.4},jh:{o:1,d:.4},ct1:{o:1,d:.8},jt1:{o:1,d:1},ct2:{o:1,d:1.4},jt2:{o:1,d:1.6},ct3:{o:1,d:2},jt3:{o:1,d:2.2}}}
 ]},
tryit:{sim:'buckets',intro:'Sort each feature into C++ or Java, using your book\'s comparison table.',prompt:'Tap a card, then a bucket.',
 buckets:['C++','Java'],
 items:[{text:'Platform dependent',bucket:0,why:'C++ compiles to machine code for one platform.'},{text:'Multiple inheritance only through interfaces',bucket:1,why:'Java does not allow it through classes.'},
  {text:'Supports operator overloading',bucket:0,why:'Java does not.'},{text:'Compiler + interpreter',bucket:1,why:'javac makes bytecode; the JVM interprets it.'},
  {text:'Call by value and call by reference',bucket:0,why:'Java is call by value only.'},{text:'Built-in thread support',bucket:1,why:'C++ relies on libraries.'},
  {text:'Documentation comments /** */',bucket:1,why:'Used by javadoc.'},{text:'goto statement',bucket:0,why:'Java has no goto.'},
  {text:'Unsigned right shift >>>',bucket:1,why:'C++ has no >>>.'},{text:'Single root: everything under Object',bucket:1,why:'All Java classes extend java.lang.Object.'},
  {text:'You can write pointer programs',bucket:0,why:'Java uses pointers only internally.'},{text:'Structures and unions',bucket:0,why:'Java does not support them.'}]},
example:{title:'one Java program, any computer',
 html:`<pre class="code">/** Prints a greeting.   (documentation comment, Java only) */
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello from Java");
        System.out.println(-16 &gt;&gt;&gt; 28);   // unsigned right shift
    }
}</pre>
<pre class="code">$ javac Hello.java      (creates Hello.class: bytecode)
$ java Hello            (same file on Windows, Linux or Mac)</pre>
<pre class="out">Hello from Java
15</pre>
<p class="note">-16 &gt;&gt;&gt; 28 fills zeros at the top, so the negative number becomes a positive 15. With &gt;&gt; it would stay -1.</p>`},
compare:{title:'C++ vs Java: three key differences',intro:'Switch to see the same idea in each language.',
 items:[{label:'C++',html:'<pre class="code">class C : public A, public B { };   <mark class="d">// multiple inheritance</mark>\nint *p = &amp;x;                        <mark class="d">// pointer</mark>\nComplex c = a + b;                  <mark class="d">// operator overloading</mark></pre>',effect:'more control and closer to hardware, but more chances of memory errors.'},
  {label:'Java',html:'<pre class="code">class C extends A <mark class="d">implements B</mark> { }   // interfaces instead\n<mark class="d">// no pointers you can write</mark>\nComplex c = a.<mark class="d">add(b)</mark>;                // methods, not operators</pre>',effect:'simpler and safer: no pointer arithmetic, one class parent, automatic memory management.'}],
 rule:'Java removed risky C++ features to be simpler, safer and portable.'},
quiz:[{q:'In which year was Java introduced?',options:['1991','1995','2000','1985'],answer:1,explain:'The book says 1995.',miss:{0:'That is when work began at Sun, not the release given in your book.',2:'Too late.',3:'That is around C++.'},hint:'Mid-90s, same time as the Web boom.'},
 {q:'Why is Java platform independent?',options:['It compiles to machine code for every OS','It compiles to bytecode that the JVM runs','It has no compiler','It uses pointers'],answer:1,explain:'Bytecode + JVM.',miss:{0:'That is what C++ must do.',2:'It has javac.',3:'Pointers are not the reason.'},hint:'Virtual machine.'},
 {q:'How does Java support multiple inheritance?',options:['Through classes','Through interfaces','Through pointers','It cannot at all'],answer:1,explain:'Not through classes; through interfaces.',miss:{0:'Java does not allow it through classes.',2:'No pointers.',3:'Interfaces allow it.'},hint:'implements.'},
 {q:'Which feature does Java NOT have?',options:['Thread support','Documentation comments','goto statement','>>> operator'],answer:2,explain:'Java has no goto.',miss:{0:'Java has built-in threads.',1:'Java has /** */.',3:'Java has >>>.'},hint:'A jump statement.'}],
exam:[{q:'Q. Write a short note on the history of Java.',marks:'2 marks',a:'<p>Java was introduced in 1995 as an easy and secure object-oriented language. Within two years there were about 400,000 Java programmers and over 100 books. It became popular because it was platform independent at the time the Web was growing, was similar to C/C++, had safe programming and automatic memory management, supported applets in web pages, and had rich class libraries.</p>'},
 {q:'Q. Differentiate between C++ and Java.',marks:'5 marks',a:`<table class="t"><tr><th>Point</th><th>C++</th><th>Java</th></tr>
<tr><td>Platform</td><td>Dependent</td><td>Independent (bytecode + JVM)</td></tr>
<tr><td>Used for</td><td>System programming</td><td>Application: web, enterprise, mobile</td></tr>
<tr><td>Multiple inheritance</td><td>Supported</td><td>Not through classes; via interfaces</td></tr>
<tr><td>Operator overloading</td><td>Supported</td><td>Not supported</td></tr>
<tr><td>Translation</td><td>Compiler only</td><td>Compiler + interpreter</td></tr>
<tr><td>Call by</td><td>Value and reference</td><td>Value only</td></tr>
<tr><td>Pointers</td><td>Supported</td><td>Internal only</td></tr>
<tr><td>Threads</td><td>Via libraries</td><td>Built in</td></tr>
<tr><td>goto, structures, unions</td><td>Supported</td><td>Not supported</td></tr>
<tr><td>Inheritance tree</td><td>New tree each time</td><td>Single tree, root java.lang.Object</td></tr></table>`}]
});

L({id:'java:1.2.2',source:'OOP Using Java, Module I, 1.2.2',
core:`<b>JDK (Java Development Kit)</b> is the software development environment for creating Java applications and applets on Windows, macOS, Solaris and Linux; more than one version can be installed. It contains the tools to <b>write</b> programs and the <b>JRE</b> to run them: the compiler <b>javac</b> (turns .java into bytecode .class), the <b>application launcher</b> java (opens a JRE, loads the class, runs main), <b>Appletviewer</b>, <b>debugger</b>, <b>JavaDoc</b> (HTML API documentation) and <b>class libraries</b>. <b>JRE (Java Runtime Environment)</b> runs programs: it holds the <b>class libraries</b>, the <b>class loader</b> and the <b>JVM</b>, but no development tools. Users who only run Java need just the JRE. JRE components: class loaders (bootstrap, extensions, system), <b>bytecode verifier</b>, <b>interpreter</b>, run-time, hardware. <b>JVM (Java Virtual Machine)</b> is the engine that runs bytecode by turning it into machine language; it is part of the JRE and cannot be installed alone. It has a <b>JIT compiler</b> for speed. JVM components: <b>class loader</b> (loading, linking, initialisation), <b>method area</b> (class structure, method code, constant pool), <b>heap</b> (objects, arrays, instance variables; shared by threads), <b>JVM stacks</b> (one per thread; a <b>frame</b> per method call), <b>PC registers</b>, <b>native method stacks</b>, <b>execution engine</b>, <b>native method interface</b> and <b>native method libraries</b>.`,
terms:[['JDK','JRE + development tools (javac, debugger, javadoc)'],['JRE','JVM + class libraries; enough to run programs'],['JVM','engine that executes bytecode'],['JIT','Just-In-Time compiler inside the JVM; speeds up execution'],['Stack frame','memory for one method call; removed when it returns'],['Heap','memory for objects and arrays']],
analogy:{title:'a kitchen, a dining set-up and the cook',
 story:`<p>A restaurant <b>kitchen</b> has knives, stoves, recipe books and the cook (JDK). A <b>food-delivery customer</b> only needs plates, cutlery and someone to serve (JRE). The <b>cook/server</b> who actually turns a recipe into a meal is the JVM, and he can't be hired alone: he comes with the dining set-up.</p>`,
 map:[['Knives, stoves, recipe book','javac, debugger, javadoc (JDK tools)'],['Plates, cutlery, serving','Class libraries, loader (JRE)'],['The cook turning recipe into meal','JVM turning bytecode into machine code'],['Customer who only eats','User who installs only the JRE'],['Cook comes with the set-up','JVM cannot be installed without the JRE']],
 limit:'newer JDKs bundle everything together, so in practice you usually just install one JDK.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. JDK, JRE and JVM: what each one holds, and what happens when you run a program.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'JDK ⊃ JRE ⊃ JVM'},
  {id:'jdk',kind:'frame',x:480,y:280,w:800,h:320,o:0},
  {id:'jdkt',kind:'text',x:480,y:140,size:18,text:'JDK: tools to write + run',o:0},
  {id:'tools',kind:'text',x:210,y:200,size:14,text:'javac · java · appletviewer',o:0},
  {id:'tools2',kind:'text',x:210,y:228,size:14,text:'debugger · JavaDoc',o:0},
  {id:'jre',kind:'frame',x:610,y:300,w:460,h:240,o:0},
  {id:'jret',kind:'text',x:610,y:200,size:17,text:'JRE: run only',o:0},
  {id:'lib',kind:'text',x:610,y:250,size:14,text:'class libraries · class loader',o:0},
  {id:'jvm',kind:'box',x:610,y:330,w:300,h:90,text:'JVM',sub:'runs bytecode · JIT compiler',o:0,s:.6,fill:'#eaf2e6'},
  {id:'src',art:'doc',x:140,y:260,s:.9,o:0,label:'Hello.java',ly:62},
  {id:'cls',art:'doc',x:400,y:260,s:.9,o:0,label:'Hello.class',ly:62},
  {id:'mc',art:'cpu',x:780,y:260,s:.9,o:0,label:'machine code',ly:62},
  {id:'f1',kind:'flow',from:'src',to:'cls',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'f2',kind:'flow',from:'cls',to:'mc',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'l1',kind:'text',x:270,y:215,size:15,text:'javac',o:0},
  {id:'l2',kind:'text',x:590,y:215,size:15,text:'java → JVM',o:0},
  {id:'ma',kind:'box',x:180,y:200,w:220,h:66,text:'Method area',sub:'class code, constants',o:0,s:.6,fill:'#fff6dc'},
  {id:'hp',kind:'box',x:420,y:200,w:220,h:66,text:'Heap',sub:'objects, arrays',o:0,s:.6,fill:'#e6eef6'},
  {id:'sk',kind:'box',x:660,y:200,w:220,h:66,text:'JVM stacks',sub:'a frame per call',o:0,s:.6,fill:'#eaf2e6'},
  {id:'pc',kind:'box',x:180,y:300,w:220,h:66,text:'PC registers',sub:'next instruction',o:0,s:.6,fill:'#f8e3dc'},
  {id:'ns',kind:'box',x:420,y:300,w:220,h:66,text:'Native stacks',sub:'native methods',o:0,s:.6,fill:'#fff6dc'},
  {id:'ee',kind:'box',x:660,y:300,w:220,h:66,text:'Execution engine',sub:'interpreter + JIT',o:0,s:.6,fill:'#e6eef6'},
  {id:'cl',kind:'box',x:860,y:250,w:150,h:120,text:'Class loader',sub:'load · link · init',o:0,s:.6,fill:'#eaf2e6'}
 ],
 steps:[
  {cap:'The <b>JDK</b> is the full kit to write and run Java. It has tools like <b>javac</b>, <b>java</b>, the debugger and JavaDoc, plus the JRE.',
   to:{jdk:{o:1,d:.2},jdkt:{o:1,d:.2},tools:{o:1,d:.6},tools2:{o:1,d:.8}}},
  {cap:'The <b>JRE</b> only runs programs: class libraries, class loader and the <b>JVM</b>. The JVM, with its <b>JIT compiler</b>, is part of the JRE and cannot be installed alone.',
   to:{jre:{o:1,d:.2},jret:{o:1,d:.2},lib:{o:1,d:.6},jvm:{o:1,s:1,d:1,hl:1}}},
  {cap:'Running a program: <b>javac</b> turns Hello.java into bytecode (Hello.class); <b>java</b> starts a JVM that turns bytecode into machine code.',
   to:{title:{text:'From source to machine'},jdk:{o:0},jdkt:{o:0},tools:{o:0},tools2:{o:0},jre:{o:0},jret:{o:0},lib:{o:0},jvm:{o:0,hl:0},src:{o:1,d:.2},l1:{o:1,d:.4},f1:{o:1,d:.5},cls:{o:1,d:.9},l2:{o:1,d:1.2},f2:{o:1,d:1.3},mc:{o:1,d:1.7}}},
  {cap:'Inside the JVM: the <b>class loader</b>, <b>method area</b>, <b>heap</b> (shared objects), a <b>stack</b> per thread with a frame per call, <b>PC registers</b>, native stacks and the <b>execution engine</b>.',
   to:{title:{text:'Inside the JVM'},src:{o:0},cls:{o:0},mc:{o:0},f1:{o:0},f2:{o:0},l1:{o:0},l2:{o:0},cl:{o:1,s:1,d:.2},ma:{o:1,s:1,d:.5},hp:{o:1,s:1,d:.8},sk:{o:1,s:1,d:1.1},pc:{o:1,s:1,d:1.4},ns:{o:1,s:1,d:1.7},ee:{o:1,s:1,d:2}}}
 ]},
tryit:{sim:'buckets',intro:'Where does each item belong? Think: development tool, run-time support, or JVM memory area.',prompt:'Tap a card, then a bucket.',
 buckets:['JDK only (development)','JRE (run support)','JVM memory / parts'],
 items:[{text:'javac compiler',bucket:0,why:'Only needed to build programs.'},{text:'JavaDoc',bucket:0,why:'Creates HTML API docs.'},{text:'Debugger',bucket:0,why:'Testing tool for developers.'},
  {text:'Class libraries (lang, util, awt, swing)',bucket:1,why:'Pre-defined classes needed at run time.'},{text:'Bytecode verifier',bucket:1,why:'JRE component that checks bytecode.'},
  {text:'Heap',bucket:2,why:'Stores objects, arrays and instance variables.'},{text:'JVM stack frame',bucket:2,why:'Created for each method call.'},{text:'PC register',bucket:2,why:'Holds the current instruction address for a thread.'},{text:'Method area',bucket:2,why:'Class structure and method code.'}]},
example:{title:'what goes where in memory',
 html:`<pre class="code">public class Demo {
    static int count = 0;                 // method area (class data)
    public static void main(String[] args) {
        int x = 5;                        // main's stack frame
        int[] marks = new int[3];         // array object in heap, reference on stack
        Demo d = new Demo();              // object in heap
        show(x);                          // new frame for show()
    }
    static void show(int n) {             // n lives in show()'s frame
        System.out.println("n = " + n);
    }                                     // frame removed when show() ends
}</pre>
<pre class="out">n = 5</pre>
<pre class="diagram">JDK = JRE + tools (javac, java, javadoc, debugger, appletviewer)
JRE = JVM + class libraries + class loader
JVM = class loader, method area, heap, stacks, PC registers,
      native method stacks, execution engine (interpreter + JIT)</pre>`},
compare:{title:'JDK vs JRE vs JVM',intro:'Switch between them; the highlighted part is what each adds.',
 items:[{label:'JVM',html:'<p><mark class="d">Executes bytecode</mark>: interpreter, JIT, heap, stacks.</p>',effect:'the engine. Cannot be installed alone.'},
  {label:'JRE',html:'<p>JVM <mark class="d">+ class libraries + class loader</mark></p>',effect:'enough to <b>run</b> Java programs. No compiler.'},
  {label:'JDK',html:'<p>JRE <mark class="d">+ javac, java launcher, debugger, javadoc, appletviewer</mark></p>',effect:'needed to <b>develop</b> Java programs.'}],
 rule:'JDK ⊃ JRE ⊃ JVM.'},
quiz:[{q:'A user only wants to run a Java program. What is the minimum needed?',options:['JDK','JRE','javac','JavaDoc'],answer:1,explain:'The JRE runs programs; the JDK is for developers.',miss:{0:'The JDK works but is more than needed.',2:'javac compiles; it does not run.',3:'JavaDoc only makes documentation.'},hint:'R for Run.'},
 {q:'Where are objects and arrays stored?',options:['Stack','Heap','PC register','Method area'],answer:1,explain:'Heap, shared across threads.',miss:{0:'Stacks hold local variables and frames.',2:'PC register holds the current instruction.',3:'Method area holds class structure.'},hint:'Shared memory pool.'},
 {q:'What does the JIT compiler do?',options:['Writes documentation','Converts bytecode to machine code at run time for speed','Checks syntax while you type','Loads classes'],answer:1,explain:'Just-In-Time compiling makes execution faster.',miss:{0:'That is JavaDoc.',2:'That is the IDE.',3:'That is the class loader.'},hint:'Just in time.'},
 {q:'Which is TRUE about the JVM?',options:['It can be downloaded alone','It is part of the JRE','It is the Java compiler','It edits code'],answer:1,explain:'The JVM is a component of the JRE.',miss:{0:'The book says it cannot be installed independently.',2:'javac is the compiler.',3:'An IDE edits code.'},hint:'Inside the JRE.'}],
exam:[{q:'Q. What is JVM?',marks:'2 marks',a:'<p>JVM (Java Virtual Machine) is an engine that provides a runtime environment to run Java code. It converts bytecode into machine language. It is part of the JRE and cannot be installed alone. It has a JIT compiler for fast execution and makes Java platform independent.</p>'},
 {q:'Q. Explain JDK, JRE and JVM and the components of JVM.',marks:'10 marks',a:`<p><b>JDK</b> is the development environment for Java on Windows, macOS, Solaris and Linux. It contains the JRE plus tools: compiler (javac), application launcher, appletviewer, debugger, JavaDoc and class libraries.</p>
<p><b>JRE</b> is software used to run Java programs. It contains class libraries, class loader and JVM but no development tools. Components: class loaders (bootstrap, extensions, system), bytecode verifier, interpreter, run-time, hardware.</p>
<p><b>JVM</b> converts bytecode into machine code and makes Java platform independent. It has a JIT compiler.</p>
<p><b>Components of JVM:</b> (1) Class loader: loading, linking, initialisation. (2) Method area: class metadata, method code, runtime constant pool. (3) Heap: objects, arrays, instance variables; shared by threads. (4) JVM stacks: local variables and partial results; one per thread; a frame per method call. (5) PC registers: address of current instruction. (6) Native method stacks. (7) Execution engine. (8) Native method interface. (9) Native method libraries.</p>
<pre class="diagram">JDK = JRE + development tools
JRE = JVM + class libraries
JVM = runs bytecode</pre>`}]
});

L({id:'java:1.2.3',source:'OOP Using Java, Module I, 1.2.3',
core:`An <b>IDE (Integrated Development Environment)</b> combines an <b>editor</b>, a <b>compiler or interpreter</b> and a <b>debugger</b> in one graphical interface. Java IDEs also include build tools like <b>Maven</b> and <b>Ant</b> and testing tools like <b>JUnit</b> and <b>TestNG</b>. The book lists five major IDEs: <b>Eclipse</b> (syntax highlighting, easy debugging), <b>BlueJ</b> (free, for beginners, visual view of code, extensions), <b>IntelliJ IDEA</b> (multi-purpose, strong for web, mobile and hybrid apps), <b>Kite</b> (auto-completes multiple lines, 16+ languages) and <b>Apache NetBeans</b> (project window listing all projects). Others: MyEclipse, Xcode, jGRASP, Codota, Codenvy, SlickEdit, JBoss Forge, JDeveloper, jEdit.`,
terms:[['IDE','one app with editor + compiler + debugger'],['Syntax highlighting','colours keywords so errors are easy to spot'],['Debugger','runs code step by step to find bugs'],['Build tool','Maven/Ant: compile and package a project automatically'],['Unit test','JUnit/TestNG: automatic checks of small parts']],
analogy:{title:'a modular kitchen vs cooking on a camp stove',
 story:`<p>You <i>can</i> cook with a camp stove, a separate knife, and a recipe on paper (Notepad + command-line javac + reading errors by hand). A <b>modular kitchen</b> puts the stove, chimney, chopping board and recipe screen in one place and warns you when something burns. That is an IDE.</p>`,
 map:[['Chopping board','Editor'],['Stove','Compiler / run button'],['Smoke alarm','Red underline for errors'],['Tasting spoon while cooking','Debugger: step through and check values'],['One modular unit','Integrated GUI']],
 limit:'a great kitchen does not make you a cook; you still have to understand Java.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What an IDE is, and the five major Java IDEs the book lists.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'What is an IDE?'},
  {id:'ide',kind:'frame',x:480,y:250,w:640,h:220,o:0},
  {id:'it',kind:'text',x:480,y:120,size:17,text:'one window, many tools',o:0},
  {id:'ed',art:'pencil',x:280,y:240,s:.9,o:0,label:'editor',ly:62},
  {id:'cp',art:'cpu',x:430,y:240,s:.9,o:0,label:'compiler',ly:62},
  {id:'db',art:'magnify',x:580,y:240,s:.9,o:0,label:'debugger',ly:62},
  {id:'bt',art:'check',x:720,y:240,s:.9,o:0,label:'Maven · JUnit',ly:62},
  {id:'i1',kind:'box',x:170,y:150,w:260,h:64,text:'Eclipse',sub:'highlighting, easy debug',o:0,s:.6,fill:'#e6eef6'},
  {id:'i2',kind:'box',x:480,y:150,w:260,h:64,text:'BlueJ',sub:'free, for beginners',o:0,s:.6,fill:'#eaf2e6'},
  {id:'i3',kind:'box',x:790,y:150,w:260,h:64,text:'IntelliJ IDEA',sub:'web, mobile, hybrid',o:0,s:.6,fill:'#fff6dc'},
  {id:'i4',kind:'box',x:320,y:260,w:260,h:64,text:'Kite',sub:'multi-line autocomplete',o:0,s:.6,fill:'#f8e3dc'},
  {id:'i5',kind:'box',x:640,y:260,w:260,h:64,text:'Apache NetBeans',sub:'project window',o:0,s:.6,fill:'#e6eef6'},
  {id:'ot',kind:'text',x:480,y:370,size:14,text:'others: MyEclipse · Xcode · jGRASP · JDeveloper · jEdit …',o:0}
 ],
 steps:[
  {cap:'An <b>IDE</b> (Integrated Development Environment) puts an <b>editor</b>, a <b>compiler</b> and a <b>debugger</b> in one graphical window.',
   to:{ide:{o:1,d:.2},it:{o:1,d:.2},ed:{o:1,d:.5},cp:{o:1,d:.9},db:{o:1,d:1.3}}},
  {cap:'Java IDEs also include <b>build tools</b> like Maven and Ant, and <b>testing tools</b> like JUnit and TestNG.',
   to:{bt:{o:1,d:.3,hl:1}}},
  {cap:'The book\'s five major IDEs: <b>Eclipse</b>, <b>BlueJ</b>, <b>IntelliJ IDEA</b>, <b>Kite</b> and <b>Apache NetBeans</b>.',
   to:{title:{text:'Five major Java IDEs'},ide:{o:0},it:{o:0},ed:{o:0},cp:{o:0},db:{o:0},bt:{o:0,hl:0},i1:{o:1,s:1,d:.2},i2:{o:1,s:1,d:.5},i3:{o:1,s:1,d:.8},i4:{o:1,s:1,d:1.1},i5:{o:1,s:1,d:1.4},ot:{o:1,d:2}}}
 ]},
tryit:{sim:'buckets',intro:'Match each feature to the IDE your book describes it with.',prompt:'Tap a card, then an IDE.',
 buckets:['Eclipse','BlueJ','IntelliJ IDEA','Kite','NetBeans'],
 items:[{text:'Highlights syntax, easy debugging',bucket:0,why:'Book: Eclipse highlights syntax and enables easy debugging.'},{text:'Free, made for beginners',bucket:1,why:'BlueJ is a free beginner IDE.'},{text:'Scan code visually much faster',bucket:1,why:'BlueJ feature.'},
  {text:'Web, mobile and hybrid app support',bucket:2,why:'IntelliJ IDEA.'},{text:'Auto-completes multiple lines of code',bucket:3,why:'Kite.'},{text:'Supports 16+ languages',bucket:3,why:'Kite.'},{text:'Project window lists all projects',bucket:4,why:'Apache NetBeans.'}]},
example:{title:'without and with an IDE',
 html:`<p><b>Without an IDE</b> (Notepad + command prompt):</p>
<pre class="code">C:\\java&gt; javac Hello.java
Hello.java:3: error: ';' expected
        System.out.println("Hi")
                                ^
1 error
C:\\java&gt; (fix in Notepad, save, compile again, then)
C:\\java&gt; java Hello</pre>
<pre class="out">Hi</pre>
<p><b>With an IDE</b> (e.g. Eclipse or NetBeans): the missing <code>;</code> is underlined in red <i>while you type</i>, you fix it, press <b>Run</b>, and "Hi" appears in the console panel. Same compiler, fewer steps.</p>`},
compare:{title:'Plain editor vs IDE',intro:'Same Java, different tools.',
 items:[{label:'Text editor + JDK',html:'<p>Write in Notepad, then <mark class="d">type javac and java yourself</mark>, read errors in the console.</p>',effect:'works everywhere, good for learning the basics, but slow for big projects.'},
  {label:'IDE',html:'<p>Editor, compiler, debugger <mark class="d">in one GUI</mark>, plus Maven/Ant and JUnit.</p>',effect:'faster: live error marks, one-click run, step-by-step debugging.'}],
 rule:'An IDE does not replace the JDK; it uses it behind the scenes.'},
quiz:[{q:'Which three parts does an IDE typically combine?',options:['Editor, compiler/interpreter, debugger','Browser, email, chat','Heap, stack, register','JRE, JVM, JIT'],answer:0,explain:'As stated in the book.',miss:{1:'Not development tools.',2:'Those are memory areas.',3:'Those are run-time parts.'},hint:'Write, build, fix.'},
 {q:'Which IDE does your book describe as free and for beginners?',options:['IntelliJ IDEA','BlueJ','Kite','Xcode'],answer:1,explain:'BlueJ.',miss:{0:'IntelliJ is multi-purpose.',2:'Kite auto-completes code.',3:'Xcode is listed under others.'},hint:'Blue.'},
 {q:'Maven and Ant are:',options:['Testing tools','Build tools','Debuggers','JVMs'],answer:1,explain:'Build tools; JUnit and TestNG are testing tools.',miss:{0:'JUnit/TestNG test.',2:'No.',3:'No.'},hint:'Build.'}],
exam:[{q:'Q. What is an IDE? Name any four Java IDEs.',marks:'2 marks',a:'<p>An IDE (Integrated Development Environment) is software that combines an editor, a compiler or interpreter and a debugger in a single graphical interface for writing and running programs. Java IDEs: Eclipse, BlueJ, IntelliJ IDEA, Apache NetBeans (also Kite, JDeveloper, jGRASP).</p>'},
 {q:'Q. Explain any three IDEs used for Java development.',marks:'5 marks',a:'<p>An IDE combines an editor, compiler and debugger in one GUI and may include Maven/Ant build tools and JUnit/TestNG testing tools.</p><p><b>1. Eclipse:</b> an IDE for writing and compiling Java programs; it highlights syntax and makes debugging easy.</p><p><b>2. BlueJ:</b> a free IDE for beginners; lets developers scan code visually faster; offers extensions.</p><p><b>3. IntelliJ IDEA:</b> a multi-purpose IDE focused on Java with strong support for web, mobile and hybrid applications.</p><p>Others: Kite (multi-line auto-completion, 16+ languages), Apache NetBeans (project window), MyEclipse, JDeveloper, jGRASP.</p>'}]
});

L({id:'java:1.2.4',source:'OOP Using Java, Module I, 1.2.4',
core:`A <b>variable</b> is the basic unit of storage in a Java program, defined by an <b>identifier</b>, a <b>type</b> and an optional <b>initialiser</b>. Every variable has a <b>scope</b> (where it is visible) and a <b>lifetime</b>. All variables must be declared before use: <code>type identifier [= value];</code> e.g. <code>int age = 20;</code>. The initial value must be of the same or a compatible type. Several variables of one type are separated by commas: <code>int x, y, z;</code> <code>int m = 3, n, o = 5;</code>. Three kinds of variable: (1) <b>Local</b>: declared inside a method, block or constructor; usable only there (e.g. <code>age</code> inside <code>AgeSet()</code> prints "Ravi age is : 6"). (2) <b>Instance</b>: non-static, declared in a class outside any method; each object gets its own copy. (3) <b>Static (class)</b>: declared with <code>static</code> in a class outside any method; one copy shared by all objects.`,
terms:[['Identifier','the variable\'s name'],['Initialiser','the = value part'],['Scope','region of code where a variable can be used'],['Lifetime','how long the variable exists in memory'],['Local variable','inside a method/block'],['Instance variable','in class, one per object'],['Static variable','in class with static, one shared copy']],
analogy:{title:'notes in a classroom',
 story:`<p>A <b>rough sheet</b> you scribble on during one test and throw away after is a <b>local</b> variable: it exists only inside that test. Each student's <b>own notebook</b> is an <b>instance</b> variable: every student (object) has one. The <b>class notice board</b> is a <b>static</b> variable: one board that every student sees, and if the monitor changes it, everyone sees the change.</p>`,
 map:[['Rough sheet for one test','Local variable inside a method'],['Each student\'s notebook','Instance variable, one per object'],['Class notice board','Static variable, one shared copy'],['Thrown away after the test','Local variable ends when the method returns']],
 limit:'a rough sheet can be kept by mistake; a local variable is always gone when its method ends.'},
watch:{sim:'trace',intro:'Watch where each kind of variable lives and how long it lasts.',stackTitle:'Stack (local variables)',heapTitle:'Heap (objects) and class data',
 code:['class Student {','  static String college = "Amity";','  String name;','  void show() {','    int marks = 80;','    System.out.println(name+" "+marks+" "+college);','  }','}','Student s1 = new Student(); s1.name = "Ravi";','Student s2 = new Student(); s2.name = "Neha";','s1.show();','Student.college = "Amity Online";','s2.show();'],
 steps:[{line:1,heap:{c:{cls:'static (class)',f:{college:'"Amity"'}}},note:'<b>static</b> college: created once for the class, shared by every object.'},
  {line:8,vars:{s1:{ref:'a'}},heap:{a:{cls:'Student',f:{name:'"Ravi"'}}},note:'Instance variable <b>name</b>: Ravi\'s object has its own copy.'},
  {line:9,vars:{s2:{ref:'b'}},heap:{b:{cls:'Student',f:{name:'"Neha"'}}},note:'Neha\'s object has its own <b>name</b> too.'},
  {line:4,vars:{marks:80},note:'Inside s1.show(): <b>local</b> variable marks is created on the stack.'},
  {line:5,out:'Ravi 80 Amity',note:'show() can use the local, the instance and the static variable.'},
  {line:6,vars:{marks:null},note:'show() returns: <b>marks</b> disappears. Its lifetime was only this call.'},
  {line:11,heap:{c:{f:{college:'"Amity Online"'}}},note:'Changing the <b>static</b> variable once changes it for all objects.'},
  {line:12,out:'Neha 80 Amity Online',note:'Neha sees the new college name. marks was created again, fresh, for this call.'}]},
tryit:{sim:'model',intro:'Choose a declaration. See whether it compiles and what it means.',
 inputs:[{id:'k',label:'Declaration',type:'select',options:['int age = 20;','int x, y, z;','int m = 3, n, o = 5;','byte z = 22;','byte b = 300;','int count = 4.5;','double pi = 3.14159;','char a = \'a\';'],value:0}],
 compute:v=>{const D=[['Compiles','one int named age, initialised to 20.'],['Compiles','three ints declared, none initialised yet.'],['Compiles','three ints; m = 3, o = 5, n has no value yet.'],['Compiles','22 fits in a byte (-128 to 127).'],['Compile error','300 is outside the byte range -128 to 127: "possible lossy conversion from int to byte".'],['Compile error','4.5 is a double; it does not fit in an int without a cast.'],['Compiles','double stores fractional numbers.'],['Compiles','char holds one Unicode character in single quotes.']][v.k];
  return{svg:`<pre class="code">${['int age = 20;','int x, y, z;','int m = 3, n, o = 5;','byte z = 22;','byte b = 300;','int count = 4.5;','double pi = 3.14159;',"char a = 'a';"][v.k]}</pre><pre class="out">${D[0]}</pre>`,outs:[['Result',D[0],'']],note:'<b>Why:</b> '+D[1]+' The initial value must be of the same or a compatible type.'};}},
example:{title:'local variable program from your book',
 html:`<pre class="code">public class Ravi {
    public void AgeSet() {
        int age = 0;              // local variable
        age = age + 6;
        System.out.println("Ravi age is : " + age);
    }
    public static void main(String args[]) {
        Ravi d = new Ravi();
        d.AgeSet();
        // System.out.println(age);   // error: age is not visible here
    }
}</pre>
<pre class="out">Ravi age is : 6</pre>
<p class="note">age exists only inside AgeSet(). Using it in main would give "cannot find symbol".</p>`},
compare:{title:'Local vs instance vs static',intro:'The same variable written in three places.',
 items:[{label:'Local',html:'<pre class="code">void show() {\n  <mark class="d">int count = 0;</mark>\n}</pre>',effect:'inside a method; created each call, gone after it. Must be initialised before use.'},
  {label:'Instance',html:'<pre class="code">class Student {\n  <mark class="d">int count;</mark>\n}</pre>',effect:'inside the class, outside methods; <b>one copy per object</b>; default value 0.'},
  {label:'Static',html:'<pre class="code">class Student {\n  <mark class="d">static int count;</mark>\n}</pre>',effect:'with static; <b>one copy for the whole class</b>, shared by all objects.'}],
 rule:'Where you declare it and whether you write static decide scope and lifetime.'},
quiz:[{q:'A variable declared inside a method body is:',options:['Instance','Static','Local','Global'],answer:2,explain:'Local to that method.',miss:{0:'Instance variables are outside methods.',1:'Static needs the static keyword at class level.',3:'Java has no global variables.'},hint:'Inside the method.'},
 {q:'Which declaration gives a compile error?',options:['int x, y;','byte b = 100;','byte b = 200;','double d = 2;'],answer:2,explain:'200 is outside byte range -128..127.',miss:{0:'Valid.',1:'100 fits.',3:'int 2 widens to double automatically.'},hint:'byte range.'},
 {q:'How many copies of a static variable exist when 5 objects are created?',options:['0','1','5','6'],answer:1,explain:'One shared copy.',miss:{0:'It exists once the class loads.',2:'That is instance variables.',3:'No.'},hint:'Shared.'},
 {q:'In <code>int m = 3, n, o = 5;</code> which variable has no value?',options:['m','n','o','None'],answer:1,explain:'Only m and o are initialised.',miss:{0:'m = 3.',2:'o = 5.',3:'n is not initialised.'},hint:'No = sign.'}],
exam:[{q:'Q. What is a variable? Give the syntax of declaring a variable.',marks:'2 marks',a:'<p>A variable is the basic unit of storage in a Java program. It is defined by an identifier, a type and an optional initialiser, and has a scope and lifetime. Syntax: <code>type identifier [= value];</code> Example: <code>int age = 20;</code> <code>int x, y, z;</code></p>'},
 {q:'Q. Explain the types of variables in Java with examples.',marks:'5 marks',a:`<p><b>1. Local variable:</b> declared inside a method, block or constructor; accessible only there; created when the method is called and destroyed when it returns.</p>
<pre class="code">void AgeSet() { int age = 0; age = age + 6; }   // age is local</pre>
<p><b>2. Instance variable:</b> non-static, declared inside a class but outside any method; each object has its own copy.</p>
<pre class="code">class Student { String name; }   // name is instance</pre>
<p><b>3. Static (class) variable:</b> declared with the <code>static</code> keyword inside a class outside methods; only one copy shared by all objects.</p>
<pre class="code">class Student { static String college = "Amity"; }</pre>`}]
});

L({id:'java:1.2.5',source:'OOP Using Java, Module I, 1.2.5',
core:`Java is a <b>strongly typed</b> language: every variable and expression has a type, every type is strictly defined, and all assignments (including parameter passing) are checked for type compatibility. Java has <b>8 primitive types</b> in <b>4 groups</b>: (1) <b>Integers</b>: byte (8 bits, -128 to 127), short (16), int (32), long (64); all <b>signed</b>; Java has no unsigned integers. (2) <b>Floating-point</b>: float (32 bits, about 1.4e-45 to 3.4e+38) and double (64 bits, 4.9e-324 to 1.8e+308) for fractional precision such as square roots or sine. (3) <b>Characters</b>: char is <b>16-bit Unicode</b> (0 to 65,535), no negative chars; ASCII is 0–127. (4) <b>Boolean</b>: true or false; returned by relational operators (x &lt; y) and needed by if and for. Primitives are <b>not objects</b>, for efficiency. Book example: light travels <b>16,070,400,000,000 miles</b> in 1000 days, too big for int, so <b>long</b> is used. <b>Functions</b> in Java are called <b>methods</b>: a named block with a return type, name and parameters, e.g. <code>int area(int l, int b)</code>.`,
terms:[['Strongly typed','types are checked strictly at compile time'],['Primitive type','simple single value, not an object'],['Signed','can hold negative and positive values'],['Unicode','international character set; char is 16 bits'],['Method (function)','named block: return type, name, parameters, body']],
analogy:{title:'containers in a kitchen',
 story:`<p>You keep a <b>teaspoon</b>, a <b>cup</b>, a <b>jug</b> and a <b>bucket</b> (byte, short, int, long): all hold water, just different amounts. A <b>measuring jug with markings</b> holds fractions like 1.5 litres (float, double). A <b>label maker</b> prints one letter at a time (char). A <b>light switch</b> is only on or off (boolean). You cannot pour a bucket into a teaspoon: Java checks the size first (strong typing).</p>`,
 map:[['Teaspoon → bucket','byte → short → int → long'],['Measuring jug with markings','float / double'],['Label maker, one letter','char (Unicode)'],['Light switch','boolean'],['Checking before you pour','Strong typing']],
 limit:'the real sizes are fixed bits, not volumes; and Java allows "pouring" small into big automatically (widening).'},
watch:{sim:'trace',intro:'Your book\'s Light program. Watch why <b>long</b> is needed.',code:['int lightspeed;','long days, seconds, distance;','lightspeed = 186000;','days = 1000;','seconds = days * 24 * 60 * 60;','distance = lightspeed * seconds;','System.out.println(distance);'],
 steps:[{line:0,vars:{lightspeed:'(int)'},note:'int is 32 bits: max about 2.1 billion.'},
  {line:1,vars:{days:'(long)',seconds:'(long)',distance:'(long)'},note:'long is 64 bits: max about 9.2 × 10<sup>18</sup>.'},
  {line:2,vars:{lightspeed:186000},note:'Speed of light ≈ 186,000 miles per second. Fits easily in an int.'},
  {line:3,vars:{days:1000},note:'1000 days.'},
  {line:4,vars:{seconds:86400000},note:'1000 × 24 × 60 × 60 = <b>86,400,000</b> seconds.'},
  {line:5,vars:{distance:'16070400000000'},note:'186000 × 86,400,000 = <b>16,070,400,000,000</b>. That is far bigger than int\'s 2,147,483,647, so only <b>long</b> can hold it.'},
  {line:6,out:'16070400000000',note:'Book output: "In 1000 days light will travel about 16070400000000 miles."'}]},
tryit:{sim:'model',intro:'Choose a type and a value. See if it fits.',
 inputs:[{id:'t',label:'Type',type:'select',options:['byte (8 bits)','short (16 bits)','int (32 bits)','long (64 bits)'],value:0},{id:'p',label:'Value = 2 to the power',min:1,max:64,step:1,value:6}],
 compute:v=>{const bits=[8,16,32,64][v.t];const maxp=bits-1;const ok=v.p<maxp+1&&v.p<=maxp-0;const fits=v.p<maxp;const val=2n**BigInt(v.p);const mx=2n**BigInt(maxp)-1n;
  return{svg:SIMS.bars([{label:'Your value (log scale)',value:v.p,text:val.toLocaleString('en-IN'),color:fits?'good':'bad'},{label:['byte','short','int','long'][v.t]+' max (log scale)',value:maxp,text:mx.toLocaleString('en-IN')}],{max:64}),
   outs:[['Fits?',fits?'Yes':'No: compile error / overflow',''],['Range',`-2^${maxp} to 2^${maxp}-1`,'']],
   note:fits?'<b>Why:</b> '+bits+' bits store values up to 2<sup>'+maxp+'</sup> − 1 (one bit is the sign). Your value is smaller, so it fits.':'<b>Why:</b> the largest '+['byte','short','int','long'][v.t]+' is 2<sup>'+maxp+'</sup> − 1. Your value needs more bits. Choose a wider type, as the book did with long for the light program.'};}},
example:{title:'boolean program from your book, and a method',
 html:`<pre class="code">class BoolTest {
    static boolean isAdult(int age) {     // a method (function)
        return age &gt;= 18;
    }
    public static void main(String args[]) {
        boolean b;
        b = false;
        System.out.println("b is " + b);
        b = true;
        System.out.println("b is " + b);
        if (b) System.out.println("This is executed.");
        b = false;
        if (b) System.out.println("This is not executed.");
        System.out.println("21 &gt; 19 is " + (21 &gt; 19));
        System.out.println("isAdult(20) is " + isAdult(20));
    }
}</pre>
<pre class="out">b is false
b is true
This is executed.
21 &gt; 19 is true
isAdult(20) is true</pre>
<p class="note">The book's version mixes names a and b; here one name, b, is used so it compiles.</p>`},
compare:{title:'int vs long, float vs double',intro:'Same number, different type.',
 items:[{label:'int',html:'<pre class="code"><mark class="d">int</mark> d = 186000 * 86400;</pre><pre class="out">-1109469184  (overflow!)</pre>',effect:'the true answer 16,070,400,000 is bigger than int max, so it wraps around to a wrong negative number.'},
  {label:'long',html:'<pre class="code"><mark class="d">long</mark> d = 186000<mark class="d">L</mark> * 86400;</pre><pre class="out">16070400000</pre>',effect:'64 bits hold it correctly. The L makes the multiplication happen in long.'},
  {label:'float',html:'<pre class="code"><mark class="d">float</mark> f = 1/3.0f;</pre><pre class="out">0.33333334</pre>',effect:'32 bits: about 7 digits of precision.'},
  {label:'double',html:'<pre class="code"><mark class="d">double</mark> d = 1/3.0;</pre><pre class="out">0.3333333333333333</pre>',effect:'64 bits: about 15–16 digits; the default for decimals.'}],
 rule:'Pick the type by the range and precision you need.'},
quiz:[{q:'How many bits does a Java char use?',options:['8','16','32','1'],answer:1,explain:'16-bit Unicode.',miss:{0:'That is C\'s ASCII char.',2:'That is int.',3:'No.'},hint:'Unicode.'},
 {q:'Which group do float and double belong to?',options:['Integers','Floating-point','Characters','Boolean'],answer:1,explain:'For fractional precision.',miss:{0:'Integers are whole numbers.',2:'char.',3:'true/false.'},hint:'Decimal point.'},
 {q:'Why did the Light program use long?',options:['For decimals','The distance exceeds int\'s range','char cannot hold numbers','long is faster'],answer:1,explain:'16,070,400,000,000 is far beyond 2,147,483,647.',miss:{0:'long holds whole numbers.',2:'Not relevant.',3:'Not the reason.'},hint:'Range.'},
 {q:'What does <code>21 &gt; 19</code> produce?',options:['21','true','1','"yes"'],answer:1,explain:'Relational operators return boolean.',miss:{0:'No.',2:'Java does not use 1 for true.',3:'No.'},hint:'boolean.'}],
exam:[{q:'Q. Why is Java called a strongly typed language?',marks:'2 marks',a:'<p>Because every variable and every expression has a type, each type is strictly defined, and all assignments (explicit or through parameter passing) are checked by the compiler for type compatibility. This gives safety and robustness.</p>'},
 {q:'Q. Explain the primitive data types of Java.',marks:'5 marks',a:`<p>Java has 8 primitive types in 4 groups:</p>
<table class="t"><tr><th>Group</th><th>Type</th><th>Size</th><th>Range / use</th></tr>
<tr><td rowspan="4">Integers (signed)</td><td>byte</td><td>8 bits</td><td>-128 to 127</td></tr>
<tr><td>short</td><td>16 bits</td><td>-32,768 to 32,767</td></tr>
<tr><td>int</td><td>32 bits</td><td>-2,147,483,648 to 2,147,483,647</td></tr>
<tr><td>long</td><td>64 bits</td><td>about ±9.22 × 10^18</td></tr>
<tr><td rowspan="2">Floating-point</td><td>float</td><td>32 bits</td><td>1.4e-45 to 3.4e+38</td></tr>
<tr><td>double</td><td>64 bits</td><td>4.9e-324 to 1.8e+308</td></tr>
<tr><td>Character</td><td>char</td><td>16 bits</td><td>Unicode, 0 to 65,535</td></tr>
<tr><td>Boolean</td><td>boolean</td><td>-</td><td>true / false</td></tr></table>
<p>Primitive types are not objects, for efficiency. Java has no unsigned integers. Example: <code>long distance = 16070400000000L;</code></p>`}]
});
L({id:'java:1.3.1',source:'OOP Using Java, Module I, 1.3 and 1.3.1',
core:`Topic 1.3: a <b>statement</b> is a single line of code that performs a task; statements run <b>top to bottom</b>. <b>Operators</b> are symbols that operate on variables and values. 1.3.1: the <b>increment operator ++</b> adds 1 and the <b>decrement operator --</b> subtracts 1. <b>Prefix</b> (<code>++a</code>, <code>--a</code>): change first, then use the new value. <b>Postfix</b> (<code>a++</code>, <code>a--</code>): use the original value first, then change. With <code>a = 42;</code>, <code>b = ++a;</code> gives b = 43 (same as <code>a = a + 1; b = a;</code>), but <code>b = a++;</code> gives b = 42 (same as <code>b = a; a = a + 1;</code>). In both cases a ends as 43. They are mostly used in decision making and loops.`,
terms:[['++','increment: add 1'],['--','decrement: subtract 1'],['Prefix','++a: change, then use'],['Postfix','a++: use, then change'],['Operand','the variable the operator works on']],
analogy:{title:'a token counter at a bank',
 story:`<p>At a bank, the token machine shows the <b>current number</b>. <b>Prefix:</b> the clerk presses "next" first, then calls out the number (you hear the new number). <b>Postfix:</b> the clerk calls out the number shown, then presses "next" (you hear the old number, but the machine still moves on).</p>`,
 map:[['Token machine number','variable a'],['Press "next" then call','++a (prefix)'],['Call then press "next"','a++ (postfix)'],['Number you hear','value used in the expression'],['Machine moves on either way','a increases in both cases']],
 limit:'decrement is the same idea, counting down instead of up.'},
watch:{sim:'trace',intro:'Your book\'s IncDec program. Watch the value that is <b>used</b> vs the value <b>stored</b>.',code:['int x = 5;','int y = 7;','int z, u;','z = ++y;','u = x++;','z++;','System.out.println("x = " + x);','System.out.println("y = " + y);','System.out.println("z = " + z);','System.out.println("u = " + u);'],
 steps:[{line:0,vars:{x:5},note:'x = 5'},{line:1,vars:{y:7},note:'y = 7'},{line:2,vars:{z:'(none)',u:'(none)'},note:'z and u declared, no value yet.'},
  {line:3,vars:{y:8,z:8},note:'<b>++y</b> is prefix: y becomes 8 <b>first</b>, then 8 is given to z.'},
  {line:4,vars:{u:5,x:6},note:'<b>x++</b> is postfix: the <b>old</b> value 5 goes to u, <b>then</b> x becomes 6.'},
  {line:5,vars:{z:9},note:'z++ on its own line: just adds 1. z = 9.'},
  {line:6,out:'x = 6',note:''},{line:7,out:'y = 8'},{line:8,out:'z = 9'},
  {line:9,out:'u = 5',note:'Final: x = 6, y = 8, z = 9, u = 5 (matches the book\'s output).'}]},
tryit:{sim:'model',intro:'Choose a starting value and an operator. See what b gets and what a becomes.',
 inputs:[{id:'a',label:'Starting a',min:-5,max:50,step:1,value:42},{id:'op',label:'Statement',type:'select',options:['b = ++a;','b = a++;','b = --a;','b = a--;'],value:0}],
 compute:v=>{const a=v.a;const R=[[a+1,a+1,'prefix: change first, then use'],[a,a+1,'postfix: use old value, then change'],[a-1,a-1,'prefix: change first, then use'],[a,a-1,'postfix: use old value, then change']][v.op];
  return{svg:`<pre class="code">int a = ${a};\nint b = ${['++a','a++','--a','a--'][v.op]};</pre><pre class="out">b = ${R[0]}\na = ${R[1]}</pre>`,outs:[['b (value used)',R[0],''],['a (after)',R[1],'']],note:'<b>Why:</b> '+R[2]+'. '+(R[0]===R[1]?'So b and a end up equal.':'So b keeps the old value while a has already moved.')};}},
example:{title:'decrement version (book program, corrected output)',
 html:`<pre class="code">class IncDec {
    public static void main(String args[]) {
        int x = 5, y = 7, z, u;
        z = --y;      // y = 6, then z = 6
        u = x--;      // u = 5, then x = 4
        z--;          // z = 5
        System.out.println("x = " + x);
        System.out.println("y = " + y);
        System.out.println("z = " + z);
        System.out.println("u = " + u);
    }
}</pre>
<pre class="out">x = 4
y = 6
z = 5
u = 5</pre>
<p class="note">Your book prints y = 7 and z = 6 here, but --y does change y to 6, and z-- then makes z 5. Trace it line by line and you will get the values above.</p>`},
compare:{title:'Prefix vs postfix',intro:'Only the position of ++ changes.',
 items:[{label:'b = ++a;',html:'<pre class="code">a = 42;\nb = <mark class="d">++a</mark>;\n// same as: a = a + 1; b = a;</pre><pre class="out">a = 43, b = 43</pre>',effect:'increment <b>before</b> use.'},
  {label:'b = a++;',html:'<pre class="code">a = 42;\nb = <mark class="d">a++</mark>;\n// same as: b = a; a = a + 1;</pre><pre class="out">a = 43, b = 42</pre>',effect:'use <b>before</b> increment.'}],
 rule:'Operator before the variable: change first. After: use first.'},
quiz:[{q:'<code>int a = 10; int b = a++;</code> What are a and b?',options:['a=11, b=11','a=11, b=10','a=10, b=11','a=10, b=10'],answer:1,explain:'Postfix: b gets old 10, then a becomes 11.',miss:{0:'That would be ++a.',2:'a changes, not b.',3:'a does increase.'},hint:'Use, then change.'},
 {q:'<code>int a = 10; int b = --a;</code> b is:',options:['10','9','11','8'],answer:1,explain:'Prefix: a becomes 9 first.',miss:{0:'That is postfix.',2:'-- subtracts.',3:'Only 1 is subtracted.'},hint:'Change, then use.'},
 {q:'<code>b = ++a;</code> is equivalent to:',options:['b = a; a = a + 1;','a = a + 1; b = a;','b = a + 1;','a = b + 1;'],answer:1,explain:'Increment first, then assign.',miss:{0:'That is b = a++.',2:'a would not change.',3:'Wrong direction.'},hint:'Prefix.'}],
exam:[{q:'Q. Differentiate between prefix and postfix increment.',marks:'2 marks',a:'<p><b>Prefix (++a):</b> the variable is incremented first and the new value is used in the expression. <b>Postfix (a++):</b> the original value is used first and then the variable is incremented. Example: a = 42; b = ++a gives b = 43; b = a++ gives b = 42. In both, a becomes 43.</p>'},
 {q:'Q. Explain increment and decrement operators with a program.',marks:'5 marks',a:`<p>The <b>increment operator (++)</b> adds 1 to its operand and the <b>decrement operator (--)</b> subtracts 1. Each has two forms: <b>prefix</b> (change first, then use) and <b>postfix</b> (use first, then change). They are used in decision making and loops.</p>
<pre class="code">int x = 5, y = 7, z, u;
z = ++y;    // y = 8, z = 8
u = x++;    // u = 5, x = 6
z++;        // z = 9
System.out.println(x + " " + y + " " + z + " " + u);</pre>
<pre class="out">6 8 9 5</pre>
<table class="t"><tr><th>Increment</th><th>Decrement</th></tr><tr><td>Adds 1</td><td>Subtracts 1</td></tr><tr><td>Postfix: use original, then increase</td><td>Postfix: use original, then decrease</td></tr><tr><td>Prefix: increase, then use</td><td>Prefix: decrease, then use</td></tr></table>`}]
});

L({id:'java:1.3.2',source:'OOP Using Java, Module I, 1.3.2',
core:`<b>Relational operators</b> find the relationship between two values (equality and ordering): <code>==</code> equal to, <code>!=</code> not equal, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. The result is always a <b>boolean</b>, so they are used in <b>if</b> and <b>loop</b> conditions. With x = 10, y = 20: x == y is false, x != y true, x &lt; y true, y &lt;= x false. <b>Boolean logical operators</b> work only on boolean values: <code>&amp;</code> AND, <code>|</code> OR, <code>^</code> XOR, <code>!</code> NOT, short-circuit <code>&amp;&amp;</code> and <code>||</code>, assignments <code>&amp;=</code> <code>|=</code> <code>^=</code>, and the ternary <code>?:</code>. Truth table: A|B is true if either is true; A&amp;B only if both; A^B if exactly one is true; !A inverts. <b>Short-circuit</b>: <code>&amp;&amp;</code> skips the right side if the left is false; <code>||</code> skips it if the left is true.`,
terms:[['Relational operator','compares two values; gives boolean'],['Logical AND (&)','true only if both are true'],['Logical OR (|)','true if at least one is true'],['XOR (^)','true if exactly one is true'],['NOT (!)','inverts true/false'],['Short-circuit','&& / || skip the right side when the answer is already known']],
analogy:{title:'college admission rules',
 story:`<p>"Marks <b>&gt;=</b> 60" is a <b>relational</b> check: it compares and answers yes/no. "Marks &gt;= 60 <b>AND</b> fees paid" needs both. "Sports quota <b>OR</b> NCC certificate" needs at least one. "Day scholar <b>XOR</b> hosteller" means exactly one, not both. The clerk who sees "fees not paid" stops checking marks: that is <b>short-circuit</b>.</p>`,
 map:[['Marks >= 60','relational operator, gives true/false'],['Both conditions','&& / &'],['Either condition','|| / |'],['Exactly one','^ (XOR)'],['Clerk stops early','short-circuit &&']],
 limit:'a clerk might check anyway; with & (not &&) Java always checks both sides.'},
watch:{sim:'trace',intro:'Your book\'s BoolLogic program with x = true and y = false.',code:['boolean x = true;','boolean y = false;','boolean z = x | y;','boolean s = x & y;','boolean t = x ^ y;','boolean u = (!x & y) | (x & !y);','boolean v = !x;','System.out.println(z+" "+s+" "+t+" "+u+" "+v);'],
 steps:[{line:0,vars:{x:'true'}},{line:1,vars:{y:'false'}},
  {line:2,vars:{z:'true'},note:'<b>OR</b>: at least one is true → true.'},
  {line:3,vars:{s:'false'},note:'<b>AND</b>: both must be true; y is false → false.'},
  {line:4,vars:{t:'true'},note:'<b>XOR</b>: exactly one is true → true.'},
  {line:5,vars:{u:'true'},note:'(!x & y) = false & false = false; (x & !y) = true & true = true; false | true = <b>true</b>. This is the long way of writing XOR.'},
  {line:6,vars:{v:'false'},note:'<b>NOT</b> true = false.'},
  {line:7,out:'true false true true false',note:'Same results as the book\'s output.'}]},
tryit:{sim:'model',intro:'Set A and B, and pick an operator.',
 inputs:[{id:'a',label:'A',type:'toggle',value:true},{id:'b',label:'B',type:'toggle',value:false},{id:'op',label:'Operator',type:'select',options:['A | B (OR)','A & B (AND)','A ^ B (XOR)','!A (NOT)','A && B (short-circuit AND)','A || B (short-circuit OR)'],value:0}],
 compute:v=>{const A=v.a,B=v.b;const r=[A||B,A&&B,A!==B,!A,A&&B,A||B][v.op];const sc=(v.op===4&&!A)||(v.op===5&&A);
  const why=['OR is true if at least one side is true.','AND is true only if both sides are true.','XOR is true if exactly one side is true.','NOT flips A.','&& is AND, but if A is false it does not even look at B.','|| is OR, but if A is true it does not even look at B.'][v.op];
  return{svg:`<pre class="out" style="font-size:22px">A = ${A}   B = ${B}\n${['A | B','A & B','A ^ B','!A','A && B','A || B'][v.op]}  →  ${r}</pre>`,outs:[['Result',String(r),''],['B evaluated?',v.op===3?'not used':(sc?'No (short-circuit)':'Yes'),'']],note:'<b>Why:</b> '+why};}},
example:{title:'relational operators program from your book',
 html:`<pre class="code">public class RelationalOperator {
    public static void main(String args[]) {
        int x = 10, y = 20;
        System.out.println("x == y = " + (x == y));
        System.out.println("x != y = " + (x != y));
        System.out.println("x &gt; y = "  + (x &gt; y));
        System.out.println("x &lt; y = "  + (x &lt; y));
        System.out.println("y &gt;= x = " + (y &gt;= x));
        System.out.println("y &lt;= x = " + (y &lt;= x));
    }
}</pre>
<pre class="out">x == y = false
x != y = true
x &gt; y = false
x &lt; y = true
y &gt;= x = true
y &lt;= x = false</pre>
<table class="t"><tr><th>A</th><th>B</th><th>A|B</th><th>A&amp;B</th><th>A^B</th><th>!A</th></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td></tr><tr><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td></tr><tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td></tr></table>`},
compare:{title:'& vs && (why short-circuit matters)',intro:'Same condition, one character different.',
 items:[{label:'&',html:'<pre class="code">int d = 0;\nif (d != 0 <mark class="d">&amp;</mark> 10 / d &gt; 1) ...</pre><pre class="out">ArithmeticException: / by zero</pre>',effect:'& always evaluates <b>both</b> sides, so 10 / 0 runs and crashes.'},
  {label:'&&',html:'<pre class="code">int d = 0;\nif (d != 0 <mark class="d">&amp;&amp;</mark> 10 / d &gt; 1) ...</pre><pre class="out">(no error, condition is false)</pre>',effect:'&& sees the left side is false and <b>skips</b> the right side. No division happens.'}],
 rule:'Use && and || in conditions; they stop as soon as the answer is known.'},
quiz:[{q:'What is the type of <code>(5 &gt; 3)</code>?',options:['int','boolean','String','char'],answer:1,explain:'Relational operators return boolean.',miss:{0:'Not a number.',2:'No.',3:'No.'},hint:'true/false.'},
 {q:'<code>true ^ true</code> is:',options:['true','false','1','error'],answer:1,explain:'XOR is true only when exactly one is true.',miss:{0:'Both are true, so not exactly one.',2:'Java uses booleans.',3:'Valid.'},hint:'Exclusive.'},
 {q:'In <code>a &amp;&amp; b</code>, when is b NOT evaluated?',options:['When a is true','When a is false','Never','Always'],answer:1,explain:'If a is false the result must be false.',miss:{0:'Then b decides the result.',2:'It can be skipped.',3:'No.'},hint:'Answer already known.'},
 {q:'x = 10, y = 20. Which is true?',options:['x == y','x &gt; y','y &lt;= x','x != y'],answer:3,explain:'10 is not equal to 20.',miss:{0:'10 ≠ 20.',1:'10 is smaller.',2:'20 is not ≤ 10.'},hint:'Not equal.'}],
exam:[{q:'Q. List the relational operators in Java.',marks:'2 marks',a:'<p>Relational operators compare two values and return a boolean: <code>==</code> (equal to), <code>!=</code> (not equal to), <code>&gt;</code> (greater than), <code>&lt;</code> (less than), <code>&gt;=</code> (greater than or equal), <code>&lt;=</code> (less than or equal). They are used in if and loop conditions.</p>'},
 {q:'Q. Explain Boolean logical operators with a truth table and program.',marks:'5 marks',a:`<p>Boolean logical operators work only on boolean values and give a boolean: & (AND), | (OR), ^ (XOR), ! (NOT), && (short-circuit AND), || (short-circuit OR), &=, |=, ^=, ==, != and ?: (ternary).</p>
<table class="t"><tr><th>A</th><th>B</th><th>A|B</th><th>A&amp;B</th><th>A^B</th><th>!A</th></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td></tr><tr><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td></tr><tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td></tr><tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td></tr></table>
<pre class="code">boolean x = true, y = false;
System.out.println(x | y);   // true
System.out.println(x &amp; y);   // false
System.out.println(x ^ y);   // true
System.out.println(!x);      // false</pre>
<p>&& and || are short-circuit: they skip the right operand when the left already decides the result.</p>`}]
});

L({id:'java:1.3.3',source:'OOP Using Java, Module I, 1.3.3',
core:`Java has two <b>selection statements</b>: <b>if</b> and <b>switch</b>; they choose the path of execution at run time. <b>if</b> is the simplest decision statement: <code>if (condition) statement1; else statement2;</code> If the condition is true, statement1 runs; otherwise statement2 (else is optional). Book: <code>int a = 10; if (a &lt; 15) ...</code> prints "10 is less than 15" then "Outside if-block". <b>Nested if</b>: an if inside another if or else. Rule: an <b>else always belongs to the nearest if in the same block that has no else</b>. <b>if-else-if ladder</b>: conditions are tested <b>top to bottom</b>; the first true one runs and the rest are skipped; if none is true, the final <b>else</b> runs. Book: month = 10 gives "October is in the Autumn."; month = 13 gives "Bogus Month".`,
terms:[['Selection statement','chooses which code runs (if, switch)'],['Condition','a boolean expression'],['Nested if','if inside another if/else'],['Dangling else rule','else pairs with nearest unmatched if in the same block'],['if-else-if ladder','chain of conditions, first true wins']],
analogy:{title:'a railway junction',
 story:`<p>A train reaches a <b>junction</b>. The signal (condition) decides: green, go to platform 1 (if); red, go to platform 2 (else). A <b>ladder</b> is a series of junctions one after another: the train takes the <b>first</b> turn whose signal is green and never sees the later junctions. If no signal is green, it goes to the yard (final else).</p>`,
 map:[['Signal green/red','condition true/false'],['Platform 1','if block'],['Platform 2','else block'],['Series of junctions','if-else-if ladder'],['First green turn taken','first true condition runs, rest skipped'],['Yard','final else']],
 limit:'a train cannot go back; in a loop the program may come back to the same if again.'},
watch:{sim:'trace',intro:'The book\'s season ladder with month = 10. Watch which conditions are tested.',code:['int month = 10;','String season;','if (month == 12 || month == 1 || month == 2)','  season = "Winter";','else if (month == 3 || month == 4 || month == 5)','  season = "Spring";','else if (month == 6 || month == 7 || month == 8)','  season = "Summer";','else if (month == 9 || month == 10 || month == 11)','  season = "Autumn";','else','  season = "Bogus Month";','System.out.println("October is in the " + season + ".");'],
 steps:[{line:0,vars:{month:10}},{line:1,vars:{season:'(none)'}},
  {line:2,note:'Is 10 one of 12, 1, 2? <b>false</b>. Move down.'},
  {line:4,note:'Is 10 one of 3, 4, 5? <b>false</b>.'},
  {line:6,note:'6, 7, 8? <b>false</b>.'},
  {line:8,note:'9, 10, 11? <b>true</b>!'},
  {line:9,vars:{season:'"Autumn"'},note:'This branch runs. The final else is <b>skipped</b>: the ladder stops at the first true condition.'},
  {line:12,out:'October is in the Autumn.'}]},
tryit:{sim:'model',intro:'Change the month and watch which rung of the ladder runs.',
 inputs:[{id:'m',label:'month',min:0,max:14,step:1,value:10}],
 compute:v=>{const m=v.m;const s=[12,1,2].includes(m)?'Winter':[3,4,5].includes(m)?'Spring':[6,7,8].includes(m)?'Summer':[9,10,11].includes(m)?'Autumn':'Bogus Month';const tests=s==='Winter'?1:s==='Spring'?2:s==='Summer'?3:s==='Autumn'?4:4;
  return{svg:`<pre class="out" style="font-size:20px">month = ${m}\nseason = "${s}"</pre>`,outs:[['season',s,''],['Conditions tested',tests,'']],note:'<b>Why:</b> '+(s==='Bogus Month'?'none of the 4 conditions matched '+m+', so the final <b>else</b> ran.':'condition '+tests+' was the first true one, so the ladder stopped there'+(tests<4?' and never tested the rest.':'.'))};}},
example:{title:'if and nested if',
 html:`<pre class="code">class IfDemo {
    public static void main(String args[]) {
        int a = 10;
        if (a &lt; 15)
            System.out.println("10 is less than 15");
        System.out.println("Outside if-block");

        int y = 10, x = 25, z = 150, m = 0, n = 1, o = 2;
        if (y == 10) {
            if (x &lt; 20) m = n;
            if (z &gt; 100) n = o;    // this if ...
            else m = n;           // ... owns this else
        }
        else m = o;               // this else belongs to if (y == 10)
        System.out.println("m = " + m + ", n = " + n);
    }
}</pre>
<pre class="out">10 is less than 15
Outside if-block
m = 0, n = 2</pre>
<p class="note">x &lt; 20 is false, so m stays 0. z &gt; 100 is true, so n = o = 2.</p>`},
compare:{title:'Separate ifs vs an if-else-if ladder',intro:'Marks = 85. Only the word else changes.',
 items:[{label:'Separate ifs',html:'<pre class="code">if (marks &gt;= 80) System.out.println("A");\n<mark class="d">if</mark> (marks &gt;= 60) System.out.println("B");\n<mark class="d">if</mark> (marks &gt;= 40) System.out.println("C");</pre><pre class="out">A\nB\nC</pre>',effect:'every if is tested, so all three print.'},
  {label:'Ladder',html:'<pre class="code">if (marks &gt;= 80) System.out.println("A");\n<mark class="d">else if</mark> (marks &gt;= 60) System.out.println("B");\n<mark class="d">else if</mark> (marks &gt;= 40) System.out.println("C");</pre><pre class="out">A</pre>',effect:'the first true condition wins and the rest are skipped.'}],
 rule:'Use a ladder when only one choice should happen.'},
quiz:[{q:'In an if-else-if ladder, what happens after the first true condition?',options:['All later conditions are also tested','The rest of the ladder is skipped','The final else also runs','The program stops'],answer:1,explain:'Only one branch runs.',miss:{0:'No; it stops at the first true.',2:'else runs only if none is true.',3:'It continues after the ladder.'},hint:'First true wins.'},
 {q:'An else belongs to:',options:['The first if in the program','The nearest if in the same block that has no else','Any if','The outermost if'],answer:1,explain:'Book rule for nested ifs.',miss:{0:'No.',2:'No.',3:'Only if that is the nearest unmatched one in the same block.'},hint:'Nearest.'},
 {q:'With month = 13 in the book program, season is:',options:['Winter','Autumn','Bogus Month','null'],answer:2,explain:'No condition matches, so the final else runs.',miss:{0:'13 is not 12, 1 or 2.',1:'Not 9–11.',3:'The else gives it a value.'},hint:'Final else.'}],
exam:[{q:'Q. Write the syntax of if-else statement.',marks:'2 marks',a:'<pre class="code">if (condition)\n    statement1;\nelse\n    statement2;</pre><p>If the condition is true, statement1 is executed; otherwise statement2 is executed. The else part is optional.</p>'},
 {q:'Q. Explain if, nested if and if-else-if ladder with examples.',marks:'5 marks',a:`<p><b>if:</b> simplest decision statement; runs a statement only if the condition is true.</p><pre class="code">if (a &lt; 15) System.out.println("10 is less than 15");</pre>
<p><b>Nested if:</b> an if inside another if or else. An else always refers to the nearest if in the same block that is not already paired with an else.</p>
<pre class="code">if (y == 10) {
    if (z &gt; 100) n = o;
    else m = n;        // belongs to if (z &gt; 100)
} else m = o;          // belongs to if (y == 10)</pre>
<p><b>if-else-if ladder:</b> conditions are checked from top to bottom; the first true one runs and the rest are skipped; if none is true, the final else runs.</p>
<pre class="code">if (month == 12 || month == 1 || month == 2) season = "Winter";
else if (month &gt;= 3 &amp;&amp; month &lt;= 5) season = "Spring";
else season = "Other";</pre>`}]
});
L({id:'java:1.3.4',source:'OOP Using Java, Module I, 1.3.4',
core:`<b>Scanner</b> is a predefined class in the <b>java.util</b> package used to read input of primitive types (int, long, float, double) and strings from the user. It is the easiest way to accept input, but not the most efficient when time is critical (e.g. competitive programming). Steps: <code>import java.util.Scanner;</code> then <code>Scanner sc = new Scanner(System.in);</code> (System.in = keyboard). Methods: <code>nextLine()</code> (whole line String), <code>next()</code> (one word; <code>next().charAt(0)</code> for a char), <code>nextInt()</code>, <code>nextLong()</code>, <code>nextDouble()</code>, <code>nextFloat()</code>. To check what comes next, use <b>hasNextXYZ()</b> such as <code>hasNextInt()</code>, <code>hasNextFloat()</code>, <code>hasNextLine()</code>; they return true if the next token is that type. <b>Output</b> uses <code>System.out.println()</code> (prints and moves to a new line) and <code>System.out.print()</code> (stays on the same line); <code>+</code> joins text and values.`,
terms:[['Scanner','java.util class that reads input'],['System.in','standard input stream (keyboard)'],['Token','one word/number separated by spaces or new lines'],['nextInt()','reads the next token as an int'],['hasNextInt()','true if the next token is an int'],['println vs print','println adds a new line; print does not']],
analogy:{title:'a form clerk reading your answers',
 story:`<p>A clerk (Scanner) sits at the counter (System.in). You hand him slips one by one. He reads each slip as the kind of answer he is asked for: "read a name" (nextLine), "read your age as a number" (nextInt). Before reading, he can glance at the next slip: "Is this a number?" (hasNextInt). At the end he writes the result on the board (System.out.println).</p>`,
 map:[['Clerk at counter','Scanner sc = new Scanner(System.in)'],['"Read a name"','sc.nextLine()'],['"Read age as number"','sc.nextInt()'],['Glance at next slip','sc.hasNextInt()'],['Write on the board','System.out.println()']],
 limit:'a clerk can guess what you meant; Scanner throws an InputMismatchException if you type "abc" where it expects nextInt().'},
watch:{sim:'trace',intro:'The book\'s ScannerDemo1. Input typed: Rituj / M / 31 / 1234567890 / 78.',stackTitle:'Variables',heapTitle:'Input still waiting',
 code:['Scanner sc = new Scanner(System.in);','String name = sc.nextLine();','char gender = sc.next().charAt(0);','int age = sc.nextInt();','long mobileNo = sc.nextLong();','double cgpa = sc.nextDouble();','System.out.println("Name: " + name);','System.out.println("Age: " + age);','System.out.println("CGPA: " + cgpa);'],
 steps:[{line:0,vars:{sc:{ref:'in'}},heap:{in:{cls:'keyboard input',f:{next:'Rituj | M | 31 | 1234567890 | 78'}}},note:'A Scanner connected to the keyboard.'},
  {line:1,vars:{name:'"Rituj"'},heap:{in:{f:{next:'M | 31 | 1234567890 | 78'}}},note:'<b>nextLine()</b> reads the whole first line as a String.'},
  {line:2,vars:{gender:"'M'"},heap:{in:{f:{next:'31 | 1234567890 | 78'}}},note:'<b>next()</b> reads one word "M"; <b>charAt(0)</b> takes its first character.'},
  {line:3,vars:{age:31},heap:{in:{f:{next:'1234567890 | 78'}}},note:'<b>nextInt()</b> converts "31" to the int 31.'},
  {line:4,vars:{mobileNo:'1234567890'},heap:{in:{f:{next:'78'}}},note:'<b>nextLong()</b>: a 10-digit phone number needs long.'},
  {line:5,vars:{cgpa:'78.0'},heap:{in:{f:{next:'(empty)'}}},note:'<b>nextDouble()</b> reads 78 as 78.0.'},
  {line:6,out:'Name: Rituj'},{line:7,out:'Age: 31'},{line:8,out:'CGPA: 78.0',note:'println prints and moves to the next line.'}]},
tryit:{sim:'model',intro:'Type of input vs the method used. Choose what the user types and which method reads it.',
 inputs:[{id:'i',label:'User types',type:'select',options:['31','78.5','Rituj','1234567890123'],value:0},{id:'m',label:'Method',type:'select',options:['nextInt()','nextDouble()','next()','nextLong()'],value:0}],
 compute:v=>{const inp=['31','78.5','Rituj','1234567890123'][v.i];const m=['nextInt()','nextDouble()','next()','nextLong()'][v.m];
  const ok={0:{0:'31',1:'31.0',2:'"31"',3:'31'},1:{1:'78.5',2:'"78.5"'},2:{2:'"Rituj"'},3:{1:'1.234567890123E12',2:'"1234567890123"',3:'1234567890123'}}[v.i][v.m];
  const why=ok?'the token "'+inp+'" can be read as the type that '+m+' returns.':(v.i===3&&v.m===0?'1234567890123 is larger than the int maximum 2,147,483,647.':'"'+inp+'" is not a valid '+m.replace('next','').replace('()','').toLowerCase()+' token.')+' Check first with hasNext'+m.replace('next','').replace('()','')+'().';
  return{svg:`<pre class="code">Scanner sc = new Scanner(System.in);\nvar x = sc.${m};\nSystem.out.println(x);</pre><pre class="out">${ok||'Exception in thread "main" java.util.InputMismatchException'}</pre>`,outs:[['Result',ok?'Reads '+ok:'InputMismatchException','']],note:'<b>Why:</b> '+why};}},
example:{title:'average of numbers using hasNext (book ScannerDemo2)',
 html:`<pre class="code">import java.util.Scanner;
public class ScannerDemo2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        float addition = 0, count = 0;
        while (sc.hasNextFloat()) {        // is the next token a number?
            float num = sc.nextFloat();
            addition += num;
            count++;
        }
        float average = addition / count;
        System.out.println("Average: " + average);
    }
}</pre>
<p>Input: 15 18 16 25 25.6 18.9 22.5 (then end of input)</p>
<pre class="out">Average: 20.142857</pre>
<p class="note">The book's code uses hasNextInt()/nextInt(). With that version the loop would stop at 25.6 (not an int) and print 18.5. hasNextFloat() reads all seven values: 141.0 / 7 = 20.142857.</p>`},
compare:{title:'println vs print',intro:'Only "ln" changes.',
 items:[{label:'println',html:'<pre class="code">System.out.<mark class="d">println</mark>("Hi");\nSystem.out.<mark class="d">println</mark>("Java");</pre><pre class="out">Hi\nJava</pre>',effect:'moves to a new line after printing.'},
  {label:'print',html:'<pre class="code">System.out.<mark class="d">print</mark>("Hi");\nSystem.out.<mark class="d">print</mark>("Java");</pre><pre class="out">HiJava</pre>',effect:'stays on the same line.'}],
 rule:'print for parts of a line, println to finish the line.'},
quiz:[{q:'Which package contains Scanner?',options:['java.lang','java.util','java.io','java.awt'],answer:1,explain:'import java.util.Scanner;',miss:{0:'java.lang is automatic but Scanner is not in it.',2:'java.io has streams, not Scanner.',3:'awt is graphics.'},hint:'Utility classes.'},
 {q:'How do you read one character?',options:['sc.nextChar()','sc.next().charAt(0)','sc.nextLine(0)','sc.char()'],answer:1,explain:'There is no nextChar(); take the first character of next().',miss:{0:'Scanner has no nextChar().',2:'nextLine takes no argument.',3:'No such method.'},hint:'charAt.'},
 {q:'What does hasNextInt() return?',options:['The next int','true/false','A String','Nothing'],answer:1,explain:'It only checks; it does not read.',miss:{0:'That is nextInt().',2:'No.',3:'It returns boolean.'},hint:'has = check.'}],
exam:[{q:'Q. What is the Scanner class?',marks:'2 marks',a:'<p>Scanner is a predefined class in the java.util package used to take input of primitive types and strings from the user. Create it with <code>Scanner sc = new Scanner(System.in);</code> and read with nextInt(), nextDouble(), nextLong(), next(), nextLine().</p>'},
 {q:'Q. Write a program to read a student\'s name, age and marks using Scanner and print them.',marks:'5 marks',a:`<pre class="code">import java.util.Scanner;
public class StudentInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter name: ");
        String name = sc.nextLine();
        System.out.print("Enter age: ");
        int age = sc.nextInt();
        System.out.print("Enter marks: ");
        double marks = sc.nextDouble();
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Marks: " + marks);
    }
}</pre>
<p>Scanner is in java.util; System.in is the keyboard. nextLine() reads a line, nextInt() an int, nextDouble() a double. hasNextInt() etc. can check the type before reading. Output uses System.out.println().</p>`}]
});

L({id:'java:1.3.5',source:'OOP Using Java, Module I, 1.3.5',
core:`<b>switch</b> is Java's <b>multiway branch</b>: it compares one expression with several <b>case</b> values and jumps to the matching one; often better than a long if-else-if ladder. Each case usually ends with <b>break</b>; if none matches, <b>default</b> runs. Book: a for loop a = 0..4 with cases 0–3 prints "a is zero." to "a is three." and then "a is greater than 3." (default). <b>Loops</b>: (1) <b>while</b>: tests the condition <b>first</b> and repeats while it is true; <code>a = 1; while (a &lt; 6)</code> prints "Hello Java" 5 times. (2) <b>do-while</b>: runs the body <b>at least once</b> because the condition is at the <b>end</b>; with a = 7 and <code>while (a &lt; 6)</code> it still prints once. (3) <b>for</b>: puts initialisation, condition and increment in one line; <code>for (int a = 1; a &lt;= 20; a++) sum += a;</code> gives <b>Sum: 210</b>.`,
terms:[['switch','multiway branch on one value'],['case','one possible value to match'],['break','exits the switch (or loop)'],['default','runs when no case matches'],['Entry-controlled loop','condition checked before body (while, for)'],['Exit-controlled loop','condition checked after body (do-while)']],
analogy:{title:'a lift panel and laps on a track',
 story:`<p><b>switch</b> is a lift panel: press 3 and the lift goes straight to floor 3, not checking 1 and 2 on the way. If you press a floor that does not exist, it goes to the default floor.</p><p><b>Loops</b> are laps: <b>while</b> = the coach checks "still daylight?" before each lap. <b>do-while</b> = you run one lap first, then the coach checks. <b>for</b> = "start at lap 1, stop after lap 20, count up by 1" written on one board.</p>`,
 map:[['Floor buttons','case values'],['Lift stops at that floor','matching case runs'],['Non-existent floor','default'],['Check daylight before lap','while'],['Run first, then check','do-while'],['Board: start, stop, step','for (init; condition; update)']],
 limit:'without break a switch "falls through" into the next case, which a lift never does.'},
watch:{sim:'trace',intro:'The book\'s for loop that sums 1 to 20. Watch a and sum each pass (some passes skipped).',code:['int sum = 0;','for (int a = 1; a <= 20; a++) {','    sum = sum + a;','}','System.out.println("Sum: " + sum);'],
 steps:[{line:0,vars:{sum:0}},{line:1,vars:{a:1},note:'Initialisation runs once: a = 1. Test: 1 &lt;= 20 is true.'},
  {line:2,vars:{sum:1},note:'sum = 0 + 1 = 1'},{line:1,vars:{a:2},note:'a++ → 2; 2 &lt;= 20 true.'},{line:2,vars:{sum:3},note:'sum = 1 + 2 = 3'},
  {line:1,vars:{a:3}},{line:2,vars:{sum:6},note:'sum = 3 + 3 = 6'},
  {line:2,vars:{a:19,sum:190},note:'... many passes later: a = 19, sum = 190.'},
  {line:1,vars:{a:20},note:'a = 20; 20 &lt;= 20 is still true.'},{line:2,vars:{sum:210},note:'sum = 190 + 20 = 210'},
  {line:1,vars:{a:21},note:'a = 21; 21 &lt;= 20 is <b>false</b>, so the loop ends.'},
  {line:4,vars:{a:null},out:'Sum: 210',note:'a was declared in the for line, so it no longer exists here.'}]},
tryit:{sim:'model',intro:'Compare while and do-while with the same starting value.',
 inputs:[{id:'a',label:'Start value of a',min:0,max:10,step:1,value:1},{id:'k',label:'Loop',type:'select',options:['while (a < 6)','do { } while (a < 6)'],value:0}],
 compute:v=>{let a=v.a,n=0;if(v.k===0){while(a<6){n++;a++;}}else{do{n++;a++;}while(a<6);}
  return{svg:`<pre class="code">int a = ${v.a};\n${v.k===0?'while (a &lt; 6) {\n    System.out.println("Hello Java");\n    a++;\n}':'do {\n    System.out.println("Hello Java");\n    a++;\n} while (a &lt; 6);'}</pre><pre class="out">${'Hello Java\n'.repeat(n)||'(nothing printed)'}</pre>`,outs:[['Times printed',n,''],['a at the end',a,'']],
   note:'<b>Why:</b> '+(v.k===0?(v.a>=6?'while checks first; '+v.a+' &lt; 6 is false, so the body never runs.':'while checks before each pass; it runs for a = '+v.a+' to 5.'):(v.a>=6?'do-while runs the body <b>once</b> before checking, so it prints once even though '+v.a+' &lt; 6 is false.':'do-while runs, then checks; for a start below 6 it behaves like while.'))};}},
example:{title:'switch inside a loop (book SampleSwitch)',
 html:`<pre class="code">class SampleSwitch {
    public static void main(String args[]) {
        for (int a = 0; a &lt; 5; a++)
            switch (a) {
                case 0: System.out.println("a is zero.");  break;
                case 1: System.out.println("a is one.");   break;
                case 2: System.out.println("a is two.");   break;
                case 3: System.out.println("a is three."); break;
                default: System.out.println("a is greater than 3.");
            }
    }
}</pre>
<pre class="out">a is zero.
a is one.
a is two.
a is three.
a is greater than 3.</pre>
<p class="note">Your book says the switch expression can be float or double. In Java it cannot: switch works with int, char, byte, short, their wrappers, String and enum.</p>`},
compare:{title:'switch with and without break',intro:'a = 1. Only the break lines change.',
 items:[{label:'With break',html:'<pre class="code">switch (a) {\n  case 1: System.out.println("one"); <mark class="d">break;</mark>\n  case 2: System.out.println("two"); <mark class="d">break;</mark>\n  default: System.out.println("other");\n}</pre><pre class="out">one</pre>',effect:'break exits after the matching case.'},
  {label:'Without break',html:'<pre class="code">switch (a) {\n  case 1: System.out.println("one");\n  case 2: System.out.println("two");\n  default: System.out.println("other");\n}</pre><pre class="out">one\ntwo\nother</pre>',effect:'execution <b>falls through</b> into every case below the match.'}],
 rule:'End each case with break unless you want fall-through.'},
quiz:[{q:'Which loop always runs at least once?',options:['while','for','do-while','none'],answer:2,explain:'Its condition is at the end.',miss:{0:'while checks first.',1:'for checks first.',3:'do-while does.'},hint:'Condition at the end.'},
 {q:'Output of <code>int s=0; for(int i=1;i&lt;=4;i++) s+=i; System.out.print(s);</code>',options:['4','10','15','0'],answer:1,explain:'1+2+3+4 = 10.',miss:{0:'That is the last i.',2:'That would be up to 5.',3:'The loop runs 4 times.'},hint:'Add 1 to 4.'},
 {q:'When does <b>default</b> run in a switch?',options:['Always','When no case matches','When the first case matches','Never'],answer:1,explain:'Default handles unmatched values.',miss:{0:'Only without a match (or by fall-through).',2:'No.',3:'It can run.'},hint:'Otherwise.'}],
exam:[{q:'Q. Differentiate between while and do-while loops.',marks:'2 marks',a:'<p><b>while</b> checks the condition before the body (entry-controlled), so the body may not run at all. <b>do-while</b> checks the condition after the body (exit-controlled), so the body runs at least once. Example: with a = 7, <code>while(a&lt;6)</code> prints nothing, but <code>do{...}while(a&lt;6)</code> prints once.</p>'},
 {q:'Q. Explain switch statement and the three loops of Java with examples.',marks:'10 marks',a:`<p><b>switch:</b> a multiway branch. The expression is compared with each case; the matching case runs; break exits; default runs if none matches.</p>
<pre class="code">switch (a) {
  case 0: System.out.println("zero"); break;
  case 1: System.out.println("one");  break;
  default: System.out.println("greater");
}</pre>
<p><b>while loop:</b> repeats while the condition is true; condition tested first.</p><pre class="code">int a = 1;
while (a &lt; 6) { System.out.println("Hello Java"); a++; }   // 5 times</pre>
<p><b>do-while loop:</b> body runs at least once; condition at the end.</p><pre class="code">int a = 7;
do { System.out.println("Hello Java"); a++; } while (a &lt; 6);   // once</pre>
<p><b>for loop:</b> initialisation, condition and update in one line.</p><pre class="code">int sum = 0;
for (int a = 1; a &lt;= 20; a++) sum = sum + a;
System.out.println("Sum: " + sum);   // Sum: 210</pre>`}]
});

L({id:'java:1.3.6',source:'OOP Using Java, Module I, 1.3.6',
core:`An <b>array</b> is a group of <b>like-typed</b> variables referred to by a <b>common name</b>. Java arrays are <b>objects</b> created with <code>new</code>; elements are stored in contiguous locations and accessed by an <b>index starting at 0</b>; <code>arr.length</code> gives the size. Declaring needs a <b>type</b> and a <b>name</b>: <code>int[] arr; arr = new int[5];</code> then <code>arr[0] = 10; ... arr[4] = 50;</code>. Arrays can hold primitives or <b>object references</b>: <code>Student[] arr = new Student[5]; arr[0] = new Student(1,"Nandika");</code>. <b>Multidimensional arrays</b> are arrays of arrays: <code>int arr[][] = {{2,7,9},{3,6,1},{7,4,2}};</code> printed with nested loops. <b>Methods</b> are named blocks of code inside a class with a return type, name and parameter list; they are called to reuse code and can take arrays as parameters.`,
terms:[['Array','fixed-size group of same-type elements, one name'],['Index','position number, starting at 0'],['length','number of elements (a field, no brackets)'],['Array of objects','array of references; each element needs its own new'],['2D array','array whose elements are arrays (rows × columns)'],['Method','named, reusable block: returnType name(params) { }']],
analogy:{title:'hostel rooms on a corridor',
 story:`<p>A hostel corridor (array) has rooms numbered <b>0, 1, 2, 3, 4</b>, all the same size (same type). The corridor has one name, "Block A" (array name). Room 2's resident is <code>blockA[2]</code>. A building with several floors, each floor a corridor, is a <b>2D array</b>: <code>building[floor][room]</code>. An array of objects is like a corridor of <b>name boards</b>: each board points to a student who lives elsewhere.</p>`,
 map:[['Corridor "Block A"','array name arr'],['Room numbers from 0','index 0 .. length-1'],['Same-size rooms','like-typed elements'],['Floors × rooms','2D array arr[row][col]'],['Name board pointing to a student','reference in an array of objects']],
 limit:'a hostel can add rooms; a Java array\'s size is fixed once created.'},
watch:{sim:'trace',intro:'Create an int array and fill it, as in the book.',code:['int[] arr;','arr = new int[5];','arr[0] = 10;','arr[1] = 20;','arr[2] = 30;','arr[3] = 40;','arr[4] = 50;','for (int i = 0; i < arr.length; i++)','    System.out.println("Element " + i + " : " + arr[i]);'],
 steps:[{line:0,vars:{arr:'(not created)'},note:'Declares a reference that can point to an int array.'},
  {line:1,vars:{arr:{ref:'A'}},heap:{A:{cls:'int[5]',f:{'[0]':0,'[1]':0,'[2]':0,'[3]':0,'[4]':0}}},note:'<b>new int[5]</b> creates an array object with 5 slots, all 0 by default.'},
  {line:2,heap:{A:{f:{'[0]':10}}},note:'Index 0 is the <b>first</b> element.'},{line:3,heap:{A:{f:{'[1]':20}}}},{line:4,heap:{A:{f:{'[2]':30}}}},{line:5,heap:{A:{f:{'[3]':40}}}},
  {line:6,heap:{A:{f:{'[4]':50}}},note:'Index 4 is the <b>last</b> (length − 1). arr[5] would throw ArrayIndexOutOfBoundsException.'},
  {line:8,vars:{i:0},out:'Element 0 : 10',note:'The loop runs i = 0 to 4 (i &lt; arr.length).'},
  {line:8,vars:{i:4},out:'Element 1 : 20\nElement 2 : 30\nElement 3 : 40\nElement 4 : 50',note:'All five printed.'}]},
tryit:{sim:'model',intro:'Change the index you read from an array of size 5.',
 inputs:[{id:'i',label:'Index',min:-1,max:6,step:1,value:2}],
 compute:v=>{const a=[10,20,30,40,50];const ok=v.i>=0&&v.i<5;
  return{svg:`<svg viewBox="0 0 520 120">${a.map((x,k)=>`<rect x="${20+k*96}" y="30" width="86" height="50" rx="6" fill="${k===v.i?'#e8f3ea':'#fff'}" stroke="${k===v.i?'#3f8f5b':'#555'}" stroke-width="${k===v.i?3:1.5}"/><text x="${63+k*96}" y="62" text-anchor="middle" font-size="18">${x}</text><text x="${63+k*96}" y="104" text-anchor="middle" font-size="13" fill="#555">[${k}]</text>`).join('')}</svg>`,
   outs:[['arr['+v.i+']',ok?a[v.i]:'ArrayIndexOutOfBoundsException','']],note:'<b>Why:</b> '+(ok?'valid indexes are 0 to length − 1 = 4.':'index '+v.i+' is outside 0..4, so Java stops the program with an exception instead of reading random memory (unlike C).')};}},
example:{title:'array of objects, 2D array and a method',
 html:`<pre class="code">class Student {
    int roll_no; String name;
    Student(int r, String n) { roll_no = r; name = n; }
}
public class Demo {
    static int total(int[] m) {              // method that takes an array
        int s = 0;
        for (int i = 0; i &lt; m.length; i++) s += m[i];
        return s;
    }
    public static void main(String[] args) {
        Student[] arr = new Student[2];       // 2 empty references
        arr[0] = new Student(1, "Nandika");
        arr[1] = new Student(2, "Ravi");
        for (int i = 0; i &lt; arr.length; i++)
            System.out.println("Element at " + i + " : " + arr[i].roll_no + " " + arr[i].name);

        int g[][] = { {2,7,9}, {3,6,1}, {7,4,2} };
        for (int r = 0; r &lt; 3; r++) {
            for (int c = 0; c &lt; 3; c++) System.out.print(g[r][c] + " ");
            System.out.println();
        }
        System.out.println("Total = " + total(new int[]{10, 20, 30}));
    }
}</pre>
<pre class="out">Element at 0 : 1 Nandika
Element at 1 : 2 Ravi
2 7 9
3 6 1
7 4 2
Total = 60</pre>`},
compare:{title:'Array of int vs array of objects',intro:'What does new create?',
 items:[{label:'int[]',html:'<pre class="code">int[] a = new int[3];\nSystem.out.println(a[0]);</pre><pre class="out"><mark class="d">0</mark></pre>',effect:'the values themselves are stored; default 0.'},
  {label:'Student[]',html:'<pre class="code">Student[] s = new Student[3];\nSystem.out.println(s[0]);</pre><pre class="out"><mark class="d">null</mark></pre>',effect:'only <b>references</b> are created, all null. Each element needs its own <code>new Student(...)</code>.'}],
 rule:'An object array holds arrows, not objects.'},
quiz:[{q:'For <code>int[] a = new int[5];</code> the last valid index is:',options:['5','4','6','0'],answer:1,explain:'Indexes 0 to length − 1.',miss:{0:'a[5] is out of bounds.',2:'No.',3:'That is the first.'},hint:'Starts at 0.'},
 {q:'What does <code>new Student[3]</code> create?',options:['3 Student objects','3 null references','1 Student','An error'],answer:1,explain:'Only the array of references.',miss:{0:'Objects need separate new calls.',2:'No.',3:'It is valid.'},hint:'Arrows.'},
 {q:'<code>int g[][]={{2,7,9},{3,6,1}}; g[1][2]</code> is:',options:['7','6','1','9'],answer:2,explain:'Row 1 is {3,6,1}; column 2 is 1.',miss:{0:'That is g[0][1].',1:'That is g[1][1].',3:'That is g[0][2].'},hint:'Second row, third column.'}],
exam:[{q:'Q. What is an array? How is it declared in Java?',marks:'2 marks',a:'<p>An array is a group of like-typed variables referred to by a common name; elements are accessed by an index starting from 0. Declaration and creation: <code>int[] arr; arr = new int[5];</code> or <code>int[] arr = {10, 20, 30};</code> arr.length gives its size.</p>'},
 {q:'Q. Explain one-dimensional, multidimensional arrays and arrays of objects with examples.',marks:'5 marks',a:`<p><b>One-dimensional array:</b> a list of same-type elements.</p><pre class="code">int[] arr = new int[5];
arr[0] = 10; arr[1] = 20;
for (int i = 0; i &lt; arr.length; i++) System.out.println(arr[i]);</pre>
<p><b>Array of objects:</b> holds references; each element must be created.</p><pre class="code">Student[] s = new Student[5];
s[0] = new Student(1, "Nandika");</pre>
<p><b>Multidimensional array:</b> an array of arrays (rows and columns).</p><pre class="code">int arr[][] = { {2,7,9}, {3,6,1}, {7,4,2} };
System.out.println(arr[1][2]);   // 1</pre>
<p>Arrays in Java are objects, have a fixed size, and give ArrayIndexOutOfBoundsException for an invalid index.</p>`}]
});
L({id:'java:1.4.1',source:'OOP Using Java, Module I, 1.4 and 1.4.1',
core:`Topic 1.4: <b>inheritance</b> (one of the four OOP principles with encapsulation, abstraction and polymorphism) lets a new class, the <b>subclass / derived class</b>, inherit fields and methods from an existing <b>superclass / base class</b>. It promotes code reuse and a natural hierarchy; the subclass can extend or <b>override</b> the parent's behaviour. 1.4.1: <b>five types</b> of inheritance: (1) <b>Single</b>: one subclass from one superclass. (2) <b>Multilevel</b>: X → Y → Z, where Y is both a child and a parent ("Welcome to Java"). (3) <b>Hierarchical</b>: one superclass X for several subclasses Y, Z, U. (4) <b>Multiple</b>: one class with several parents; Java allows it <b>only through interfaces</b>. (5) <b>Hybrid</b>: a mix; also only through interfaces. <b>Method overriding</b>: when a subclass has the <b>same method</b> (same name and parameters) as its parent and gives its own specific implementation. Book: Bank.getRateOfInterest() returns 0; SBI overrides it to return <b>10</b>, ICICI <b>9</b>, AXIS <b>13</b>. (Final classes, named in this heading, are explained in 1.4.3.)`,
terms:[['Single','A → B'],['Multilevel','A → B → C'],['Hierarchical','A → B, A → C, A → D'],['Multiple','A + B → C (interfaces only in Java)'],['Hybrid','combination of types (interfaces only)'],['Overriding','subclass redefines a parent method with the same signature']],
analogy:{title:'bank rules and branch rules',
 story:`<p>RBI (the parent) says every bank must "tell customers the rate of interest". Each bank (child) follows that same rule but gives its <b>own answer</b>: SBI says 10%, ICICI 9%, Axis 13%. The question is the same (same method), the answer is specific to each bank (overriding).</p>`,
 map:[['RBI rule "tell rate"','Bank.getRateOfInterest()'],['SBI, ICICI, Axis','subclasses that extend Bank'],['Each bank\'s own rate','overridden method bodies'],['Same question asked','same name and parameters']],
 limit:'RBI is a regulator, not a parent bank; in Java the child really inherits the parent\'s code.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The five types of inheritance, and method overriding with the Bank example.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Types of inheritance'},
  {id:'sA',kind:'box',x:150,y:150,w:110,h:46,text:'A',size:18,o:0,s:.6,fill:'#e6eef6'},
  {id:'sB',kind:'box',x:150,y:270,w:110,h:46,text:'B',size:18,o:0,s:.6,fill:'#eaf2e6'},
  {id:'sF',kind:'flow',from:'sB',to:'sA',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'sT',kind:'text',x:150,y:340,size:15,text:'1 Single',o:0},
  {id:'mX',kind:'box',x:380,y:120,w:110,h:44,text:'X',size:18,o:0,s:.6,fill:'#e6eef6'},
  {id:'mY',kind:'box',x:380,y:205,w:110,h:44,text:'Y',size:18,o:0,s:.6,fill:'#eaf2e6'},
  {id:'mZ',kind:'box',x:380,y:290,w:110,h:44,text:'Z',size:18,o:0,s:.6,fill:'#fff6dc'},
  {id:'mF1',kind:'flow',from:'mY',to:'mX',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'mF2',kind:'flow',from:'mZ',to:'mY',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'mT',kind:'text',x:380,y:340,size:15,text:'2 Multilevel',o:0},
  {id:'hX',kind:'box',x:700,y:150,w:110,h:46,text:'X',size:18,o:0,s:.6,fill:'#e6eef6'},
  {id:'hY',kind:'box',x:590,y:270,w:90,h:46,text:'Y',size:18,o:0,s:.6,fill:'#eaf2e6'},
  {id:'hZ',kind:'box',x:700,y:270,w:90,h:46,text:'Z',size:18,o:0,s:.6,fill:'#fff6dc'},
  {id:'hU',kind:'box',x:810,y:270,w:90,h:46,text:'U',size:18,o:0,s:.6,fill:'#f8e3dc'},
  {id:'hF1',kind:'flow',from:'hY',to:'hX',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'hF2',kind:'flow',from:'hZ',to:'hX',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'hF3',kind:'flow',from:'hU',to:'hX',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'hT',kind:'text',x:700,y:340,size:15,text:'3 Hierarchical',o:0},
  {id:'mu',kind:'box',x:300,y:410,w:300,h:50,text:'4 Multiple: interfaces only',size:15,o:0,s:.6,fill:'#f8e3dc'},
  {id:'hy',kind:'box',x:660,y:410,w:300,h:50,text:'5 Hybrid: interfaces only',size:15,o:0,s:.6,fill:'#f8e3dc'},
  {id:'bk',kind:'box',x:480,y:140,w:300,h:64,text:'Bank',sub:'getRateOfInterest() → 0',o:0,s:.6,fill:'#e6eef6'},
  {id:'b1',kind:'box',x:200,y:300,w:220,h:64,text:'SBI',sub:'overrides → 10',o:0,s:.6,fill:'#eaf2e6'},
  {id:'b2',kind:'box',x:480,y:300,w:220,h:64,text:'ICICI',sub:'overrides → 9',o:0,s:.6,fill:'#fff6dc'},
  {id:'b3',kind:'box',x:760,y:300,w:220,h:64,text:'AXIS',sub:'overrides → 13',o:0,s:.6,fill:'#f8e3dc'},
  {id:'k1',kind:'flow',from:'b1',to:'bk',art:'dot',n:1,period:1.3,o:0},
  {id:'k2',kind:'flow',from:'b2',to:'bk',art:'dot',n:1,period:1.3,arc:0,o:0},
  {id:'k3',kind:'flow',from:'b3',to:'bk',art:'dot',n:1,period:1.3,o:0},
  {id:'ov',kind:'text',x:480,y:420,size:15,text:'same name + same parameters, own body in the subclass',o:0}
 ],
 steps:[
  {cap:'<b>Single</b>: one subclass B from one superclass A. <b>Multilevel</b>: X → Y → Z, so Y is both a child and a parent.',
   to:{sA:{o:1,s:1,d:.2},sB:{o:1,s:1,d:.4},sF:{o:1,d:.6},sT:{o:1,d:.6},mX:{o:1,s:1,d:1},mY:{o:1,s:1,d:1.2},mZ:{o:1,s:1,d:1.4},mF1:{o:1,d:1.5},mF2:{o:1,d:1.6},mT:{o:1,d:1.6}}},
  {cap:'<b>Hierarchical</b>: one superclass X is the parent of several subclasses Y, Z and U.',
   to:{hX:{o:1,s:1,d:.2},hY:{o:1,s:1,d:.4},hZ:{o:1,s:1,d:.5},hU:{o:1,s:1,d:.6},hF1:{o:1,d:.8},hF2:{o:1,d:.9},hF3:{o:1,d:1},hT:{o:1,d:1}}},
  {cap:'<b>Multiple</b> (several parents) and <b>Hybrid</b> (a mix) are allowed in Java <b>only through interfaces</b>, not classes.',
   to:{mu:{o:1,s:1,d:.2,hl:1},hy:{o:1,s:1,d:.6,hl:1}}},
  {cap:'<b>Method overriding</b>: a subclass gives its own body for a parent method with the same name and parameters. Bank returns 0; SBI returns 10, ICICI 9, AXIS 13.',
   to:{title:{text:'Method overriding'},sA:{o:0},sB:{o:0},sF:{o:0},sT:{o:0},mX:{o:0},mY:{o:0},mZ:{o:0},mF1:{o:0},mF2:{o:0},mT:{o:0},hX:{o:0},hY:{o:0},hZ:{o:0},hU:{o:0},hF1:{o:0},hF2:{o:0},hF3:{o:0},hT:{o:0},mu:{o:0,hl:0},hy:{o:0,hl:0},bk:{o:1,s:1,d:.2},b1:{o:1,s:1,d:.6},b2:{o:1,s:1,d:.8},b3:{o:1,s:1,d:1},k1:{o:1,d:1.2},k2:{o:1,d:1.3},k3:{o:1,d:1.4},ov:{o:1,d:1.8}}}
 ]},
tryit:{sim:'model',intro:'Which getRateOfInterest() runs? Pick the object.',
 inputs:[{id:'o',label:'Object created',type:'select',options:['new Bank()','new SBI()','new ICICI()','new AXIS()'],value:1},{id:'ov',label:'Child overrides the method',type:'toggle',value:true}],
 compute:v=>{const names=['Bank','SBI','ICICI','AXIS'];const own=[0,10,9,13];const r=(v.o===0||!v.ov)?0:own[v.o];
  return{svg:`<pre class="code">class Bank { int getRateOfInterest() { return 0; } }\nclass ${names[v.o===0?1:v.o]} extends Bank {\n${v.ov?'    <mark class="d">int getRateOfInterest() { return '+own[v.o===0?1:v.o]+'; }</mark>':'    // no override'}\n}\nBank b = ${['new Bank()','new SBI()','new ICICI()','new AXIS()'][v.o]};\nSystem.out.println(b.getRateOfInterest());</pre><pre class="out">${r}</pre>`,outs:[['Rate printed',r,'%']],
   note:'<b>Why:</b> '+(v.o===0?'the object is a plain Bank, so the parent version runs.':(v.ov?'the object is '+names[v.o]+' and it has its own version, so the child\'s method runs, even through a Bank reference.':'the child did not override, so it inherits Bank\'s method and returns 0.'))};}},
example:{title:'multilevel inheritance and overriding (book programs, fixed to compile)',
 html:`<pre class="code">class X { public void print_Welcome() { System.out.println("Welcome"); } }
class Y extends X { public void print_to() { System.out.println("to"); } }
class Z extends Y { public void print_Java() { System.out.println("Java"); } }

class Bank  { int getRateOfInterest() { return 0; } }
class SBI   extends Bank { int getRateOfInterest() { return 10; } }
class ICICI extends Bank { int getRateOfInterest() { return 9; } }
class AXIS  extends Bank { int getRateOfInterest() { return 13; } }

public class Main {
    public static void main(String[] args) {
        Z g = new Z();          // Z inherits from Y and X
        g.print_Welcome(); g.print_to(); g.print_Java();
        SBI s = new SBI(); ICICI i = new ICICI(); AXIS a = new AXIS();
        System.out.println("SBI Rate of Interest: " + s.getRateOfInterest());
        System.out.println("ICICI Rate of Interest: " + i.getRateOfInterest());
        System.out.println("AXIS Rate of Interest: " + a.getRateOfInterest());
    }
}</pre>
<pre class="out">Welcome
to
Java
SBI Rate of Interest: 10
ICICI Rate of Interest: 9
AXIS Rate of Interest: 13</pre>
<p class="note">The book's multilevel code creates <code>new two()</code> and calls print_Java() without defining class Z; class Z is added here so it compiles.</p>`},
compare:{title:'Inherited vs overridden method',intro:'Only the child body changes.',
 items:[{label:'Inherited',html:'<pre class="code">class SBI extends Bank {\n  <mark class="d">// nothing here</mark>\n}\nnew SBI().getRateOfInterest()</pre><pre class="out">0</pre>',effect:'SBI uses the parent\'s method as it is.'},
  {label:'Overridden',html:'<pre class="code">class SBI extends Bank {\n  <mark class="d">int getRateOfInterest() { return 10; }</mark>\n}\nnew SBI().getRateOfInterest()</pre><pre class="out">10</pre>',effect:'same name and parameters in the child: the child\'s version replaces the parent\'s for SBI objects.'}],
 rule:'Overriding = same signature, new body, in a subclass.'},
quiz:[{q:'Class Z extends Y, and Y extends X. This is:',options:['Single','Multilevel','Hierarchical','Multiple'],answer:1,explain:'A chain of levels.',miss:{0:'Single is one level.',2:'Hierarchical is one parent with many children.',3:'Multiple is many parents for one child.'},hint:'Chain.'},
 {q:'How does Java support multiple inheritance?',options:['With classes','Only through interfaces','It is not possible at all','With final classes'],answer:1,explain:'Book: only through interfaces.',miss:{0:'Not allowed with classes.',2:'Interfaces allow it.',3:'Final classes cannot even be extended.'},hint:'implements.'},
 {q:'Method overriding requires the child method to have:',options:['A different name','The same name and parameters','Different parameters','The static keyword'],answer:1,explain:'Same signature, own body.',miss:{0:'Then it is a new method.',2:'That is overloading.',3:'Static methods are hidden, not overridden.'},hint:'Same signature.'}],
exam:[{q:'Q. What is method overriding?',marks:'2 marks',a:'<p>If a subclass has a method with the same name and parameters as a method in its parent class and gives its own implementation, it is called method overriding. Example: Bank.getRateOfInterest() returns 0, while SBI overrides it to return 10 and ICICI to return 9. It supports runtime polymorphism.</p>'},
 {q:'Q. Explain the types of inheritance in Java with diagrams.',marks:'10 marks',a:`<p><b>1. Single:</b> one subclass inherits one superclass.</p><pre class="diagram">A ──▶ B</pre>
<p><b>2. Multilevel:</b> a derived class acts as base for another class.</p><pre class="diagram">X ──▶ Y ──▶ Z</pre><pre class="code">class Y extends X { }  class Z extends Y { }</pre>
<p><b>3. Hierarchical:</b> one superclass, many subclasses.</p><pre class="diagram">      X
   ┌──┼──┐
   Y  Z  U</pre>
<p><b>4. Multiple:</b> one class, many parents. Not allowed with classes in Java; achieved through interfaces.</p><pre class="diagram">X(interface)  Y(interface)
       └────┬────┘
            Z</pre><pre class="code">class Z implements X, Y { }</pre>
<p><b>5. Hybrid:</b> combination of two or more types; only through interfaces in Java.</p>
<p>Inheritance gives code reuse; the subclass can add new members and override parent methods.</p>`}]
});

L({id:'java:1.4.2',source:'OOP Using Java, Module I, 1.4.2',
core:`An <b>abstract class</b> is a class declared with the <b>abstract</b> keyword. It can have both <b>abstract methods</b> (no body, just a declaration ending in <code>;</code>) and <b>non-abstract</b> methods (with a body). Points from the book: (1) an abstract class <b>cannot be instantiated</b>: <code>new ABC()</code> gives "ABC is abstract; cannot be instantiated". (2) It can have <b>final methods</b>, which subclasses inherit but cannot override. (3) Like an interface, it can have <b>static methods</b>, called with the class name: <code>Helper.demofun()</code> prints "Welcome to Java". A concrete subclass that <code>extends</code> it must give bodies for all abstract methods, and an abstract-class <b>reference</b> can point to a subclass object: <code>Base b = new Derived();</code>.`,
terms:[['abstract class','incomplete class; cannot be created with new'],['abstract method','declared without a body; subclass must implement it'],['Concrete class','normal class that can be instantiated'],['final method','cannot be overridden'],['static method','belongs to the class; called with ClassName.method()']],
analogy:{title:'a blank admission form template',
 story:`<p>The university sends every college a <b>form template</b> with some parts filled ("University name", "Rules") and some boxes marked "college must fill" (abstract methods). You cannot admit a student on the bare template (cannot instantiate). Each college fills in the empty boxes (subclass implements them) and then uses its own form. The rules section is locked (final method).</p>`,
 map:[['Template with empty boxes','abstract class'],['"College must fill" box','abstract method'],['Pre-filled section','non-abstract method'],['Locked rules section','final method'],['College\'s completed form','concrete subclass object']],
 limit:'a template could still be photocopied and used by mistake; Java simply refuses new on an abstract class.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Abstract classes: what they may contain, and what you cannot do with them.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Abstract classes'},
  {id:'ac',kind:'box',x:480,y:170,w:440,h:80,text:'abstract class Shape',o:0,s:.6,fill:'#e6eef6'},
  {id:'am',kind:'box',x:300,y:290,w:300,h:64,text:'abstract void draw();',sub:'no body',size:16,o:0,s:.6,fill:'#f8e3dc'},
  {id:'cm',kind:'box',x:660,y:290,w:300,h:64,text:'void show() { … }',sub:'has a body',size:16,o:0,s:.6,fill:'#eaf2e6'},
  {id:'nw',kind:'text',x:480,y:390,size:18,text:'new Shape();',o:0},
  {id:'nx',art:'cross',x:640,y:390,s:.6,o:0},
  {id:'er',kind:'text',x:480,y:430,size:14,text:'"Shape is abstract; cannot be instantiated"',o:0},
  {id:'fm',kind:'box',x:300,y:270,w:320,h:64,text:'final methods',sub:'inherited, not overridable',o:0,s:.6,fill:'#fff6dc'},
  {id:'sm',kind:'box',x:660,y:270,w:320,h:64,text:'static methods',sub:'Helper.demofun()',o:0,s:.6,fill:'#e6eef6'},
  {id:'so',kind:'text',x:660,y:340,size:14,text:'prints "Welcome to Java"',o:0},
  {id:'ab',kind:'box',x:480,y:140,w:300,h:60,text:'Base (abstract)',o:0,s:.6,fill:'#e6eef6'},
  {id:'dv',kind:'box',x:480,y:300,w:300,h:64,text:'Derived',sub:'gives bodies for all abstract methods',o:0,s:.6,fill:'#eaf2e6'},
  {id:'dl',kind:'flow',from:'dv',to:'ab',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'rf',kind:'text',x:480,y:400,size:18,text:'Base b = new Derived();',o:0}
 ],
 steps:[
  {cap:'An <b>abstract class</b> is declared with the <b>abstract</b> keyword. It can mix <b>abstract methods</b> (no body, ends in ;) and normal methods with a body.',
   to:{ac:{o:1,s:1,d:.2},am:{o:1,s:1,d:.7},cm:{o:1,s:1,d:1.1}}},
  {cap:'You <b>cannot instantiate</b> it: new on an abstract class gives "is abstract; cannot be instantiated".',
   to:{nw:{o:1,d:.2},nx:{o:1,d:.7},er:{o:1,d:1}}},
  {cap:'It can have <b>final methods</b> (inherited but not overridden) and <b>static methods</b> called with the class name, like Helper.demofun().',
   to:{am:{o:0},cm:{o:0},nw:{o:0},nx:{o:0},er:{o:0},fm:{o:1,s:1,d:.2},sm:{o:1,s:1,d:.6},so:{o:1,d:1}}},
  {cap:'A concrete subclass must give bodies for <b>all</b> abstract methods. An abstract-class <b>reference</b> can point to a subclass object.',
   to:{ac:{o:0},fm:{o:0},sm:{o:0},so:{o:0},ab:{o:1,s:1,d:.2},dv:{o:1,s:1,d:.5},dl:{o:1,d:.8},rf:{o:1,d:1.3}}}
 ]},
tryit:{sim:'model',intro:'Try different lines with <code>abstract class Base</code>. Does it compile?',
 inputs:[{id:'k',label:'Line of code',type:'select',options:['Base b = new Base();','Base b = new Derived();','Helper.demofun();   (static in abstract class)','class Derived extends Base { }  (Base has abstract void run();)','abstract void run() { }'],value:0}],
 compute:v=>{const R=[['Compile error','Base is abstract; cannot be instantiated.'],['Compiles','an abstract reference may point to a concrete subclass object.'],['Compiles','static methods belong to the class, so no object is needed: prints "Welcome to Java".'],['Compile error','Derived is not abstract and does not override abstract method run(). It must implement it or be declared abstract.'],['Compile error','an abstract method cannot have a body; write abstract void run();']][v.k];
  return{svg:`<pre class="out" style="font-size:18px">${R[0]}</pre>`,outs:[['Result',R[0],'']],note:'<b>Why:</b> '+R[1]};}},
example:{title:'abstract class with abstract, normal, final and static methods',
 html:`<pre class="code">abstract class Base {
    abstract void area();                    // no body
    final void fun() {                       // final: cannot be overridden
        System.out.println("Welcome to Java");
    }
    static void info() { System.out.println("static in abstract class"); }
}
class Derived extends Base {
    void area() { System.out.println("Area = 25"); }   // must implement
}
public class GFG {
    public static void main(String args[]) {
        Base b = new Derived();     // reference of abstract type
        b.fun();
        b.area();
        Base.info();
        // Base x = new Base();     // error: Base is abstract
    }
}</pre>
<pre class="out">Welcome to Java
Area = 25
static in abstract class</pre>
<p class="note">The book's version writes <code>new Welcome()</code> and <code>b.to()</code>, which do not exist; this corrected version shows the same idea.</p>`},
compare:{title:'Abstract class vs concrete class',intro:'Only the word abstract changes.',
 items:[{label:'Concrete',html:'<pre class="code">class Shape {\n  double area() { return 0; }\n}\nShape s = <mark class="d">new Shape()</mark>;  // OK</pre>',effect:'can be instantiated; all methods need bodies.'},
  {label:'Abstract',html:'<pre class="code"><mark class="d">abstract</mark> class Shape {\n  <mark class="d">abstract</mark> double area();\n}\nShape s = new Shape();  // error</pre>',effect:'cannot be instantiated; can declare methods without bodies; forces subclasses to implement them.'}],
 rule:'abstract = "complete me first"; you only create objects of the subclasses.'},
quiz:[{q:'Can you create an object of an abstract class with new?',options:['Yes','No','Only inside main','Only if it has no methods'],answer:1,explain:'"ABC is abstract; cannot be instantiated".',miss:{0:'The compiler refuses.',2:'Still not allowed.',3:'Still not allowed.'},hint:'Book error message.'},
 {q:'An abstract class can contain:',options:['Only abstract methods','Only normal methods','Both abstract and non-abstract methods','No methods'],answer:2,explain:'It can mix both.',miss:{0:'It can also have methods with bodies.',1:'It may have abstract ones too.',3:'It can have methods.'},hint:'Both.'},
 {q:'A subclass of an abstract class does not implement its abstract method. What happens?',options:['Runs fine','Compile error unless the subclass is also abstract','Runtime error','Method returns null'],answer:1,explain:'Concrete subclasses must implement all abstract methods.',miss:{0:'No.',2:'It is caught at compile time.',3:'No.'},hint:'Must complete.'}],
exam:[{q:'Q. What is an abstract class?',marks:'2 marks',a:'<p>A class declared with the <b>abstract</b> keyword is an abstract class. It can have abstract methods (without body) and non-abstract methods. It cannot be instantiated; it is extended by subclasses that implement its abstract methods. Example: <code>abstract class Shape { abstract double area(); }</code></p>'},
 {q:'Q. Explain abstract classes in Java with a program and their properties.',marks:'5 marks',a:`<p>An abstract class is declared with the abstract keyword and may contain abstract and non-abstract methods.</p>
<p><b>Properties:</b> (1) It cannot be instantiated: <code>new ABC()</code> gives "ABC is abstract; cannot be instantiated". (2) It can have final methods. (3) It can have static methods called with the class name. (4) Subclasses must implement all abstract methods, or be abstract themselves. (5) A reference of the abstract class can refer to a subclass object.</p>
<pre class="code">abstract class Shape {
    abstract double area();
    void show() { System.out.println("Area: " + area()); }
}
class Circle extends Shape {
    double r = 2;
    double area() { return 3.14 * r * r; }
}
Shape s = new Circle();
s.show();          // Area: 12.56</pre>`}]
});

L({id:'java:1.4.3',source:'OOP Using Java, Module I, 1.4.3',
core:`The <b>final</b> keyword can be used with variables, methods and classes. <b>Final variable:</b> its value cannot be changed after it is given (a constant), so it must be initialised. If a final variable is a <b>reference</b>, it cannot be made to point to <b>another object</b>, but the <b>internal state</b> of the object it points to can still change: <code>final StringBuilder sb = new StringBuilder("Welcome"); sb.append(" to Java");</code> prints "Welcome to Java". <b>Final class:</b> a class declared final <b>cannot be extended</b>: <code>class B extends A</code> where A is final gives a compile error ("cannot inherit from final A"). <b>Final method:</b> cannot be <b>overridden</b> by a subclass; used when every subclass must keep the same implementation. Many methods of the Object class are final.`,
terms:[['final variable','value fixed after first assignment'],['final reference','cannot point to a different object; object itself may change'],['final method','cannot be overridden'],['final class','cannot be extended (e.g. String)'],['Constant','by convention written in CAPITALS: final double PI = 3.14;']],
analogy:{title:'a sealed signboard, a fixed seat and a sealed recipe book',
 story:`<p><b>Final variable:</b> a name engraved on a stone plaque; you cannot change it. <b>Final reference:</b> your <b>locker number</b> is fixed for the year, but you can change what is inside the locker. <b>Final method:</b> the exam rules in the hall cannot be rewritten by any invigilator. <b>Final class:</b> a sealed recipe book: no one may publish a "version 2" based on it.</p>`,
 map:[['Engraved plaque','final int MAX = 100;'],['Fixed locker number','final StringBuilder sb'],['Changing what is inside','sb.append(...)'],['Exam rules unchangeable','final method, no overriding'],['Sealed recipe book','final class, no subclass']],
 limit:'a locker could be broken open; Java enforces final at compile time.'},
watch:{sim:'trace',intro:'The book\'s final reference example. Watch what is allowed.',code:['final StringBuilder sb = new StringBuilder("Welcome");','System.out.println(sb);','sb.append(" to Java");','System.out.println(sb);','// sb = new StringBuilder("Hi");   // not allowed'],
 steps:[{line:0,vars:{'sb (final)':{ref:'o'}},heap:{o:{cls:'StringBuilder',f:{value:'"Welcome"'}}},note:'sb is a <b>final reference</b> to a StringBuilder object.'},
  {line:1,out:'Welcome'},
  {line:2,heap:{o:{f:{value:'"Welcome to Java"'}}},note:'append changes the object\'s <b>internal state</b>. This is allowed: the arrow did not move.'},
  {line:3,out:'Welcome to Java'},
  {line:4,ex:'error: cannot assign a value to final variable sb',note:'Making sb point to a <b>new</b> object is not allowed. Final fixes the arrow, not the object\'s contents.'}]},
tryit:{sim:'model',intro:'Choose where final is used and what the code tries. Does it compile?',
 inputs:[{id:'k',label:'Code',type:'select',options:['final int x = 10;  x = 20;','final int[] a = {1,2};  a[0] = 9;','final int[] a = {1,2};  a = new int[3];','final class A {}  class B extends A {}','class A { final void m1(){} }  class B extends A { void m1(){} }','class A { final void m1(){} }  class B extends A { }  new B().m1();'],value:0}],
 compute:v=>{const R=[['Compile error','x is a final variable; its value cannot change.'],['Compiles','a is a final reference, but the array contents can change: a[0] becomes 9.'],['Compile error','a cannot be pointed to a new array.'],['Compile error','cannot inherit from final A.'],['Compile error','m1() in B cannot override m1() in A; overridden method is final.'],['Compiles','B inherits the final method; it just cannot override it. Calling it is fine.']][v.k];
  return{svg:`<pre class="out" style="font-size:18px">${R[0]}</pre>`,outs:[['Result',R[0],'']],note:'<b>Why:</b> '+R[1]};}},
example:{title:'final in all three places',
 html:`<pre class="code">final class MathUtil {                 // final class: no subclasses
    static final double PI = 3.14159;  // final variable: constant
}
class A {
    final void m1() {                  // final method
        System.out.println("This is a final method.");
    }
}
class B extends A {
    // void m1() { }                   // error: cannot override final m1()
}
public class Test {
    public static void main(String[] args) {
        System.out.println(MathUtil.PI);
        new B().m1();                  // inherited, not overridden
        // class C extends MathUtil {} // error: cannot inherit from final
    }
}</pre>
<pre class="out">3.14159
This is a final method.</pre>`},
compare:{title:'final variable vs final method vs final class',intro:'Same keyword, three effects.',
 items:[{label:'Variable',html:'<pre class="code"><mark class="d">final</mark> int MAX = 100;</pre>',effect:'value cannot be <b>changed</b>.'},
  {label:'Method',html:'<pre class="code"><mark class="d">final</mark> void m1() { }</pre>',effect:'method cannot be <b>overridden</b>.'},
  {label:'Class',html:'<pre class="code"><mark class="d">final</mark> class A { }</pre>',effect:'class cannot be <b>inherited</b>.'}],
 rule:'final stops change: of a value, of a method body, or of a class family.'},
quiz:[{q:'A final class:',options:['Cannot have objects','Cannot be extended','Cannot have methods','Must be abstract'],answer:1,explain:'No subclass allowed.',miss:{0:'You can create objects of it (String is final).',2:'It can.',3:'final and abstract contradict.'},hint:'Inheritance stops.'},
 {q:'<code>final StringBuilder sb = new StringBuilder("A"); sb.append("B");</code>',options:['Compile error','Allowed; sb now holds "AB"','Runtime error','sb becomes null'],answer:1,explain:'The object can change; only the reference is fixed.',miss:{0:'Changing internal state is allowed.',2:'No.',3:'No.'},hint:'Arrow fixed, box changeable.'},
 {q:'Which cannot be overridden?',options:['abstract method','final method','public method','protected method'],answer:1,explain:'final methods cannot be overridden.',miss:{0:'Abstract methods must be overridden.',2:'Can be.',3:'Can be.'},hint:'Locked.'}],
exam:[{q:'Q. What is a final class? Give an example.',marks:'2 marks',a:'<p>A class declared with the final keyword is a final class. It cannot be extended (inherited). Example: <code>final class A { }</code>; writing <code>class B extends A { }</code> gives a compile error. The String class is final.</p>'},
 {q:'Q. Explain the uses of the final keyword in Java.',marks:'5 marks',a:`<p><b>1. Final variable:</b> its value cannot be changed once assigned; it acts as a constant. If it is a reference, it cannot refer to another object, but the object's internal state can change.</p>
<pre class="code">final int MAX = 100;
final StringBuilder sb = new StringBuilder("Welcome");
sb.append(" to Java");     // allowed</pre>
<p><b>2. Final method:</b> cannot be overridden by a subclass; used when all subclasses must keep the same implementation.</p>
<pre class="code">class A { final void m1() { } }
class B extends A { void m1() { } }   // compile error</pre>
<p><b>3. Final class:</b> cannot be extended.</p>
<pre class="code">final class A { }
class B extends A { }   // compile error</pre>`}]
});
L({id:'java:2.1.1',source:'OOP Using Java, Module II intro, 2.1 and 2.1.1',
core:`A <b>package</b> groups related classes, sub-packages and interfaces under one <b>namespace</b>. Uses: (1) avoid <b>name clashes</b> (two Employee classes in <code>Hospital.staff.cse</code> and <code>Hospital.staff.ee</code>); (2) make classes easier to <b>find and use</b>; (3) <b>controlled access</b> (protected and default members); (4) a form of <b>encapsulation</b>. <b>Defining:</b> write <code>package pkg;</code> as the <b>first statement</b> of a source file; all its classes go into that package. Without it, classes go into the unnamed <b>default package</b>. Packages map to <b>directories</b>, and the names must match exactly (case matters): <code>package Hospital.staff.cse;</code> means folders Hospital/staff/cse. A hierarchy is written with dots: <code>package pkg1.pkg2.pkg3;</code>. Several files can share one package. Run a packaged class with its <b>full name</b> from the parent folder: <code>java MyPackdemo.AccountStatement</code>. <b>CLASSPATH</b> is an environment variable used by the <b>Application ClassLoader</b> to find .class and JAR files; its default is <b>.</b> (current directory). It can be overridden with <code>-cp</code> / <code>-classpath</code>; multiple paths are separated by <b>;</b> on Windows. <b>PATH</b> (used by the OS to find .exe files like javac) is different from CLASSPATH (used to find .class files).`,
terms:[['Package','named group of related classes and interfaces'],['Namespace','a space where each name is unique'],['Default package','unnamed package used when no package statement is written'],['Fully qualified name','package + class, e.g. java.util.Scanner'],['CLASSPATH','where the JVM looks for .class / JAR files'],['-cp','command-line option to set the classpath']],
analogy:{title:'folders in a college office',
 story:`<p>The college office has two clerks both named <b>Ravi</b>, one in Accounts and one in Exams. Letters are addressed "Accounts.Ravi" or "Exams.Ravi", so there is no mix-up (namespace). Files are kept in <b>cabinets and drawers</b> whose labels match exactly (directories). The peon is told which cabinets to search for a file (CLASSPATH).</p>`,
 map:[['Two clerks named Ravi','Two classes named Employee'],['"Accounts.Ravi"','Fully qualified name Hospital.staff.cse.Employee'],['Cabinet → drawer → file','Folder Hospital/staff/cse/Employee.class'],['List of cabinets to search','CLASSPATH'],['Unlabelled pile','default package']],
 limit:'a peon might search everywhere; the JVM searches only the CLASSPATH entries, in order.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What packages are, how they map to folders, and how CLASSPATH finds classes.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Packages: namespaces for classes'},
  {id:'e1',kind:'box',x:250,y:170,w:300,h:64,text:'Employee',sub:'Hospital.staff.cse',o:0,s:.6,fill:'#e6eef6'},
  {id:'e2',kind:'box',x:710,y:170,w:300,h:64,text:'Employee',sub:'Hospital.staff.ee',o:0,s:.6,fill:'#eaf2e6'},
  {id:'nc',kind:'text',x:480,y:260,size:15,text:'same class name, no clash',o:0},
  {id:'us',kind:'text',x:480,y:330,size:14,text:'uses: avoid clashes · find classes · control access · encapsulation',o:0},
  {id:'ps',kind:'text',x:480,y:110,size:18,text:'package Hospital.staff.cse;',o:0},
  {id:'f1',kind:'box',x:240,y:210,w:200,h:50,text:'Hospital/',size:16,o:0,s:.6,fill:'#fff6dc'},
  {id:'f2',kind:'box',x:420,y:280,w:200,h:50,text:'staff/',size:16,o:0,s:.6,fill:'#fff6dc'},
  {id:'f3',kind:'box',x:600,y:350,w:200,h:50,text:'cse/',size:16,o:0,s:.6,fill:'#fff6dc'},
  {id:'fc',art:'doc',x:790,y:350,s:.7,o:0,label:'Employee.class',ly:66},
  {id:'l1',kind:'line',pts:[[240,235],[240,280],[320,280]],v:0,color:'#b8ae9c',width:3,o:0},
  {id:'l2',kind:'line',pts:[[420,305],[420,350],[500,350]],v:0,color:'#b8ae9c',width:3,o:0},
  {id:'cs',kind:'text',x:480,y:430,size:14,text:'first statement of the file · names match folders exactly (case matters)',o:0},
  {id:'cl',art:'magnify',x:200,y:250,s:1,o:0,label:'Application ClassLoader',ly:62},
  {id:'cp',kind:'box',x:520,y:250,w:300,h:70,text:'CLASSPATH',sub:'default: . (current folder)',o:0,s:.6,fill:'#e6eef6'},
  {id:'cf',kind:'flow',from:'cl',to:'cp',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'jar',art:'doc',x:800,y:250,s:.8,o:0,label:'.class + JAR files',ly:62},
  {id:'cf2',kind:'flow',from:'cp',to:'jar',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'ov',kind:'text',x:480,y:360,size:15,text:'override with -cp / -classpath (paths split by ; on Windows)',o:0},
  {id:'pt',kind:'text',x:480,y:410,size:15,text:'PATH finds javac.exe (OS) · CLASSPATH finds .class files',o:0}
 ],
 steps:[
  {cap:'A <b>package</b> groups related classes and interfaces under one name. Two <b>Employee</b> classes can live in different packages without clashing.',
   to:{e1:{o:1,s:1,d:.2},e2:{o:1,s:1,d:.6},nc:{o:1,d:1},us:{o:1,d:1.6}}},
  {cap:'Write <b>package</b> as the first statement. Packages map to <b>folders</b>, and the names must match exactly: Hospital.staff.cse means Hospital/staff/cse.',
   to:{title:{text:'Packages are folders'},e1:{o:0},e2:{o:0},nc:{o:0},us:{o:0},ps:{o:1,d:.2},f1:{o:1,s:1,d:.5},l1:{o:1,v:1,d:.8},f2:{o:1,s:1,d:1},l2:{o:1,v:1,d:1.3},f3:{o:1,s:1,d:1.5},fc:{o:1,d:1.8},cs:{o:1,d:2.2}}},
  {cap:'The <b>Application ClassLoader</b> uses <b>CLASSPATH</b> to find .class and JAR files. Its default is "." (the current folder).',
   to:{title:{text:'CLASSPATH'},ps:{o:0},f1:{o:0},f2:{o:0},f3:{o:0},fc:{o:0},l1:{o:0},l2:{o:0},cs:{o:0},cl:{o:1,d:.2},cp:{o:1,s:1,d:.5},cf:{o:1,d:.8},jar:{o:1,d:1.1},cf2:{o:1,d:1.3}}},
  {cap:'Override it with <b>-cp</b> or <b>-classpath</b>. Don\'t confuse it with <b>PATH</b>, which the OS uses to find programs like javac.',
   to:{ov:{o:1,d:.2},pt:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Choose the package line and the command. Will it run?',
 inputs:[{id:'p',label:'First line of AccountStatement.java',type:'select',options:['package MyPackdemo;','(no package statement)'],value:0},{id:'d',label:'Saved in folder',type:'select',options:['MyPackdemo','mypackdemo (lower case)','work (parent)'],value:0},{id:'c',label:'Command run from parent folder',type:'select',options:['java MyPackdemo.AccountStatement','java AccountStatement'],value:0}],
 compute:v=>{let ok,why;if(v.p===1){ok=v.c===1&&v.d===2;why=ok?'with no package the class is in the default package, so the plain name works from its own folder.':'with no package statement, the class is in the default package; run it from its own folder with the plain name.';}
  else if(v.d!==0){ok=false;why='the folder name must match the package name exactly; case matters.';}
  else if(v.c===1){ok=false;why='a class in a package must be run with its package name: java MyPackdemo.AccountStatement.';}
  else{ok=true;why='package, folder name and fully qualified command all match.';}
  return{svg:`<pre class="out">${ok?'Ravi: $123.23\nWill Tell: $157.02\n--&gt; Suresh: $-12.33':'Error: Could not find or load main class'}</pre>`,outs:[['Runs?',ok?'Yes':'No','']],note:'<b>Why:</b> '+why};}},
example:{title:'the book\'s package program',
 html:`<pre class="code">// File: MyPackdemo/AccountStatement.java
package MyPackdemo;
class Statement {
    String name; double bal;
    Statement(String n, double b) { name = n; bal = b; }
    void show() {
        if (bal &lt; 0) System.out.print("--&gt; ");
        System.out.println(name + ": $" + bal);
    }
}
class AccountStatement {
    public static void main(String args[]) {
        Statement current[] = new Statement[3];
        current[0] = new Statement("Ravi", 123.23);
        current[1] = new Statement("Will Tell", 157.02);
        current[2] = new Statement("Suresh", -12.33);
        for (int i = 0; i &lt; 3; i++) current[i].show();
    }
}</pre>
<pre class="code">C:\\work&gt; javac MyPackdemo\\AccountStatement.java
C:\\work&gt; java MyPackdemo.AccountStatement
C:\\work&gt; set CLASSPATH=%CLASSPATH%;C:\\work     (or: java -cp C:\\work MyPackdemo.AccountStatement)</pre>
<pre class="out">Ravi: $123.23
Will Tell: $157.02
--&gt; Suresh: $-12.33</pre>`},
compare:{title:'PATH vs CLASSPATH',intro:'Two environment variables that are easy to confuse.',
 items:[{label:'PATH',html:'<p>Used by the <mark class="d">operating system</mark> to find <b>.exe</b> files (javac, java).</p>',effect:'include the JDK bin folder. Cannot be overridden from the java command.'},
  {label:'CLASSPATH',html:'<p>Used by the <mark class="d">Application ClassLoader</mark> to find <b>.class</b> and JAR files.</p>',effect:'include every folder/JAR with your classes; default "."; can be overridden with -cp or -classpath.'}],
 rule:'PATH finds the tools; CLASSPATH finds your classes.'},
quiz:[{q:'Where must the package statement be written?',options:['Anywhere','First statement of the source file','After imports','Inside main'],answer:1,explain:'It must be the first statement.',miss:{0:'No.',2:'package comes before import.',3:'No.'},hint:'First.'},
 {q:'<code>package a.b.c;</code> means the class file lives in:',options:['a.b.c folder','a/b/c folders','c only','the default folder'],answer:1,explain:'Each dot is a directory level.',miss:{0:'Dots become folders.',2:'All three levels.',3:'No.'},hint:'Dots = folders.'},
 {q:'Default value of CLASSPATH is:',options:['C:\\','.','JAVA_HOME','empty, nothing searched'],answer:1,explain:'The current directory.',miss:{0:'No.',2:'No.',3:'The current directory is searched.'},hint:'One character.'}],
exam:[{q:'Q. What is a package? Why are packages used?',marks:'2 marks',a:'<p>A package is a mechanism to group related classes, interfaces and sub-packages under one namespace. Uses: to avoid naming conflicts, to make searching and using classes easier, to provide controlled access (protected/default), and for data encapsulation. Defined with <code>package pkg;</code> as the first statement.</p>'},
 {q:'Q. Explain how to define a package and the role of CLASSPATH.',marks:'5 marks',a:`<p><b>Defining:</b> include <code>package pkg;</code> as the first statement of a Java file. All classes in that file belong to pkg. Without it they go to the unnamed default package. A hierarchy is written as <code>package pkg1.pkg2.pkg3;</code>. Packages are stored as directories with exactly the same names (case-sensitive): Hospital.staff.cse → Hospital/staff/cse. A packaged class is run with its full name: <code>java MyPackdemo.AccountStatement</code>.</p>
<p><b>CLASSPATH</b> is an environment variable used by the Application ClassLoader to find .class and JAR files. Default is "." (current directory). It can be set with <code>set CLASSPATH=%CLASSPATH%;C:\\work</code> or overridden with <code>-cp</code>. Multiple entries are separated by ";".</p>
<table class="t"><tr><th>PATH</th><th>CLASSPATH</th></tr><tr><td>Used by OS to find .exe files</td><td>Used by ClassLoader to find .class files</td></tr><tr><td>Cannot be overridden by -cp</td><td>Can be overridden with -cp</td></tr></table>`}]
});

L({id:'java:2.1.2',source:'OOP Using Java, Module II, 2.1.2',
core:`Packages are of two types: (1) <b>Built-in (Java API) packages</b>: part of the Java API, ready to use, e.g. <code>java.lang</code> (String, Math, System; imported automatically), <code>java.util</code> (Scanner, collections, Date), <code>java.io</code> (input/output), <code>java.applet</code>, <code>java.awt</code> (GUI), <code>java.net</code> (networking). (2) <b>User-defined packages</b>: created by the developer. Steps: make a folder <b>myPackagedemo</b>, write <code>package myPackagedemo;</code> as the first line of <code>MyClassdemo.java</code> inside it, make the class <b>public</b>, then use it elsewhere with <code>import myPackagedemo.MyClassdemo;</code>. <b>Static import</b> (Java 5+) lets you use public static members without the class name: <code>import static java.lang.System.*;</code> then <code>out.println("Welcome to Java");</code>.`,
terms:[['Built-in package','comes with the JDK (java.lang, java.util...)'],['User-defined package','created by the programmer'],['java.lang','imported automatically into every program'],['Static import','import static ...; use static members without class name']],
analogy:{title:'a city library and your own bookshelf',
 story:`<p>The <b>city library</b> already has sections like Maths, Utilities, Input-Output (built-in packages). Your <b>own shelf</b> at home has a folder you labelled "myNotes" (user-defined package). The "Language" section is so common that every reader gets it by default (java.lang). A <b>static import</b> is like keeping a favourite book on your desk so you do not have to say which shelf it came from.</p>`,
 map:[['Library sections','java.util, java.io, java.awt'],['Section everyone gets','java.lang'],['Your labelled folder','user-defined package myPackagedemo'],['Book on your desk','import static: use out.println directly']],
 limit:'library books are shared by everyone; your package is only on your machine unless you share the JAR.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Built-in and user-defined packages, and static import.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Built-in packages (Java API)'},
  {id:'p1',kind:'box',x:170,y:150,w:260,h:64,text:'java.lang',sub:'String, Math, System (auto)',o:0,s:.6,fill:'#eaf2e6'},
  {id:'p2',kind:'box',x:480,y:150,w:260,h:64,text:'java.util',sub:'Scanner, collections, Date',o:0,s:.6,fill:'#e6eef6'},
  {id:'p3',kind:'box',x:790,y:150,w:260,h:64,text:'java.io',sub:'input / output',o:0,s:.6,fill:'#fff6dc'},
  {id:'p4',kind:'box',x:170,y:250,w:260,h:64,text:'java.applet',sub:'applets',o:0,s:.6,fill:'#f8e3dc'},
  {id:'p5',kind:'box',x:480,y:250,w:260,h:64,text:'java.awt',sub:'GUI',o:0,s:.6,fill:'#eaf2e6'},
  {id:'p6',kind:'box',x:790,y:250,w:260,h:64,text:'java.net',sub:'networking',o:0,s:.6,fill:'#e6eef6'},
  {id:'s1',kind:'box',x:200,y:180,w:300,h:60,text:'1  make folder',sub:'myPackagedemo/',o:0,s:.6,fill:'#fff6dc'},
  {id:'s2',kind:'box',x:480,y:270,w:340,h:60,text:'2  first line',sub:'package myPackagedemo;',o:0,s:.6,fill:'#e6eef6'},
  {id:'s3',kind:'box',x:760,y:360,w:300,h:60,text:'3  public class',sub:'MyClassdemo',o:0,s:.6,fill:'#eaf2e6'},
  {id:'im',kind:'text',x:480,y:450,size:17,text:'import myPackagedemo.MyClassdemo;',o:0},
  {id:'si',kind:'text',x:480,y:190,size:18,text:'import static java.lang.System.*;',o:0},
  {id:'so',kind:'text',x:480,y:260,size:18,text:'out.println("Welcome to Java");',o:0},
  {id:'sn',kind:'text',x:480,y:320,size:14,text:'no "System." needed (Java 5+)',o:0},
  {id:'scr',art:'pc',x:480,y:400,s:.7,o:0,label:'Welcome to Java',ly:56}
 ],
 steps:[
  {cap:'<b>Built-in packages</b> are part of the Java API and ready to use. <b>java.lang</b> is imported automatically.',
   to:{p1:{o:1,s:1,d:.2,hl:1},p2:{o:1,s:1,d:.5},p3:{o:1,s:1,d:.8},p4:{o:1,s:1,d:1.1},p5:{o:1,s:1,d:1.4},p6:{o:1,s:1,d:1.7}}},
  {cap:'A <b>user-defined package</b>: make a folder, put <b>package myPackagedemo;</b> on the first line, make the class <b>public</b>, then import it elsewhere.',
   to:{title:{text:'Your own package'},p1:{o:0,hl:0},p2:{o:0},p3:{o:0},p4:{o:0},p5:{o:0},p6:{o:0},s1:{o:1,s:1,d:.2},s2:{o:1,s:1,d:.7},s3:{o:1,s:1,d:1.2},im:{o:1,d:1.8}}},
  {cap:'<b>Static import</b> lets you use public static members without the class name. After importing System.*, you can write just <b>out.println</b>.',
   to:{title:{text:'Static import'},s1:{o:0},s2:{o:0},s3:{o:0},im:{o:0},si:{o:1,d:.2},so:{o:1,d:.8},sn:{o:1,d:1.3},scr:{o:1,d:1.7}}}
 ]},
tryit:{sim:'buckets',intro:'Which package does each class come from?',prompt:'Tap a class, then its package.',
 buckets:['java.lang','java.util','java.io','user-defined'],
 items:[{text:'String',bucket:0,why:'Core language class.'},{text:'Math',bucket:0,why:'java.lang.Math.'},{text:'System',bucket:0,why:'java.lang.System.'},
  {text:'Scanner',bucket:1,why:'java.util.Scanner.'},{text:'ArrayList',bucket:1,why:'Collections are in java.util.'},{text:'Date (util)',bucket:1,why:'java.util.Date.'},
  {text:'FileReader',bucket:2,why:'File input is java.io.'},{text:'BufferedReader',bucket:2,why:'java.io.'},
  {text:'MyClassdemo',bucket:3,why:'Written by you in myPackagedemo.'}]},
example:{title:'user-defined package and static import',
 html:`<pre class="code">// File: myPackagedemo/MyClassdemo.java
package myPackagedemo;
public class MyClassdemo {
    public void getNames(String s) { System.out.println(s); }
}

// File: PrintName.java  (in the parent folder)
import myPackagedemo.MyClassdemo;
public class PrintName {
    public static void main(String args[]) {
        String name = "Welcome to Java";
        MyClassdemo obj = new MyClassdemo();
        obj.getNames(name);
    }
}</pre>
<pre class="out">Welcome to Java</pre>
<pre class="code">import static java.lang.System.*;     // static import
class StaticImportDemo {
    public static void main(String args[]) {
        out.println("Welcome to Java");   // no "System." needed
    }
}</pre>
<pre class="out">Welcome to Java</pre>`},
compare:{title:'import vs import static',intro:'One word changes what you can skip.',
 items:[{label:'import',html:'<pre class="code">import java.lang.Math;\ndouble r = <mark class="d">Math.</mark>sqrt(16);</pre>',effect:'you skip the package name, but still write the class name.'},
  {label:'import static',html:'<pre class="code">import static java.lang.Math.*;\ndouble r = <mark class="d">sqrt</mark>(16);</pre>',effect:'you skip even the class name for public static members.'}],
 rule:'import brings classes; import static brings static members.'},
quiz:[{q:'Which package is imported automatically?',options:['java.util','java.lang','java.io','java.awt'],answer:1,explain:'java.lang (String, System, Math).',miss:{0:'Scanner needs an import.',2:'Needs import.',3:'Needs import.'},hint:'Language.'},
 {q:'For a user-defined package, the folder name must:',options:['Be anything','Match the package name exactly','Be in capitals','Be java'],answer:1,explain:'Case-sensitive match.',miss:{0:'No.',2:'Only if the package is.',3:'No.'},hint:'Same name.'},
 {q:'<code>import static java.lang.System.*;</code> lets you write:',options:['System.out.println','out.println','println only','print.out'],answer:1,explain:'out is a static member of System.',miss:{0:'You can, but static import lets you skip System.',2:'println is a method of out, not of System.',3:'No.'},hint:'Skip System.'}],
exam:[{q:'Q. What are the types of packages in Java?',marks:'2 marks',a:'<p>(1) <b>Built-in (Java API) packages</b>, e.g. java.lang, java.util, java.io, java.awt, java.net. (2) <b>User-defined packages</b>, created by the programmer using the package keyword.</p>'},
 {q:'Q. Explain how to create and use a user-defined package with an example.',marks:'5 marks',a:`<p>Steps: (1) Create a directory with the package name, e.g. myPackagedemo. (2) Write <code>package myPackagedemo;</code> as the first statement and declare the class public. (3) Compile it. (4) In another program, import it with <code>import myPackagedemo.MyClassdemo;</code> and use it.</p>
<pre class="code">package myPackagedemo;
public class MyClassdemo {
    public void getNames(String s) { System.out.println(s); }
}
// ---
import myPackagedemo.MyClassdemo;
public class PrintName {
    public static void main(String args[]) {
        new MyClassdemo().getNames("Welcome to Java");
    }
}</pre>
<p>Output: Welcome to Java. Static import (<code>import static java.lang.System.*;</code>) allows using static members like out without the class name.</p>`}]
});

L({id:'java:2.1.3',source:'OOP Using Java, Module II, 2.1.3',
core:`The <b>import</b> keyword makes classes of another package available in your source file. There are <b>three ways</b> to use a class from another package: (1) <b>Without import, using the fully qualified name</b>: <code>demopack.ABC obj = new demopack.ABC();</code> Only that class is accessible and the full name must be written every time; useful when two packages have classes with the <b>same name</b> (e.g. <code>java.util.Date</code> and <code>java.sql.Date</code>). (2) <b>Import a specific class</b>: <code>import demopack.Demo;</code> makes only Demo available. (3) <b>Import all classes</b>: <code>import learnjava.*;</code> makes all classes and interfaces of that package available, but <b>not</b> those of its <b>sub-packages</b>. All three print "Hello Java" in the book's examples.`,
terms:[['import','statement that brings classes from another package into scope'],['Fully qualified name','package.ClassName written in full'],['Wildcard *','all classes of one package (not sub-packages)'],['Sub-package','a package inside another, e.g. java.util.concurrent']],
analogy:{title:'calling people in a big company',
 story:`<p>(1) Dial the <b>full extension</b> every time: "Sales department, Neha" (fully qualified name). (2) Save <b>one contact</b> "Neha" in your phone (import a specific class). (3) Import the whole <b>Sales department directory</b> (import pack.*): you can call anyone in Sales by first name, but not people in Sales' sub-team "Sales.Export" unless you import that too.</p>`,
 map:[['Full extension each time','demopack.ABC obj = new demopack.ABC()'],['Saving one contact','import demopack.Demo;'],['Whole department directory','import learnjava.*;'],['Sub-team not included','sub-packages are not imported by *'],['Two Nehas in different departments','java.util.Date vs java.sql.Date']],
 limit:'phones do not slow down with big contact lists, and Java\'s * does not either: it only resolves the names you use.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Three ways to use a class from another package.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Using another package'},
  {id:'pk',kind:'frame',x:200,y:260,w:260,h:240},
  {id:'pkt',kind:'text',x:200,y:120,size:16,text:'package demopack'},
  {id:'a',kind:'box',x:200,y:200,w:160,h:46,text:'ABC',size:16,s:.9,fill:'#e6eef6'},
  {id:'b',kind:'box',x:200,y:270,w:160,h:46,text:'Demo',size:16,s:.9,fill:'#eaf2e6'},
  {id:'c',kind:'box',x:200,y:340,w:160,h:46,text:'Other',size:16,s:.9,fill:'#fff6dc'},
  {id:'me',kind:'box',x:780,y:260,w:200,h:90,text:'Your file',sub:' ',s:.9,fill:'#fffdf8'},
  {id:'w1',kind:'text',x:520,y:130,size:16,text:'demopack.ABC obj = new demopack.ABC();',o:0},
  {id:'k1',kind:'flow',from:'a',to:'me',art:'dot',n:2,period:1.3,o:0},
  {id:'n1',kind:'text',x:520,y:430,size:14,text:'1 full name every time: handy when two packages share a name (util.Date vs sql.Date)',o:0},
  {id:'w2',kind:'text',x:520,y:130,size:17,text:'import demopack.Demo;',o:0},
  {id:'k2',kind:'flow',from:'b',to:'me',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'n2',kind:'text',x:520,y:430,size:14,text:'2 one specific class',o:0},
  {id:'w3',kind:'text',x:520,y:130,size:17,text:'import demopack.*;',o:0},
  {id:'k3',kind:'flow',from:'c',to:'me',art:'dot',n:2,period:1.3,o:0},
  {id:'n3',kind:'text',x:520,y:430,size:14,text:'3 all classes of the package (not sub-packages)',o:0},
  {id:'out',kind:'text',x:780,y:360,size:15,text:'prints "Hello Java"',o:0}
 ],
 steps:[
  {cap:'<b>Way 1, no import</b>: write the <b>fully qualified name</b> each time. Useful when two packages have classes with the same name.',
   to:{w1:{o:1,d:.2},k1:{o:1,d:.6},a:{hl:1,d:.6},n1:{o:1,d:1.2},out:{o:1,d:1.6}}},
  {cap:'<b>Way 2</b>: <b>import</b> one specific class. Only that class becomes available.',
   to:{w1:{o:0},k1:{o:0},a:{hl:0},n1:{o:0},w2:{o:1,d:.2},k2:{o:1,d:.6},b:{hl:1,d:.6},n2:{o:1,d:1.2}}},
  {cap:'<b>Way 3</b>: import with <b>*</b> to get every class and interface of the package, but <b>not</b> its sub-packages.',
   to:{w2:{o:0},n2:{o:0},w3:{o:1,d:.2},k1:{o:1,d:.6},k2:{o:1,d:.7},k3:{o:1,d:.8},a:{hl:1,d:.6},b:{hl:1,d:.7},c:{hl:1,d:.8},n3:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Choose the import line, then the code that uses the classes.',
 inputs:[{id:'i',label:'Import line',type:'select',options:['(none)','import java.util.Scanner;','import java.util.*;','import java.*;'],value:2},{id:'u',label:'Code uses',type:'select',options:['Scanner','ArrayList','java.util.Scanner (full name)','Scanner and java.sql.Date'],value:0}],
 compute:v=>{const has=c=>v.i===2||(v.i===1&&c==='Scanner');let ok,why;
  if(v.u===2){ok=true;why='a fully qualified name works without any import.';}
  else if(v.i===3){ok=false;why='java.* does not import sub-packages like java.util, so Scanner is not found.';}
  else if(v.u===0){ok=has('Scanner');why=ok?'Scanner is imported.':'Scanner is in java.util; import it or use the full name.';}
  else if(v.u===1){ok=v.i===2;why=ok?'* brings every class of java.util, including ArrayList.':(v.i===1?'only Scanner was imported, not ArrayList.':'ArrayList is in java.util and needs an import.');}
  else{ok=has('Scanner');why=ok?'Scanner is imported and java.sql.Date is written in full, so the two Date classes do not clash.':'Scanner needs an import.';}
  return{svg:`<pre class="out" style="font-size:18px">${ok?'Compiles':'error: cannot find symbol'}</pre>`,outs:[['Result',ok?'Compiles':'Compile error','']],note:'<b>Why:</b> '+why};}},
example:{title:'the three ways (book programs)',
 html:`<pre class="code">// demopack/ABC.java
package demopack;
public class ABC { public void msg() { System.out.println("Hello Java"); } }

// 1) fully qualified name, no import
package mypack;
class XYZ {
    public static void main(String args[]) {
        demopack.ABC obj = new demopack.ABC();
        obj.msg();
    }
}
// 2) import one class
import demopack.ABC;        ... ABC obj = new ABC();
// 3) import all classes of the package
import demopack.*;          ... ABC obj = new ABC();</pre>
<pre class="out">Hello Java</pre>
<p class="note">The book's first program writes <code>pack.ABC</code>; the package is demopack, so the full name is <code>demopack.ABC</code>.</p>`},
compare:{title:'import one class vs import all',intro:'Same package, different reach.',
 items:[{label:'import pkg.Class;',html:'<pre class="code">import java.util.<mark class="d">Scanner</mark>;</pre>',effect:'only Scanner is available; clear about what you use.'},
  {label:'import pkg.*;',html:'<pre class="code">import java.util.<mark class="d">*</mark>;</pre>',effect:'all classes of java.util are available; sub-packages (java.util.concurrent) are not.'}],
 rule:'* means "all classes in this one package", never "all sub-packages".'},
quiz:[{q:'Which way needs no import statement?',options:['Fully qualified name','import pkg.Class','import pkg.*','None'],answer:0,explain:'You write the full package name each time.',miss:{1:'That is an import.',2:'That is an import.',3:'The full-name way needs none.'},hint:'Write it in full.'},
 {q:'Does <code>import java.util.*;</code> import java.util.concurrent classes?',options:['Yes','No'],answer:1,explain:'* does not include sub-packages.',miss:{0:'Sub-packages must be imported separately.'},hint:'Sub-packages.'},
 {q:'When is the fully qualified name especially useful?',options:['When two packages have classes with the same name','Always faster','For static methods only','Never'],answer:0,explain:'e.g. java.util.Date and java.sql.Date.',miss:{1:'No speed difference.',2:'No.',3:'It is useful.'},hint:'Same name.'}],
exam:[{q:'Q. How do you import a package in Java?',marks:'2 marks',a:'<p>With the import keyword after the package statement: <code>import packagename.ClassName;</code> for one class or <code>import packagename.*;</code> for all classes of that package. Alternatively, use the fully qualified name without import.</p>'},
 {q:'Q. Explain the three ways of accessing a class from another package.',marks:'5 marks',a:`<p><b>1. Without import (fully qualified name):</b> only that class is accessible and the full name is written every time. Useful when two packages have same-named classes (java.util.Date, java.sql.Date).</p><pre class="code">demopack.ABC obj = new demopack.ABC();</pre>
<p><b>2. Import a specific class:</b> only that class becomes available.</p><pre class="code">import demopack.Demo;
Demo obj = new Demo();</pre>
<p><b>3. Import all classes:</b> all classes and interfaces of the package become available, but not sub-packages.</p><pre class="code">import learnjava.*;
First obj = new First();</pre>
<p>Each program prints "Hello Java".</p>`}]
});

L({id:'java:2.1.4',source:'OOP Using Java, Module II, 2.1.4',
core:`<b>Access specifiers</b> (officially <b>access modifiers</b>; both terms mean the same) set the visibility of classes, fields, methods and constructors. Four levels: (1) <b>private</b>: only within the same class; <code>obj.display()</code> from another class gives "display() has private access in A". (2) <b>default</b> (no keyword): only within the same <b>package</b>; using it from another package is a compile error. (3) <b>protected</b>: within the package and outside the package <b>only through inheritance</b>; cannot be applied to a top-level class. (4) <b>public</b>: from everywhere; widest scope. Table: within class: all Y; within package: private N, others Y; outside package by subclass: only protected and public; outside package (non-subclass): only public.`,
terms:[['private','same class only'],['default','same package only (no keyword)'],['protected','same package + subclasses in other packages'],['public','everywhere'],['Access modifier','official term for access specifier']],
analogy:{title:'rooms in a house',
 story:`<p><b>private</b> = your diary in your own drawer: only you. <b>default</b> = the family TV: anyone in the house (package). <b>protected</b> = family jewellery: family in the house, plus your children even when they live in another city (subclass in another package). <b>public</b> = the gate bell: anyone on the street.</p>`,
 map:[['Diary in your drawer','private: same class'],['Family TV','default: same package'],['Jewellery for family + children elsewhere','protected: package + subclasses'],['Gate bell','public: everyone']],
 limit:'family rules can bend; the compiler never lets the wrong code in.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The four access levels in Java, from narrowest to widest.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Access modifiers'},
  {id:'r4',kind:'frame',x:480,y:270,w:860,h:380,o:0},
  {id:'r4t',kind:'text',x:480,y:100,size:15,text:'everywhere',o:0},
  {id:'r3',kind:'frame',x:420,y:285,w:660,h:300,o:0},
  {id:'r3t',kind:'text',x:640,y:155,size:15,text:'subclass in another package',o:0},
  {id:'r2',kind:'frame',x:360,y:300,w:460,h:220,o:0},
  {id:'r2t',kind:'text',x:360,y:210,size:15,text:'same package',o:0},
  {id:'r1',kind:'frame',x:300,y:315,w:240,h:130,o:0},
  {id:'r1t',kind:'text',x:300,y:270,size:15,text:'same class',o:0},
  {id:'pv',kind:'box',x:300,y:325,w:160,h:44,text:'private',size:16,o:0,s:.6,fill:'#f8e3dc'},
  {id:'df',kind:'box',x:520,y:300,w:150,h:44,text:'default',size:16,o:0,s:.6,fill:'#fff6dc'},
  {id:'pr',kind:'box',x:680,y:250,w:150,h:44,text:'protected',size:16,o:0,s:.6,fill:'#e6eef6'},
  {id:'pb',kind:'box',x:820,y:200,w:120,h:44,text:'public',size:16,o:0,s:.6,fill:'#eaf2e6'},
  {id:'er',kind:'text',x:480,y:490,size:14,text:'obj.display() from class B → "display() has private access in A"',o:0},
  {id:'pn',kind:'text',x:480,y:490,size:14,text:'protected cannot be used on a top-level class',o:0}
 ],
 steps:[
  {cap:'Think of rings. <b>private</b> is the smallest: visible <b>only inside the same class</b>. Calling it from another class is an error.',
   to:{r1:{o:1,d:.2},r1t:{o:1,d:.2},pv:{o:1,s:1,d:.5},er:{o:1,d:1.2}}},
  {cap:'<b>default</b> (no keyword) reaches the whole <b>package</b>, but not other packages.',
   to:{er:{o:0},r2:{o:1,d:.2},r2t:{o:1,d:.2},df:{o:1,s:1,d:.5}}},
  {cap:'<b>protected</b> adds subclasses in <b>other packages</b>, through inheritance only.',
   to:{r3:{o:1,d:.2},r3t:{o:1,d:.2},pr:{o:1,s:1,d:.5},pn:{o:1,d:1.2}}},
  {cap:'<b>public</b> is visible <b>everywhere</b>: the widest scope.',
   to:{pn:{o:0},r4:{o:1,d:.2},r4t:{o:1,d:.2},pb:{o:1,s:1,d:.5,hl:1}}}
 ]},
tryit:{sim:'model',intro:'Pick the modifier on <code>msg()</code> in class ABC (package pack) and where the caller is.',
 inputs:[{id:'m',label:'Modifier on msg()',type:'select',options:['private','default (none)','protected','public'],value:2},{id:'w',label:'Caller',type:'select',options:['inside ABC','another class in pack','subclass XYZ in mypack','non-subclass in mypack'],value:2}],
 compute:v=>{const T=[[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]];const ok=T[v.m][v.w];const mod=['private','default','protected','public'][v.m];
  return{svg:`<pre class="code">package pack;\npublic class ABC {\n    <mark class="d">${v.m===1?'':mod+' '}void msg()</mark> { System.out.println("Welcome to Java"); }\n}</pre><pre class="out">${ok?'Welcome to Java':'error: msg() '+(v.m===0?'has private access in ABC':'is not public in ABC; cannot be accessed from outside package')}</pre>`,outs:[['Accessible?',ok?'Yes':'No','']],
   note:'<b>Why:</b> '+mod+' allows: '+['same class only','same class and package','same class, package, and subclasses in other packages','everyone'][v.m]+'.'};}},
example:{title:'protected across packages (book program)',
 html:`<pre class="code">// pack/ABC.java
package pack;
public class ABC {
    protected void msg() { System.out.println("Welcome to Java"); }
}
// mypack/XYZ.java
package mypack;
import pack.*;
class XYZ extends ABC {                   // subclass in another package
    public static void main(String args[]) {
        XYZ obj = new XYZ();
        obj.msg();                        // allowed through inheritance
    }
}</pre>
<pre class="out">Welcome to Java</pre>
<p>If msg() had <b>no</b> modifier (default), the same program gives a compile-time error, because default members are visible only inside pack.</p>`},
compare:{title:'default vs protected',intro:'The difference shows only outside the package.',
 items:[{label:'default',html:'<pre class="code"><mark class="d">void</mark> msg() { }</pre>',effect:'subclass in another package <b>cannot</b> use it.'},
  {label:'protected',html:'<pre class="code"><mark class="d">protected</mark> void msg() { }</pre>',effect:'subclass in another package <b>can</b> use it through inheritance.'}],
 rule:'protected = default + subclasses everywhere.'},
quiz:[{q:'Which modifier is visible only inside its own class?',options:['public','protected','default','private'],answer:3,explain:'private.',miss:{0:'Everywhere.',1:'Package + subclasses.',2:'Package.'},hint:'Narrowest.'},
 {q:'A method has no modifier. Can a class in another package call it?',options:['Yes','No'],answer:1,explain:'Default is package-only.',miss:{0:'Default access stops at the package boundary.'},hint:'Package-private.'},
 {q:'Which modifier cannot be applied to a top-level class?',options:['public','default','protected','none of these'],answer:2,explain:'Book: protected cannot be applied to a class.',miss:{0:'public class is common.',1:'A class with no modifier is default.',3:'protected cannot.'},hint:'Inheritance-related.'}],
exam:[{q:'Q. List the access specifiers in Java.',marks:'2 marks',a:'<p>private (same class only), default/no modifier (same package only), protected (same package and subclasses in other packages), public (everywhere).</p>'},
 {q:'Q. Explain access specifiers with a table and examples.',marks:'5 marks',a:`<table class="t"><tr><th>Modifier</th><th>Within class</th><th>Within package</th><th>Outside pkg by subclass</th><th>Outside package</th></tr><tr><td>private</td><td>Y</td><td>N</td><td>N</td><td>N</td></tr><tr><td>default</td><td>Y</td><td>Y</td><td>N</td><td>N</td></tr><tr><td>protected</td><td>Y</td><td>Y</td><td>Y</td><td>N</td></tr><tr><td>public</td><td>Y</td><td>Y</td><td>Y</td><td>Y</td></tr></table>
<p><b>private:</b> <code>private void display()</code>; calling it from another class gives "display() has private access in A".</p>
<p><b>default:</b> no keyword; accessible only within the package.</p>
<p><b>protected:</b> accessible within the package and outside only through inheritance; cannot be used on a class.</p>
<p><b>public:</b> accessible from everywhere; widest scope.</p>`}]
});

L({id:'java:2.1.5',source:'OOP Using Java, Module II, 2.1.5',
core:`An <b>interface</b>, declared with the keyword <b>interface</b>, fully separates <b>what</b> a class must do from <b>how</b> it does it. It looks like a class but has <b>no instance variables</b>, and its methods have <b>no body</b> (they end with <code>;</code>, essentially abstract). Variables in an interface are implicitly <b>public static final</b> and must be initialised; methods are implicitly <b>public</b>. Any number of classes can implement an interface, and one class can implement <b>many</b> interfaces ("one interface, multiple methods"). <b>Implementing:</b> <code>class Client implements Callback { public void callback(int p) {...} }</code>: the class must implement <b>all</b> methods, declare them <b>public</b>, with exactly matching signatures; it may add its own members. An <b>interface reference</b> can hold any implementing object: <code>Callback c = new Client(); c.callback(42);</code>. The method is found at <b>run time</b> (dynamic resolution), but the reference can only call methods declared in the interface. Interfaces can <b>extend</b> other interfaces; a class implementing the child must implement the whole chain.`,
terms:[['interface','a contract: method signatures and constants'],['implements','keyword for a class that fulfils an interface'],['Interface reference','variable of interface type that holds an implementing object'],['Implicitly public static final','interface variables are constants'],['Dynamic method resolution','the method is chosen at run time']],
analogy:{title:'a phone charger socket',
 story:`<p>A USB-C socket is a <b>contract</b>: "provide power on these pins". It says nothing about <b>how</b> power is produced. A wall charger, a power bank and a laptop all <b>implement</b> USB-C in their own way. Your phone (the caller) only knows the socket, so it works with any of them. A device that wants to be both a USB-C charger <i>and</i> a Bluetooth speaker implements <b>two contracts</b>.</p>`,
 map:[['USB-C standard','interface Callback'],['Pins it must provide','method signatures with no body'],['Charger, power bank','classes that implement it'],['Phone only knows the socket','interface reference variable'],['Device with two standards','class implements two interfaces']],
 limit:'a socket has physical pins; an interface is only a list of method signatures checked by the compiler.'},
watch:{sim:'trace',intro:'Book demo2: one interface reference, two implementing objects.',code:['interface Callback { void callback(int p); }','class Client implements Callback { ... prints "callback called with " + p }','class AnotherClient implements Callback { ... prints p squared }','Callback d = new Client();','AnotherClient ob = new AnotherClient();','d.callback(42);','d = ob;','d.callback(42);'],
 steps:[{line:0,note:'The interface only <b>names</b> the method. No body.'},
  {line:1,note:'Client gives one implementation.'},{line:2,note:'AnotherClient gives a different one.'},
  {line:3,vars:{d:{ref:'c'}},heap:{c:{cls:'Client',f:{callback:'prints value'}}},note:'<b>d</b> has the interface type, but points to a Client object.'},
  {line:4,vars:{ob:{ref:'a'}},heap:{a:{cls:'AnotherClient',f:{callback:'prints square'}}}},
  {line:5,out:'callback called with 42',note:'Java checks the <b>actual object</b> at run time: Client\'s version runs.'},
  {line:6,vars:{d:{ref:'a'}},note:'Now d refers to the AnotherClient object.'},
  {line:7,out:'Another version of callback\np squared is 1764',note:'Same call, different object, different method: <b>one interface, multiple methods</b>.'}]},
tryit:{sim:'model',intro:'Build a class that implements an interface. Will it compile?',
 inputs:[{id:'a',label:'Implements methX()',type:'toggle',value:true},{id:'b',label:'Implements methY()',type:'toggle',value:true},{id:'p',label:'Methods declared public',type:'toggle',value:true},{id:'x',label:'Interface XYZ extends ABC (adds methZ)',type:'toggle',value:false},{id:'c',label:'Implements methZ()',type:'toggle',value:false}],
 compute:v=>{let err=null;if(!v.a)err='MyClass is not abstract and does not override abstract method methX()';else if(!v.b)err='does not override abstract method methY()';else if(v.x&&!v.c)err='does not override abstract method methZ() (inherited through XYZ extends ABC)';else if(!v.p)err='attempting to assign weaker access privileges; was public';
  return{svg:`<pre class="code">interface ABC { void methX(); void methY(); }\n${v.x?'interface XYZ extends ABC { void methZ(); }\n':''}class MyClass implements ${v.x?'XYZ':'ABC'} {\n${v.a?'  '+(v.p?'public ':'')+'void methX() { ... }\n':''}${v.b?'  '+(v.p?'public ':'')+'void methY() { ... }\n':''}${v.c?'  '+(v.p?'public ':'')+'void methZ() { ... }\n':''}}</pre><pre class="out">${err?'error: '+err:'Compiles'}</pre>`,outs:[['Result',err?'Compile error':'Compiles','']],note:'<b>Why:</b> '+(err?'a class that implements an interface must implement <b>every</b> method in it (and in the interfaces it extends), and they must be <b>public</b>.':'every method in the interface chain is implemented and public.')};}},
example:{title:'interface with a constant and two implementations',
 html:`<pre class="code">interface Callback {
    int LIMIT = 100;                 // public static final
    void callback(int p);            // public abstract
}
class Client implements Callback {
    public void callback(int p) { System.out.println("callback called with " + p); }
    void extra() { System.out.println("Classes may define other members too."); }
}
class AnotherClient implements Callback {
    public void callback(int p) {
        System.out.println("Another version of callback");
        System.out.println("p squared is " + (p * p));
    }
}
class Demo2 {
    public static void main(String args[]) {
        Callback d = new Client();
        d.callback(42);
        // d.extra();                // error: not declared in Callback
        d = new AnotherClient();
        d.callback(42);
        System.out.println("LIMIT = " + Callback.LIMIT);
    }
}</pre>
<pre class="out">callback called with 42
Another version of callback
p squared is 1764
LIMIT = 100</pre>
<p class="note">The book passes 91 but prints 1764, which is 42 × 42; 42 is used here so the output matches.</p>`},
compare:{title:'extends vs implements',intro:'Two keywords for two relationships.',
 items:[{label:'class extends class',html:'<pre class="code">class Dog <mark class="d">extends</mark> Animal { }</pre>',effect:'inherits code; only <b>one</b> parent class.'},
  {label:'class implements interface',html:'<pre class="code">class Duck <mark class="d">implements</mark> Flyer, Swimmer { }</pre>',effect:'promises to provide the methods; can implement <b>many</b> interfaces.'},
  {label:'interface extends interface',html:'<pre class="code">interface XYZ <mark class="d">extends</mark> ABC { }</pre>',effect:'child interface adds methods; implementers must do the whole chain.'}],
 rule:'Classes extend one class but can implement many interfaces.'},
quiz:[{q:'Interface variables are implicitly:',options:['private','public static final','protected','instance variables'],answer:1,explain:'Constants that must be initialised.',miss:{0:'No.',2:'No.',3:'Interfaces have no instance variables.'},hint:'Constants.'},
 {q:'A class implements an interface but leaves out one method. Result?',options:['Runs','Compile error (unless the class is abstract)','Method returns 0','Warning only'],answer:1,explain:'All methods must be implemented.',miss:{0:'No.',2:'No.',3:'It is an error.'},hint:'Contract.'},
 {q:'<code>Callback c = new Client(); c.extra();</code> where extra() is only in Client:',options:['Works','Compile error','Runtime error','Calls callback()'],answer:1,explain:'An interface reference knows only interface methods.',miss:{0:'The reference type limits what you can call.',2:'Caught at compile time.',3:'No.'},hint:'Reference type.'},
 {q:'How many interfaces can one class implement?',options:['1','2','Any number','0'],answer:2,explain:'Separated by commas.',miss:{0:'That is the limit for extends.',1:'No fixed limit of 2.',3:'No.'},hint:'Comma list.'}],
exam:[{q:'Q. What is an interface? Give its syntax.',marks:'2 marks',a:'<p>An interface is a reference type declared with the interface keyword that specifies what a class must do but not how. It contains method signatures without bodies and constants (public static final).</p><pre class="code">access interface Name {\n    return-type method1(parameter-list);\n    type finalVar = value;\n}</pre>'},
 {q:'Q. Explain how interfaces are implemented and accessed through interface references, with an example.',marks:'10 marks',a:`<p>An interface defines method signatures (implicitly public and abstract) and constants (implicitly public static final). A class uses the <b>implements</b> clause and must implement all methods as public with matching signatures. It may add other members. A class can implement many interfaces (comma-separated), which gives multiple inheritance in Java.</p>
<pre class="code">interface Callback { void callback(int p); }
class Client implements Callback {
    public void callback(int p) { System.out.println("callback called with " + p); }
}
class AnotherClient implements Callback {
    public void callback(int p) { System.out.println("p squared is " + (p*p)); }
}
Callback d = new Client();  d.callback(42);     // callback called with 42
d = new AnotherClient();    d.callback(42);     // p squared is 1764</pre>
<p><b>Interface references:</b> a variable of interface type can refer to any implementing object. The method executed is decided at run time by the actual object (dynamic method resolution). The reference can only call methods declared in the interface.</p>
<p><b>Extending interfaces:</b> <code>interface XYZ extends ABC { void methZ(); }</code>; a class implementing XYZ must implement methX, methY and methZ.</p>`}]
});

L({id:'java:2.1.6',source:'OOP Using Java, Module II, 2.1.6',
core:`Differences between an <b>interface</b> and an <b>abstract class</b> (book table): <b>Methods</b>: interface has only abstract methods; abstract class can have abstract and non-abstract. <b>Variables</b>: interface variables are by default <b>final</b> (only static and final); abstract class can have final, non-final, static and non-static variables. <b>Implementation</b>: an interface cannot provide implementation; an abstract class can. <b>Keyword</b>: an interface is implemented with <b>implements</b>; an abstract class is extended with <b>extends</b>. <b>Extending</b>: an interface can extend only other interfaces; an abstract class can extend a class and implement many interfaces. <b>Access</b>: interface members are <b>public</b> by default; an abstract class can have private, protected members. <b>Multiple inheritance</b>: interface supports it; abstract class does not. Example: <code>public interface Drawable { void draw(); }</code> vs <code>public abstract class Shape { public abstract void draw(); }</code>. (Note: since Java 8, interfaces may also have default and static methods; see Module IV 4.2.)`,
terms:[['Interface','pure contract; implements; multiple allowed'],['Abstract class','partial class; extends; one parent only'],['Constructor','abstract classes can have one; interfaces cannot']],
analogy:{title:'a job description vs a half-trained employee',
 story:`<p>An <b>interface</b> is a job description: "must be able to drive, must be able to cook". It lists duties, not skills. One person can meet many job descriptions. An <b>abstract class</b> is a trainee who already knows some things (implemented methods, own data) but still has some skills to learn (abstract methods). A person has only one such "training parent".</p>`,
 map:[['Job description: duties only','interface: abstract methods, constants'],['One person, many job roles','class implements many interfaces'],['Trainee with some skills','abstract class with some method bodies'],['Trainee\'s own notebook','non-final instance variables'],['Only one training parent','extends only one class']],
 limit:'modern Java interfaces may contain default methods, so the line is less sharp than in the book\'s table.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Interface vs abstract class, point by point.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Interface vs abstract class'},
  {id:'ih',kind:'box',x:265,y:110,w:400,h:56,text:'interface Drawable',size:18,s:.9,fill:'#e6eef6'},
  {id:'ah',kind:'box',x:695,y:110,w:400,h:56,text:'abstract class Shape',size:18,s:.9,fill:'#eaf2e6'},
  {id:'i1',kind:'text',x:265,y:180,size:15,text:'only abstract methods',o:0},
  {id:'a1',kind:'text',x:695,y:180,size:15,text:'abstract + normal methods',o:0},
  {id:'i2',kind:'text',x:265,y:220,size:15,text:'variables: static final only',o:0},
  {id:'a2',kind:'text',x:695,y:220,size:15,text:'any kind of variable',o:0},
  {id:'i3',kind:'text',x:265,y:260,size:15,text:'no implementation',o:0},
  {id:'a3',kind:'text',x:695,y:260,size:15,text:'can give implementation',o:0},
  {id:'i4',kind:'text',x:265,y:300,size:15,text:'used with implements',o:0},
  {id:'a4',kind:'text',x:695,y:300,size:15,text:'used with extends',o:0},
  {id:'i5',kind:'text',x:265,y:340,size:15,text:'extends only interfaces',o:0},
  {id:'a5',kind:'text',x:695,y:340,size:15,text:'extends a class + many interfaces',o:0},
  {id:'i6',kind:'text',x:265,y:380,size:15,text:'members public by default',o:0},
  {id:'a6',kind:'text',x:695,y:380,size:15,text:'private, protected allowed',o:0},
  {id:'i7',kind:'text',x:265,y:420,size:15,text:'supports multiple inheritance',o:0},
  {id:'a7',kind:'text',x:695,y:420,size:15,text:'no multiple inheritance',o:0},
  {id:'j8',kind:'text',x:480,y:475,size:13,text:'since Java 8, interfaces may also have default and static methods (Module IV)',o:0}
 ],
 steps:[
  {cap:'<b>Methods</b>: an interface has only abstract methods; an abstract class can mix abstract and normal ones. <b>Variables</b>: interface variables are static final only.',
   to:{i1:{o:1,d:.2},a1:{o:1,d:.5},i2:{o:1,d:.9},a2:{o:1,d:1.2}}},
  {cap:'<b>Implementation</b>: an interface gives none; an abstract class can. <b>Keyword</b>: implements vs extends.',
   to:{i3:{o:1,d:.2},a3:{o:1,d:.5},i4:{o:1,d:.9},a4:{o:1,d:1.2}}},
  {cap:'<b>Extending</b>: an interface extends only interfaces. <b>Access</b>: interface members are public by default. <b>Multiple inheritance</b>: only interfaces support it.',
   to:{i5:{o:1,d:.2},a5:{o:1,d:.5},i6:{o:1,d:.9},a6:{o:1,d:1.2},i7:{o:1,d:1.6},a7:{o:1,d:1.9},ih:{hl:1,d:2.2},j8:{o:1,d:2.6}}}
 ]},
tryit:{sim:'buckets',intro:'Interface or abstract class?',prompt:'Tap a statement, then the right side.',
 buckets:['Interface','Abstract class','Both'],
 items:[{text:'Used with implements',bucket:0,why:'Classes implement interfaces.'},{text:'Used with extends by a class',bucket:1,why:'Classes extend abstract classes.'},{text:'Can have private fields',bucket:1,why:'Interface members are public.'},
  {text:'Variables are always static final',bucket:0,why:'Interface constants.'},{text:'Supports multiple inheritance',bucket:0,why:'A class can implement many.'},{text:'Cannot be instantiated with new',bucket:2,why:'Neither can be instantiated.'},
  {text:'Can have constructors',bucket:1,why:'Abstract classes can; interfaces cannot.'},{text:'Can declare abstract methods',bucket:2,why:'Both can.'}]},
example:{title:'one class using both',
 html:`<pre class="code">interface Drawable { void draw(); }               // contract
abstract class Shape {                            // partial class
    String colour = "red";                        // non-final field
    abstract double area();
    void show() { System.out.println(colour + " shape, area " + area()); }
}
class Circle extends Shape implements Drawable {  // one class, many interfaces
    double r = 1;
    double area() { return 3.14 * r * r; }
    public void draw() { System.out.println("Drawing circle"); }
}
public class Test {
    public static void main(String[] a) {
        Circle c = new Circle();
        c.draw();
        c.show();
    }
}</pre>
<pre class="out">Drawing circle
red shape, area 3.14</pre>`},
compare:{title:'Drawable as interface vs abstract class',intro:'Same idea written two ways.',
 items:[{label:'Interface',html:'<pre class="code">public <mark class="d">interface</mark> Drawable {\n    void draw();\n}\nclass Circle <mark class="d">implements</mark> Drawable, Serializable { ... }</pre>',effect:'Circle can still extend another class and implement more interfaces.'},
  {label:'Abstract class',html:'<pre class="code">public <mark class="d">abstract class</mark> Shape {\n    public abstract void draw();\n}\nclass Circle <mark class="d">extends</mark> Shape { ... }</pre>',effect:'Circle has used its one parent slot; but Shape can share fields and code.'}],
 rule:'Interface for "can do" across unrelated classes; abstract class for shared code in a family.'},
quiz:[{q:'Which supports multiple inheritance in Java?',options:['Abstract class','Interface','Final class','Both'],answer:1,explain:'Classes can implement many interfaces.',miss:{0:'Only one parent class.',2:'Cannot be extended at all.',3:'Abstract classes do not.'},hint:'implements A, B.'},
 {q:'Members of an interface are by default:',options:['private','protected','public','default'],answer:2,explain:'Public by default.',miss:{0:'No.',1:'No.',3:'No.'},hint:'Contract for everyone.'},
 {q:'Which can have non-final instance variables?',options:['Interface','Abstract class'],answer:1,explain:'Interface variables are static final.',miss:{0:'Interfaces have only constants.'},hint:'Own data.'}],
exam:[{q:'Q. Give two differences between an interface and an abstract class.',marks:'2 marks',a:'<p>(1) An interface has only abstract methods; an abstract class can have abstract and non-abstract methods. (2) An interface supports multiple inheritance (implements A, B); an abstract class does not (extends one class).</p>'},
 {q:'Q. Differentiate between interface and abstract class.',marks:'5 marks',a:`<table class="t"><tr><th>Basis</th><th>Interface</th><th>Abstract class</th></tr>
<tr><td>Methods</td><td>Only abstract</td><td>Abstract and non-abstract</td></tr>
<tr><td>Variables</td><td>Only static and final</td><td>Final, non-final, static, non-static</td></tr>
<tr><td>Implementation</td><td>Cannot provide</td><td>Can provide</td></tr>
<tr><td>Keyword</td><td>implements</td><td>extends</td></tr>
<tr><td>Extends</td><td>Only other interfaces</td><td>A class, and can implement many interfaces</td></tr>
<tr><td>Access of members</td><td>Public by default</td><td>Can be private, protected, etc.</td></tr>
<tr><td>Multiple inheritance</td><td>Supported</td><td>Not supported</td></tr>
<tr><td>Example</td><td>interface Drawable { void draw(); }</td><td>abstract class Shape { abstract void draw(); }</td></tr></table>`}]
});
L({id:'java:2.2.1',source:'OOP Using Java, Module II, 2.2 and 2.2.1',
core:`Topic 2.2: <b>exception handling</b> lets a program deal with unexpected situations at run time, instead of crashing: handle, log or recover, giving reliable, user-friendly programs. 2.2.1: an <b>exception</b> is an unwanted or unexpected event at <b>run time</b> that disturbs the normal flow of instructions. <b>Error vs Exception</b>: an <b>Error</b> is a serious problem a reasonable application should <b>not</b> try to catch (e.g. StackOverflowError, from the JVM/JRE); an <b>Exception</b> is a condition an application <b>might</b> catch (e.g. NullPointerException). Both are subclasses of <b>Throwable</b>, the root of the hierarchy. <b>Default handling</b>: the method creates an <b>exception object</b> (name, description, program state) and hands it to the JVM: this is <b>throwing</b>. The JVM searches the <b>call stack</b> in reverse order for a matching <b>exception handler</b>. If none is found, the <b>default exception handler</b> prints the details and ends the program abnormally, e.g. <code>Exception in thread "main" java.lang.NullPointerException</code>. Java uses <b>5 keywords</b>: <b>try</b> (code to monitor), <b>catch</b> (handle), <b>throw</b> (throw manually), <b>throws</b> (declare in method signature), <b>finally</b> (always runs after try).`,
terms:[['Exception','run-time event that disturbs normal flow; may be caught'],['Error','serious JVM problem; should not be caught'],['Throwable','root class of all errors and exceptions'],['Call stack','ordered list of methods called to reach the current one'],['Exception handler','a catch block that matches the exception type'],['Default exception handler','JVM part that prints the trace and stops the program']],
analogy:{title:'a complaint going up the office ladder',
 story:`<p>A clerk finds a problem (exception). He writes a <b>complaint slip</b> (exception object) and passes it to his supervisor, who passes it to the manager, and so on (call stack in reverse). Whoever is trained for <b>that</b> kind of problem handles it (matching catch). If nobody up the chain can handle it, the <b>head office</b> (default handler) announces it and shuts the counter (program ends).</p>`,
 map:[['Problem found','exception occurs'],['Complaint slip','exception object'],['Passing it upward','JVM searching the call stack in reverse'],['Person trained for that issue','catch block with matching type'],['Head office closes counter','default handler ends program'],['Building on fire','Error: not something a clerk should handle']],
 limit:'people may pass on slips slowly; the JVM search is instant.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What an exception is, Error vs Exception, and how the JVM handles one by default.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'What is an exception?'},
  {id:'l1',kind:'box',x:200,y:250,w:150,h:46,text:'line 1',size:15,o:1,s:1,fill:'#eaf2e6'},
  {id:'l2',kind:'box',x:380,y:250,w:150,h:46,text:'line 2',size:15,o:1,s:1,fill:'#eaf2e6'},
  {id:'l3',kind:'box',x:560,y:250,w:150,h:46,text:'line 3',size:15,o:1,s:1,fill:'#f8e3dc'},
  {id:'l4',kind:'box',x:740,y:250,w:150,h:46,text:'line 4',size:15,o:1,s:1,fill:'#eaf2e6'},
  {id:'run',kind:'flow',from:'l1',to:'l3',art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'bang',art:'bolt',x:560,y:180,s:.9,o:0},
  {id:'nt',kind:'text',x:480,y:360,size:15,text:'an unexpected event at run time breaks the normal flow',o:0},
  {id:'th',kind:'box',x:480,y:120,w:240,h:54,text:'Throwable',size:18,o:0,s:.6,fill:'#e6eef6'},
  {id:'er',kind:'box',x:280,y:260,w:300,h:70,text:'Error',sub:'serious: e.g. StackOverflowError',o:0,s:.6,fill:'#f8e3dc'},
  {id:'ex',kind:'box',x:680,y:260,w:300,h:70,text:'Exception',sub:'catchable: NullPointerException',o:0,s:.6,fill:'#eaf2e6'},
  {id:'k1',kind:'flow',from:'er',to:'th',art:'dot',n:1,period:1.2,o:0},
  {id:'k2',kind:'flow',from:'ex',to:'th',art:'dot',n:1,period:1.2,o:0},
  {id:'s1',kind:'box',x:220,y:380,w:220,h:46,text:'main()',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'s2',kind:'box',x:220,y:320,w:220,h:46,text:'a()',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'s3',kind:'box',x:220,y:260,w:220,h:46,text:'b()  ← problem',size:15,o:0,s:.6,fill:'#f8e3dc'},
  {id:'obj',art:'doc',x:520,y:200,s:.8,o:0,label:'exception object',ly:62},
  {id:'jvm',art:'cpu',x:760,y:200,s:.9,o:0,label:'JVM',ly:62},
  {id:'tf',kind:'flow',from:'s3',to:'jvm',art:'doc',n:1,period:1.8,arc:-40,o:0},
  {id:'sr',kind:'text',x:600,y:330,size:14,text:'searches the call stack in reverse for a handler',o:0},
  {id:'msg',kind:'text',x:480,y:450,size:14,text:'none found → Exception in thread "main" java.lang.NullPointerException',o:0},
  {id:'kw',kind:'text',x:480,y:200,size:22,text:'try · catch · throw · throws · finally',o:0}
 ],
 steps:[
  {cap:'An <b>exception</b> is an unwanted event at <b>run time</b> that disturbs the normal flow of instructions.',
   to:{run:{o:1,d:.2},bang:{o:1,d:1.2},l3:{hl:1,d:1.2},nt:{o:1,d:1.6}}},
  {cap:'Both <b>Error</b> and <b>Exception</b> come from <b>Throwable</b>. An Error is serious and should not be caught; an Exception is something an application might catch.',
   to:{title:{text:'Error vs Exception'},l1:{o:0},l2:{o:0},l3:{o:0,hl:0},l4:{o:0},run:{o:0},bang:{o:0},nt:{o:0},th:{o:1,s:1,d:.2},er:{o:1,s:1,d:.6},ex:{o:1,s:1,d:.9},k1:{o:1,d:1.2},k2:{o:1,d:1.3}}},
  {cap:'Default handling: the method creates an <b>exception object</b> and hands it to the JVM (<b>throwing</b>). The JVM searches the <b>call stack in reverse</b> for a handler.',
   to:{title:{text:'Default handling'},th:{o:0},er:{o:0},ex:{o:0},k1:{o:0},k2:{o:0},s1:{o:1,s:1,d:.2},s2:{o:1,s:1,d:.3},s3:{o:1,s:1,d:.4},obj:{o:1,d:.8},jvm:{o:1,d:1},tf:{o:1,d:1.2},sr:{o:1,d:1.6}}},
  {cap:'If no handler is found, the <b>default handler</b> prints the details and ends the program abnormally. Java gives five keywords to do better.',
   to:{msg:{o:1,d:.2},s1:{o:0,d:1.2},s2:{o:0,d:1.2},s3:{o:0,d:1.2},obj:{o:0,d:1.2},jvm:{o:0,d:1.2},tf:{o:0,d:1.2},sr:{o:0,d:1.2},kw:{o:1,d:1.6}}}
 ]},
tryit:{sim:'buckets',intro:'Error or Exception?',prompt:'Tap each item, then a bucket.',
 buckets:['Error (do not catch)','Exception (may catch)'],
 items:[{text:'StackOverflowError',bucket:0,why:'JVM ran out of stack: a run-time environment problem.'},{text:'OutOfMemoryError',bucket:0,why:'JVM out of memory.'},
  {text:'NullPointerException',bucket:1,why:'Using a null reference; the program can catch it.'},{text:'ArithmeticException',bucket:1,why:'e.g. divide by zero.'},
  {text:'ArrayIndexOutOfBoundsException',bucket:1,why:'Bad array index.'},{text:'NumberFormatException',bucket:1,why:'e.g. Integer.parseInt("abc").'},{text:'VirtualMachineError',bucket:0,why:'Problem in the JVM itself.'}]},
example:{title:'default handling vs your own handler',
 html:`<pre class="code">class ThrowsExecpDemo {
    public static void main(String args[]) {
        String str = null;
        System.out.println(str.length());     // no try-catch
        System.out.println("End");            // never reached
    }
}</pre>
<pre class="out">Exception in thread "main" java.lang.NullPointerException
    at ThrowsExecpDemo.main(ThrowsExecpDemo.java:4)</pre>
<pre class="code">class Handled {
    public static void main(String args[]) {
        String str = null;
        try {
            System.out.println(str.length());
        } catch (NullPointerException e) {
            System.out.println("str was null");
        } finally {
            System.out.println("finally always runs");
        }
        System.out.println("End");
    }
}</pre>
<pre class="out">str was null
finally always runs
End</pre>`},
compare:{title:'Error vs Exception',intro:'Both extend Throwable.',
 items:[{label:'Error',html:'<pre class="diagram">Throwable\n └─ <mark class="d">Error</mark>\n     └─ StackOverflowError</pre>',effect:'serious problem in the JVM/JRE; a reasonable application should not try to catch it.'},
  {label:'Exception',html:'<pre class="diagram">Throwable\n └─ <mark class="d">Exception</mark>\n     └─ RuntimeException\n         └─ NullPointerException</pre>',effect:'a condition that user programs should catch and handle.'}],
 rule:'Catch Exceptions; let Errors stop the program.'},
quiz:[{q:'What is the root class of all exceptions and errors?',options:['Exception','Error','Throwable','Object only'],answer:2,explain:'Throwable heads both branches.',miss:{0:'Exception is one branch.',1:'Error is the other branch.',3:'Throwable itself extends Object, but the hierarchy\'s base is Throwable.'},hint:'Can be thrown.'},
 {q:'If no matching handler is found anywhere in the call stack:',options:['The exception is ignored','The default handler prints it and ends the program','The program restarts','It becomes an Error'],answer:1,explain:'Abnormal termination with a stack trace.',miss:{0:'Never ignored.',2:'No.',3:'No.'},hint:'Default handler.'},
 {q:'Which keyword declares exceptions in a method signature?',options:['throw','throws','try','finally'],answer:1,explain:'throws in the signature.',miss:{0:'throw actually throws an object.',2:'try monitors code.',3:'finally runs cleanup.'},hint:'Plural.'}],
exam:[{q:'Q. Differentiate between error and exception.',marks:'2 marks',a:'<p>An <b>Error</b> indicates a serious problem (e.g. StackOverflowError) related to the run-time environment that a reasonable application should not try to catch. An <b>Exception</b> indicates a condition (e.g. NullPointerException) that an application might try to catch. Both are subclasses of Throwable.</p>'},
 {q:'Q. What is an exception? Explain the exception hierarchy and default exception handling.',marks:'5 marks',a:`<p>An exception is an unwanted or unexpected event that occurs at run time and disturbs the normal flow of the program.</p>
<pre class="diagram">          Throwable
        ┌─────┴─────┐
    Exception      Error
        │            └─ StackOverflowError
  RuntimeException
        └─ NullPointerException, ArithmeticException</pre>
<p><b>Default handling:</b> when an exception occurs, the method creates an exception object (name, description, state) and hands it to the JVM (throwing). The JVM searches the call stack in reverse for a matching exception handler. If found, the exception is passed to it. If not, the default exception handler prints the details and terminates the program abnormally.</p>
<p>Java uses five keywords: try, catch, throw, throws and finally.</p>`}]
});

L({id:'java:2.2.3',source:'OOP Using Java, Module II, 2.2.3',
core:`One piece of code can raise <b>more than one</b> kind of exception. You can write <b>several catch clauses</b> after one try. When an exception is thrown, the catch blocks are checked <b>in order</b>; the <b>first</b> whose type matches runs, the rest are <b>skipped</b>, and execution continues after the try/catch. Book MultiCatch: with no command-line argument, x = 0, so <code>42 / x</code> throws <b>ArithmeticException</b> ("Divide by 0"); with one argument, x = 1, the division works but <code>z[42] = 99</code> on a 1-element array throws <b>ArrayIndexOutOfBoundsException</b>. Rule: <b>subclass catch blocks must come before superclass ones</b>, because a superclass catch (e.g. <code>Exception</code>) also catches all its subclasses; a later subclass catch would be <b>unreachable</b>, which is a <b>compile error</b> in Java.`,
terms:[['Multiple catch','several catch blocks after one try'],['First match wins','only one catch runs'],['Unreachable code','code that can never run; Java reports a compile error'],['args.length','number of command-line arguments']],
analogy:{title:'sorting letters at a post office',
 story:`<p>A sorter has trays in order: "Delhi", "Mumbai", then "Anywhere in India". Each letter goes into the <b>first</b> tray that fits. If you put "Anywhere in India" first, every letter lands there and the Delhi and Mumbai trays are never used. Java refuses that order outright.</p>`,
 map:[['Letter','exception object'],['Trays in order','catch blocks in order'],['First tray that fits','first matching catch runs'],['"Anywhere in India" tray','catch (Exception e)'],['Delhi tray after it is useless','unreachable catch: compile error']],
 limit:'a post office would just waste trays; Java stops compiling.'},
watch:{sim:'trace',intro:'Book MultiCatch run <b>with one argument</b> (x = 1).',code:['try {','  int x = args.length;','  System.out.println("x = " + x);','  int y = 42 / x;','  int z[] = { 1 };','  z[42] = 99;','} catch (ArithmeticException e) {','  System.out.println("Divide by 0: " + e);','} catch (ArrayIndexOutOfBoundsException e) {','  System.out.println("Array index oob: " + e);','}','System.out.println("After try/catch blocks.");'],
 steps:[{line:1,vars:{x:1},note:'One command-line argument, so x = 1.'},{line:2,out:'x = 1'},
  {line:3,vars:{y:42},note:'42 / 1 = 42. No problem this time.'},{line:4,vars:{z:{ref:'z'}},heap:{z:{cls:'int[1]',f:{'[0]':1}}},note:'z has only index 0.'},
  {line:5,ex:'ArrayIndexOutOfBoundsException: 42',note:'z[42] does not exist. An exception is thrown; the rest of try is skipped.'},
  {line:6,note:'First catch: ArithmeticException? <b>No match</b>, skip.'},
  {line:9,out:'Array index oob: java.lang.ArrayIndexOutOfBoundsException: 42',note:'Second catch matches and runs.'},
  {line:11,out:'After try/catch blocks.',note:'Execution continues normally.'}]},
tryit:{sim:'model',intro:'Run MultiCatch with 0 or more arguments, and choose the order of the catch blocks.',
 inputs:[{id:'n',label:'Number of command-line arguments',min:0,max:3,step:1,value:0},{id:'o',label:'Catch order',type:'select',options:['Arithmetic, then ArrayIndex','Exception first, then Arithmetic'],value:0}],
 compute:v=>{if(v.o===1)return{svg:'<pre class="out">error: exception ArithmeticException has already been caught</pre>',outs:[['Result','Compile error','']],note:'<b>Why:</b> catch(Exception) also catches ArithmeticException, so the second block could never run. Subclasses must come <b>before</b> superclasses.'};
  const out=v.n===0?'x = 0\nDivide by 0: java.lang.ArithmeticException: / by zero\nAfter try/catch blocks.':'x = '+v.n+'\nArray index oob: java.lang.ArrayIndexOutOfBoundsException: 42\nAfter try/catch blocks.';
  return{svg:`<pre class="out">${out}</pre>`,outs:[['Catch that ran',v.n===0?'ArithmeticException':'ArrayIndexOutOfBounds','']],note:'<b>Why:</b> '+(v.n===0?'x = 0, so 42 / x fails first; the array line is never reached.':'x = '+v.n+', so the division works and z[42] fails instead.')};}},
example:{title:'Java 7 multi-catch with |',
 html:`<pre class="code">public class Multi {
    public static void main(String[] args) {
        String[] tests = { "10", "abc", "0" };
        for (String t : tests) {
            try {
                int n = Integer.parseInt(t);       // may throw NumberFormatException
                System.out.println(100 / n);       // may throw ArithmeticException
            } catch (NumberFormatException | ArithmeticException e) {
                System.out.println("Problem with \\"" + t + "\\": " + e.getClass().getSimpleName());
            }
        }
    }
}</pre>
<pre class="out">10
Problem with "abc": NumberFormatException
Problem with "0": ArithmeticException</pre>
<p class="note">The | form (Java 7+) handles two unrelated exception types in one block. It is an extra; your book uses separate catch blocks.</p>`},
compare:{title:'Correct vs wrong catch order',intro:'Only the order changes.',
 items:[{label:'Subclass first',html:'<pre class="code">catch (<mark class="d">ArithmeticException</mark> e) { ... }\ncatch (<mark class="d">Exception</mark> e) { ... }</pre>',effect:'compiles. Specific problems get specific handling; everything else falls to the general block.'},
  {label:'Superclass first',html:'<pre class="code">catch (<mark class="d">Exception</mark> e) { ... }\ncatch (<mark class="d">ArithmeticException</mark> e) { ... }  // unreachable</pre>',effect:'<b>compile error</b>: the second catch can never run.'}],
 rule:'Specific before general.'},
quiz:[{q:'How many catch blocks run for one exception?',options:['All matching ones','Only the first matching one','The last one','None'],answer:1,explain:'The rest are bypassed.',miss:{0:'Only one runs.',2:'Order matters, first match wins.',3:'One runs if it matches.'},hint:'First match.'},
 {q:'Why must catch(ArithmeticException) come before catch(Exception)?',options:['Style only','Otherwise it is unreachable, a compile error','It runs faster','Java sorts them anyway'],answer:1,explain:'Exception catches its subclasses too.',miss:{0:'It is a rule.',2:'No.',3:'Java does not reorder.'},hint:'Unreachable.'},
 {q:'MultiCatch with no arguments prints:',options:['Array index oob','Divide by 0','Nothing','x = 1'],answer:1,explain:'x = 0 so 42 / 0.',miss:{0:'The division fails first.',2:'It prints x = 0 and the message.',3:'x = 0.'},hint:'args.length = 0.'}],
exam:[{q:'Q. Can a try block have multiple catch blocks?',marks:'2 marks',a:'<p>Yes. When an exception occurs, the catch blocks are checked in order and the first whose type matches is executed; the others are skipped. Subclass exceptions must be caught before superclass exceptions, otherwise the later catch is unreachable and causes a compile error.</p>'},
 {q:'Q. Explain catching multiple exceptions with a program.',marks:'5 marks',a:`<p>A single try block may throw different exceptions, so it can be followed by several catch blocks. Each is inspected in order; the first matching one executes; the others are bypassed; execution continues after the try/catch.</p>
<pre class="code">class MultiCatch {
    public static void main(String args[]) {
        try {
            int x = args.length;
            System.out.println("x = " + x);
            int y = 42 / x;
            int z[] = { 1 };
            z[42] = 99;
        } catch (ArithmeticException e) {
            System.out.println("Divide by 0: " + e);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index oob: " + e);
        }
        System.out.println("After try/catch blocks.");
    }
}</pre>
<p>Without arguments: Divide by 0. With one argument: Array index oob. Rule: subclasses before superclasses; <code>catch(Exception e)</code> placed first makes later catches unreachable (compile error).</p>`}]
});

L({id:'java:2.2.4',source:'OOP Using Java, Module II, 2.2.4',
core:`Java exceptions are of two main types: (1) <b>Built-in exceptions</b>: predefined in Java libraries, e.g. <b>NullPointerException</b> (using a null reference: <code>a.charAt(0)</code> when a is null), <b>StringIndexOutOfBoundsException</b> (<code>"Welcome to Java".charAt(24)</code>, the string has only 15 characters), ArithmeticException, ArrayIndexOutOfBoundsException, NumberFormatException, ClassNotFoundException, IOException, FileNotFoundException. (2) <b>User-defined exceptions</b>: when built-in ones cannot describe a situation, create your own class that <b>extends Exception</b>, usually with a constructor that calls <code>super(message)</code>, and <code>throw</code> it. Book: <b>MyException</b> is thrown when an account balance is <b>less than 1000</b>; output lists accounts 101–104 and then "MyException: Balance is less than 1000" for Abhinav (888.0).`,
terms:[['Built-in exception','predefined in Java libraries'],['User-defined exception','your own class extending Exception'],['super(str)','passes the message to the Exception constructor'],['printStackTrace()','prints the exception name, message and where it happened'],['getMessage()','returns only the message text']],
analogy:{title:'standard and custom alarms',
 story:`<p>A building comes with <b>standard alarms</b>: fire, smoke, burglar (built-in exceptions). A bank adds its <b>own alarm</b>: "low cash in ATM" (user-defined). It is wired into the same alarm panel (extends Exception) and goes off when the bank's rule is broken (throw when balance &lt; 1000).</p>`,
 map:[['Fire / smoke alarm','NullPointerException, ArithmeticException'],['Bank\'s own "low cash" alarm','class MyException extends Exception'],['Wired into the same panel','extends Exception, caught by catch'],['Rule that triggers it','if (bal[i] &lt; 1000) throw ...'],['Alarm label','message passed to super(str)']],
 limit:'a custom alarm needs wiring; a custom exception needs a class.'},
watch:{sim:'trace',intro:'The book\'s MyException program (balances list).',code:['for (int i = 0; i < 5; i++) {','  System.out.println(accno[i]+"\\t"+name[i]+"\\t"+bal[i]);','  if (bal[i] < 1000) {','    MyException me = new MyException("Balance is less than 1000");','    throw me;','  }','}','catch (MyException e) { e.printStackTrace(); }'],
 steps:[{line:1,vars:{i:0},out:'101\tNisha\t20000.0'},{line:2,note:'20000 &lt; 1000? No.'},
  {line:1,vars:{i:1},out:'102\tShubham\t22000.0'},{line:1,vars:{i:2},out:'103\tSushant\t4600.0'},
  {line:1,vars:{i:3},out:'104\tAbhinav\t888.0'},{line:2,note:'888 &lt; 1000? <b>Yes</b>.'},
  {line:3,vars:{me:{ref:'e'}},heap:{e:{cls:'MyException',f:{message:'"Balance is less than 1000"'}}},note:'Create our own exception object with a message.'},
  {line:4,ex:'MyException thrown',note:'<b>throw</b> it. The loop stops immediately; i = 4 is never reached.'},
  {line:7,out:'MyException: Balance is less than 1000\n    at MyException.main(MyException.java:...)',note:'The catch prints the stack trace.'}]},
tryit:{sim:'model',intro:'Choose the code that runs inside try. Which built-in exception is thrown?',
 inputs:[{id:'k',label:'Code',type:'select',options:['String a = null; a.charAt(0);','"Welcome to Java".charAt(24);','int[] z = new int[2]; z[5] = 1;','int x = 10 / 0;','Integer.parseInt("12a");','"Welcome to Java".charAt(3);'],value:1}],
 compute:v=>{const R=[['NullPointerException','a refers to no object, so calling a method on it fails.'],['StringIndexOutOfBoundsException','"Welcome to Java" has 15 characters (index 0–14); 24 is outside.'],['ArrayIndexOutOfBoundsException','z has indexes 0 and 1 only.'],['ArithmeticException: / by zero','integer division by zero is not allowed.'],['NumberFormatException','"12a" is not a valid integer.'],['No exception: prints c','index 3 is valid: W-e-l-c.']][v.k];
  return{svg:`<pre class="out" style="font-size:18px">${R[0]}</pre>`,outs:[['Thrown',R[0],'']],note:'<b>Why:</b> '+R[1]};}},
example:{title:'a user-defined exception',
 html:`<pre class="code">class LowBalanceException extends Exception {        // user-defined
    LowBalanceException(String msg) { super(msg); }
}
class Account {
    double bal;
    Account(double b) { bal = b; }
    void withdraw(double amt) throws LowBalanceException {
        if (bal - amt &lt; 1000)
            throw new LowBalanceException("Balance would fall below 1000");
        bal -= amt;
        System.out.println("Withdrawn " + amt + ", balance " + bal);
    }
}
public class Bank {
    public static void main(String[] args) {
        Account a = new Account(5000);
        try {
            a.withdraw(2000);
            a.withdraw(2500);
        } catch (LowBalanceException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}</pre>
<pre class="out">Withdrawn 2000.0, balance 3000.0
Error: Balance would fall below 1000</pre>`},
compare:{title:'Built-in vs user-defined',intro:'Who creates the class?',
 items:[{label:'Built-in',html:'<pre class="code">String s = null;\ns.length();   // <mark class="d">NullPointerException</mark>, thrown by the JVM</pre>',effect:'class already exists in Java; usually thrown automatically by the JVM.'},
  {label:'User-defined',html:'<pre class="code">class MyException <mark class="d">extends Exception</mark> { ... }\nthrow new MyException("Balance is less than 1000");</pre>',effect:'you write the class for a rule of your program and throw it yourself.'}],
 rule:'Use built-in exceptions for general problems, your own for business rules.'},
quiz:[{q:'A user-defined exception class usually:',options:['extends Exception','implements Runnable','extends Error','is final'],answer:0,explain:'class MyException extends Exception.',miss:{1:'Runnable is for threads.',2:'Errors are for serious JVM problems.',3:'Not required.'},hint:'Same family.'},
 {q:'<code>"Hello".charAt(10)</code> throws:',options:['NullPointerException','StringIndexOutOfBoundsException','ArithmeticException','No exception'],answer:1,explain:'Index outside 0–4.',miss:{0:'The string is not null.',2:'No division.',3:'10 is out of range.'},hint:'String index.'},
 {q:'In the book program, which account triggers MyException?',options:['101 Nisha','103 Sushant','104 Abhinav','None'],answer:2,explain:'888 &lt; 1000.',miss:{0:'20000.',1:'4600 is above 1000.',3:'Abhinav triggers it.'},hint:'Below 1000.'}],
exam:[{q:'Q. What is a user-defined exception?',marks:'2 marks',a:'<p>When built-in exceptions cannot describe a situation, a programmer creates their own exception class by extending Exception, e.g. <code>class MyException extends Exception { MyException(String s){ super(s); } }</code>, and throws it with <code>throw new MyException("...")</code>.</p>'},
 {q:'Q. Explain the types of exceptions with examples.',marks:'5 marks',a:`<p><b>1. Built-in exceptions</b> are predefined in Java libraries: NullPointerException, StringIndexOutOfBoundsException, ArithmeticException, ArrayIndexOutOfBoundsException, NumberFormatException, IOException, etc.</p>
<pre class="code">try { String a = null; System.out.println(a.charAt(0)); }
catch (NullPointerException e) { System.out.println("NullPointerException.."); }</pre>
<p><b>2. User-defined exceptions</b> are created by the programmer by extending Exception, for situations built-in exceptions cannot describe.</p>
<pre class="code">class MyException extends Exception {
    MyException(String s) { super(s); }
}
if (bal &lt; 1000) throw new MyException("Balance is less than 1000");</pre>`}]
});

L({id:'java:2.2.5',source:'OOP Using Java, Module II, 2.2.5',
core:`<b>throw vs throws</b> (book table): <b>throw</b> is used <b>inside</b> a method or block to throw an exception <b>explicitly</b>; it is followed by an <b>instance</b> (object) of an exception; only <b>one</b> exception can be thrown at a time. <b>throws</b> is used in the <b>method signature</b> to <b>declare</b> exceptions the method might throw; it is followed by exception <b>class names</b>; several can be listed, e.g. <code>main() throws IOException, SQLException</code>; it is mainly used to propagate <b>checked</b> exceptions. (The book adds that throw alone can only propagate unchecked exceptions; in practice a checked exception can be thrown with throw only if the method also declares it with throws or catches it.) <b>final vs finally</b>: <b>final</b> is a keyword/modifier that restricts classes (no inheritance), methods (no overriding) and variables (constant); a final method runs only when called. <b>finally</b> is a <b>block</b> in exception handling, attached to try/catch, that <b>always runs</b> whether an exception occurs or not, used to clean up resources.`,
terms:[['throw','statement: throw new X(...);  inside a method'],['throws','clause: void m() throws X, Y'],['Checked exception','must be caught or declared (IOException)'],['final','modifier: constant / no override / no subclass'],['finally','block that always runs after try/catch']],
analogy:{title:'raising an alarm vs a warning sign; a sealed box vs the closing routine',
 story:`<p><b>throw</b> is actually <b>pulling the fire alarm</b> (one alarm, right now). <b>throws</b> is the <b>sign on the door</b>: "This lab may cause chemical burns" (it warns callers in advance; can list several dangers).</p><p><b>final</b> is a <b>sealed box</b>: nothing can be changed. <b>finally</b> is the <b>closing routine</b> of a shop: lights off and shutter down, whether the day went well or badly.</p>`,
 map:[['Pulling the alarm','throw new ArithmeticException()'],['Warning sign on the door','void read() throws IOException'],['Several dangers on one sign','throws IOException, SQLException'],['Sealed box','final variable/method/class'],['Closing routine every day','finally block']],
 limit:'a warning sign is optional politeness; for checked exceptions Java forces you to write throws or catch.'},
watch:{sim:'trace',intro:'throw, throws and finally in one small program.',code:['static void check(int age) throws Exception {','  if (age < 18) throw new Exception("Not eligible");','  System.out.println("Eligible");','}','try {','  check(15);','} catch (Exception e) {','  System.out.println(e.getMessage());','} finally {','  System.out.println("finally runs");','}'],
 steps:[{line:0,note:'<b>throws</b> in the signature <b>warns</b> callers: this method may throw Exception.'},
  {line:5,vars:{age:15},note:'main calls check(15) inside try.'},
  {line:1,ex:'throw new Exception("Not eligible")',note:'15 &lt; 18, so <b>throw</b> creates and throws one exception object right now.'},
  {line:6,note:'Control jumps to the matching catch. "Eligible" is never printed.'},
  {line:7,out:'Not eligible'},
  {line:9,out:'finally runs',note:'<b>finally</b> runs after the catch. It would also run if no exception had happened.'}]},
tryit:{sim:'model',intro:'Change the age and see which blocks run. finally always does.',
 inputs:[{id:'a',label:'age passed to check()',min:10,max:25,step:1,value:15},{id:'f',label:'Include a finally block',type:'toggle',value:true}],
 compute:v=>{const ex=v.a<18;const out=(ex?'Not eligible':'Eligible')+(v.f?'\nfinally runs':'')+'\nprogram continues';
  return{svg:`<pre class="out">${out}</pre>`,outs:[['Exception thrown?',ex?'Yes':'No',''],['catch ran?',ex?'Yes':'No',''],['finally ran?',v.f?'Yes':'(no finally)','']],note:'<b>Why:</b> '+(ex?'age '+v.a+' &lt; 18 so throw ran and the catch handled it.':'no exception, so the catch was skipped.')+(v.f?' finally runs in <b>both</b> cases.':'')};}},
example:{title:'throws with a checked exception, and final vs finally',
 html:`<pre class="code">import java.io.*;
public class Demo {
    static final int MAX = 3;                         // final variable
    static void readFile(String name) throws IOException {   // declare
        if (!name.endsWith(".txt"))
            throw new IOException("Only .txt allowed");       // throw
        System.out.println("Reading " + name);
    }
    public static void main(String[] args) {
        String[] files = { "a.txt", "b.pdf" };
        for (int i = 0; i &lt; files.length &amp;&amp; i &lt; MAX; i++) {
            try {
                readFile(files[i]);
            } catch (IOException e) {
                System.out.println("Error: " + e.getMessage());
            } finally {
                System.out.println("closing " + files[i]);    // always
            }
        }
    }
}</pre>
<pre class="out">Reading a.txt
closing a.txt
Error: Only .txt allowed
closing b.pdf</pre>`},
compare:{title:'throw vs throws',intro:'One letter, different job.',
 items:[{label:'throw',html:'<pre class="code">void m() {\n  <mark class="d">throw new ArithmeticException("x");</mark>\n}</pre>',effect:'inside the body; followed by an object; one at a time; actually throws.'},
  {label:'throws',html:'<pre class="code">void m() <mark class="d">throws IOException, SQLException</mark> {\n  ...\n}</pre>',effect:'in the signature; followed by class names; can list many; only declares.'}],
 rule:'throw does it; throws warns about it.'},
quiz:[{q:'Which is followed by an exception OBJECT?',options:['throw','throws','final','finally'],answer:0,explain:'throw new X();',miss:{1:'throws is followed by class names.',2:'Not exception-related.',3:'finally is a block.'},hint:'new.'},
 {q:'Where is throws written?',options:['Inside the method body','In the method signature','In catch','After finally'],answer:1,explain:'void m() throws X.',miss:{0:'That is throw.',2:'No.',3:'No.'},hint:'Declaration.'},
 {q:'When does finally run?',options:['Only on exception','Only without exception','Always after try/catch','Never'],answer:2,explain:'Whether or not an exception occurs.',miss:{0:'Also without.',1:'Also with.',3:'It runs.'},hint:'Always.'},
 {q:'A final method:',options:['Always runs','Cannot be overridden','Runs after try','Throws exceptions'],answer:1,explain:'final restricts overriding.',miss:{0:'Runs only when called.',2:'That is finally.',3:'No.'},hint:'Modifier.'}],
exam:[{q:'Q. Differentiate between final and finally.',marks:'2 marks',a:'<p><b>final</b> is a keyword/modifier used to restrict classes (cannot be inherited), methods (cannot be overridden) and variables (constant). <b>finally</b> is a block used with try/catch that always executes, whether an exception occurs or not, to clean up resources.</p>'},
 {q:'Q. Differentiate between throw and throws with examples.',marks:'5 marks',a:`<table class="t"><tr><th>throw</th><th>throws</th></tr>
<tr><td>Throws an exception explicitly inside a method or block</td><td>Declares in the method signature the exceptions a method may throw</td></tr>
<tr><td>Followed by an instance of an exception</td><td>Followed by exception class names</td></tr>
<tr><td>Used within the method</td><td>Used with the method signature</td></tr>
<tr><td>Only one exception at a time</td><td>Can declare multiple exceptions</td></tr>
<tr><td>Used mainly for unchecked exceptions (book)</td><td>Mainly used to propagate checked exceptions</td></tr></table>
<pre class="code">void check(int age) throws Exception {          // throws
    if (age &lt; 18) throw new Exception("Not eligible");   // throw
}
void read() throws IOException, SQLException { ... }</pre>`}]
});
L({id:'java:2.3.1',source:'OOP Using Java, Module II, 2.3 and 2.3.1',
core:`Topic 2.3: a program can throw exceptions <b>explicitly</b> with <b>throw</b> to signal an error and pass control to a handler. 2.3.1: <b>throws</b>: if a method can cause an exception it does not handle, it must say so with a <b>throws clause</b>: <code>type name(params) throws exception-list</code>. This is required for all exceptions <b>except Error, RuntimeException and their subclasses</b>; otherwise it is a <b>compile-time error</b>. Book ThrowsDemo: <code>throwOne()</code> throws IllegalAccessException; it compiles only after adding <code>throws IllegalAccessException</code> and a try-catch in main ("Inside throwOne." / "Caught java.lang.IllegalAccessException: demo"). <b>finally</b>: a block after try/catch that <b>always</b> runs, so clean-up code (closing a file) is not skipped when an exception changes the flow. Three cases: (1) no exception → finally runs, then remaining code; (2) exception not handled by catch → finally runs, then the program <b>terminates</b> (remaining code skipped); (3) exception handled → catch, then finally, then remaining code. <b>throw</b>: <code>throw ThrowableInstance;</code> stops the flow immediately; the nearest matching catch gets it; otherwise outer try blocks are checked; if none, the default handler prints the trace. An exception can be <b>rethrown</b> from a catch (book ThrowDemo: "Caught inside demoproc." then "Recaught: java.lang.NullPointerException: demo").`,
terms:[['throws clause','lists exceptions a method may pass to its caller'],['finally','block that always executes after try/catch'],['Rethrow','throw e; inside a catch, passing the exception further'],['Unchecked','Error/RuntimeException: no throws needed']],
analogy:{title:'a courier service',
 story:`<p><b>throws</b> is the courier's note on a parcel: "Fragile: may break". The receiver must be ready (try/catch) or pass the warning on. <b>throw</b> is the moment the parcel actually breaks and the courier reports it. <b>finally</b> is the courier always getting a signature on the delivery sheet, whether the parcel arrived fine or broken. <b>Rethrowing</b> is the local office noting the damage and then forwarding the complaint to head office.</p>`,
 map:[['"Fragile" note on parcel','throws IllegalAccessException'],['Parcel breaks, report filed','throw new IllegalAccessException("demo")'],['Receiver ready for damage','try { ... } catch'],['Signature always taken','finally'],['Local office forwards complaint','catch { ...; throw e; }']],
 limit:'a courier may forget the signature; Java never skips finally (unless the JVM itself stops).'},
watch:{sim:'trace',intro:'Book case 3: exception occurs and is handled. Then compare with the other cases in Try it.',code:['try {','  System.out.println("Inside try block");','  int data = 35 / 0;','  System.out.println(data);','} catch (ArithmeticException e) {','  System.out.println("Exception handled");','  System.out.println(e);','} finally {','  System.out.println("finally block executed");','}','System.out.println("remaining code");'],
 steps:[{line:1,out:'Inside try block'},{line:2,ex:'ArithmeticException: / by zero',note:'35 / 0 throws. The next line in try is skipped.'},
  {line:4,note:'The catch type matches.'},{line:5,out:'Exception handled'},{line:6,out:'java.lang.ArithmeticException: / by zero'},
  {line:8,out:'finally block executed',note:'finally runs after the catch.'},{line:10,out:'remaining code',note:'Because the exception was handled, the program continues.'}]},
tryit:{sim:'model',intro:'Try the book\'s three finally cases.',
 inputs:[{id:'d',label:'Divisor in data = 35 / d',min:0,max:7,step:1,value:0},{id:'c',label:'catch block catches',type:'select',options:['ArithmeticException','NullPointerException'],value:0}],
 compute:v=>{let out='Inside try block\n',cs;if(v.d!==0){out+=Math.floor(35/v.d)+'\nfinally block executed\nremaining code';cs='Case 1: no exception. Catch is skipped; finally runs; program continues.';}
  else if(v.c===0){out+='Exception handled\njava.lang.ArithmeticException: / by zero\nfinally block executed\nremaining code';cs='Case 3: exception handled. Catch, then finally, then remaining code.';}
  else{out+='finally block executed\nException in thread "main" java.lang.ArithmeticException: / by zero';cs='Case 2: exception not handled (catch is for NullPointerException). finally still runs, then the program terminates; "remaining code" is never printed.';}
  return{svg:`<pre class="out">${out}</pre>`,outs:[['finally ran?','Yes',''],['Program continued?',(v.d===0&&v.c===1)?'No':'Yes','']],note:'<b>Why:</b> '+cs};}},
example:{title:'throws + throw + rethrow (book programs)',
 html:`<pre class="code">class ThrowsDemo {
    static void throwOne() throws IllegalAccessException {   // declare
        System.out.println("Inside throwOne.");
        throw new IllegalAccessException("demo");            // throw
    }
    static void demoproc() {
        try {
            throw new NullPointerException("demo");
        } catch (NullPointerException e) {
            System.out.println("Caught inside demoproc.");
            throw e;                                         // rethrow
        }
    }
    public static void main(String args[]) {
        try { throwOne(); }
        catch (IllegalAccessException e) { System.out.println("Caught " + e); }
        try { demoproc(); }
        catch (NullPointerException e) { System.out.println("Recaught: " + e); }
    }
}</pre>
<pre class="out">Inside throwOne.
Caught java.lang.IllegalAccessException: demo
Caught inside demoproc.
Recaught: java.lang.NullPointerException: demo</pre>
<p class="note">Remove <code>throws IllegalAccessException</code> and the program will not compile: it is a checked exception. NullPointerException needs no throws because it is a RuntimeException.</p>`},
compare:{title:'With and without finally',intro:'Exception not caught by the catch block.',
 items:[{label:'No finally',html:'<pre class="code">try { file.open(); 35/0; }\ncatch (NullPointerException e) { }\n<mark class="d">file.close();</mark></pre>',effect:'the exception escapes, so close() is <b>never reached</b>. The file stays open.'},
  {label:'With finally',html:'<pre class="code">try { file.open(); 35/0; }\ncatch (NullPointerException e) { }\n<mark class="d">finally { file.close(); }</mark></pre>',effect:'close() runs <b>before</b> the exception leaves the method. Clean-up is guaranteed.'}],
 rule:'Put clean-up in finally, not after the try.'},
quiz:[{q:'Which exceptions do NOT need to be listed in throws?',options:['IOException','Error and RuntimeException subclasses','IllegalAccessException','ClassNotFoundException'],answer:1,explain:'Unchecked ones are exempt.',miss:{0:'IOException is checked.',2:'Checked; the book\'s example needs it.',3:'Checked.'},hint:'Unchecked.'},
 {q:'An exception occurs and no catch matches. Does finally run?',options:['Yes, then the program terminates','No','Only if there is a return','Only in main'],answer:0,explain:'Book case 2.',miss:{1:'finally always runs.',2:'No.',3:'No.'},hint:'Always.'},
 {q:'What does <code>throw e;</code> inside a catch do?',options:['Ignores e','Rethrows e to an outer handler','Restarts try','Prints e'],answer:1,explain:'Passes it further up.',miss:{0:'No.',2:'No.',3:'No.'},hint:'Two chances to handle.'}],
exam:[{q:'Q. What is the use of the finally block?',marks:'2 marks',a:'<p>finally is a block that follows try/catch and always executes whether an exception occurs or not, and whether it is caught or not. It is used for clean-up such as closing files or connections.</p>'},
 {q:'Q. Explain throw, throws and finally with examples.',marks:'10 marks',a:`<p><b>throws:</b> if a method can cause a checked exception it does not handle, it declares it: <code>type name(params) throws ExceptionList</code>. Not needed for Error or RuntimeException. Missing it causes a compile-time error.</p>
<pre class="code">static void throwOne() throws IllegalAccessException {
    throw new IllegalAccessException("demo");
}</pre>
<p><b>throw:</b> throws an exception explicitly: <code>throw ThrowableInstance;</code> Execution stops; the nearest matching catch handles it; otherwise outer try blocks, then the default handler. An exception can be rethrown from a catch.</p>
<p><b>finally:</b> always executes after try/catch. Three cases: (1) no exception: try, finally, rest; (2) exception not handled: finally runs, then program ends; (3) exception handled: catch, finally, rest.</p>
<pre class="code">try { int data = 35 / 0; }
catch (ArithmeticException e) { System.out.println("Exception handled"); }
finally { System.out.println("finally block executed"); }
System.out.println("remaining code");</pre>`}]
});

L({id:'java:2.3.2',source:'OOP Using Java, Module II, 2.3.2',
core:`A Java <b>exception is an object</b> that describes an exceptional condition that occurred in a piece of code. When it arises, an object representing it is <b>created and thrown</b> in the method that caused it. That method can <b>handle</b> it itself or <b>pass it on</b>; at some point it is <b>caught and processed</b>. Exceptions come from two sources: (1) <b>generated by the Java run-time system</b>: basic errors that violate Java language rules or limits of the environment (divide by zero, null reference, bad index); (2) <b>manually generated by your code</b> with throw, usually to report an error condition to the caller of a method. Exception handling is managed with <b>five keywords</b>: <b>try</b>, <b>catch</b>, <b>throw</b>, <b>throws</b>, <b>finally</b>.`,
terms:[['Exception object','carries the type, message and stack trace'],['Thrown','handed to the run-time system'],['Caught','received by a matching catch block'],['System-generated','thrown by the JVM automatically'],['Manually generated','thrown by your code with throw']],
analogy:{title:'a referee\'s card',
 story:`<p>In football the <b>referee</b> shows a card automatically when a rule of the game is broken (JVM-generated: divide by zero). A <b>team captain</b> can also raise a complaint on purpose when the team's own rule is broken (your code throws). Either way the card is a <b>thing</b> with details written on it (exception object), and someone must deal with it.</p>`,
 map:[['Card with details','exception object'],['Referee shows card for game rule','JVM throws ArithmeticException'],['Captain raises a complaint','throw new MyException()'],['Someone deals with it','catch block'],['Five match officials','try, catch, throw, throws, finally']],
 limit:'a card cannot be passed to another match; an exception can be passed up to the calling method.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. An exception is an object that is created, thrown and caught. Where do exceptions come from?',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'An exception is an object'},
  {id:'m',kind:'box',x:220,y:250,w:220,h:70,text:'method',sub:'problem happens',o:1,s:1,fill:'#f8e3dc'},
  {id:'ob',art:'doc',x:220,y:150,s:.8,o:0,label:'exception object',ly:62},
  {id:'c1',kind:'box',x:520,y:250,w:220,h:70,text:'caller',sub:'pass it on?',o:0,s:.6,fill:'#fff6dc'},
  {id:'c2',kind:'box',x:800,y:250,w:220,h:70,text:'handler',sub:'catch + process',o:0,s:.6,fill:'#eaf2e6'},
  {id:'f1',kind:'flow',from:'m',to:'c1',art:'dot',n:2,period:1.6,arc:0,o:0},
  {id:'f2',kind:'flow',from:'c1',to:'c2',art:'dot',n:2,period:1.6,arc:0,o:0},
  {id:'rt',art:'cpu',x:260,y:240,s:1,o:0,label:'1 Java run-time system',ly:62},
  {id:'rtx',kind:'text',x:260,y:330,size:14,text:'divide by zero · null reference · bad index',o:0},
  {id:'yc',art:'pencil',x:700,y:240,s:1,o:0,label:'2 your code: throw',ly:62},
  {id:'ycx',kind:'text',x:700,y:330,size:14,text:'report an error to the caller',o:0},
  {id:'kw',kind:'text',x:480,y:430,size:18,text:'try · catch · throw · throws · finally',o:0}
 ],
 steps:[
  {cap:'When something goes wrong, an <b>object</b> describing it is created and <b>thrown</b> in the method that caused it.',
   to:{ob:{o:1,d:.3},m:{hl:1,d:.3}}},
  {cap:'That method can handle it itself or <b>pass it on</b>. At some point it is <b>caught</b> and processed.',
   to:{m:{hl:0},c1:{o:1,s:1,d:.2},f1:{o:1,d:.4},f2:{o:1,d:1.1},c2:{o:1,s:1,d:.9,hl:1}}},
  {cap:'Exceptions have two sources: the <b>Java run-time system</b> (rule violations like divide by zero), and <b>your own code</b>, using <b>throw</b> to tell the caller about an error.',
   to:{title:{text:'Two sources'},m:{o:0},ob:{o:0},c1:{o:0},f1:{o:0},f2:{o:0},c2:{o:0,hl:0},rt:{o:1,d:.2},rtx:{o:1,d:.6},yc:{o:1,d:1.1},ycx:{o:1,d:1.5},kw:{o:1,d:2}}}
 ]},
tryit:{sim:'buckets',intro:'Who generates each exception?',prompt:'Tap each, then a bucket.',
 buckets:['Java run-time system','Your code (manual throw)'],
 items:[{text:'int x = 5 / 0;',bucket:0,why:'Language rule broken; JVM throws ArithmeticException.'},{text:'arr[10] on a 3-element array',bucket:0,why:'JVM checks bounds.'},{text:'s.length() when s is null',bucket:0,why:'JVM throws NullPointerException.'},
  {text:'if (age &lt; 18) throw new Exception("minor");',bucket:1,why:'Your rule, thrown on purpose.'},{text:'throw new MyException("Balance &lt; 1000");',bucket:1,why:'User-defined condition.'}]},
example:{title:'both sources in one program',
 html:`<pre class="code">public class Sources {
    static void setMarks(int m) {
        if (m &lt; 0 || m &gt; 100)
            throw new IllegalArgumentException("marks must be 0-100");   // manual
        System.out.println("marks = " + m);
    }
    public static void main(String[] args) {
        try { int r = 10 / 0; }                                          // run-time
        catch (ArithmeticException e) { System.out.println("JVM: " + e.getMessage()); }
        try { setMarks(120); }
        catch (IllegalArgumentException e) { System.out.println("Code: " + e.getMessage()); }
    }
}</pre>
<pre class="out">JVM: / by zero
Code: marks must be 0-100</pre>`},
compare:{title:'Handle it vs pass it on',intro:'What the method does with the exception.',
 items:[{label:'Handle',html:'<pre class="code">void read() {\n  <mark class="d">try</mark> { ... } <mark class="d">catch</mark> (IOException e) { ... }\n}</pre>',effect:'the problem is dealt with inside; callers never see it.'},
  {label:'Pass on',html:'<pre class="code">void read() <mark class="d">throws IOException</mark> {\n  ...\n}</pre>',effect:'the caller must handle it (or pass it further).'}],
 rule:'Every exception is eventually caught, by your code or by the default handler.'},
quiz:[{q:'An exception in Java is:',options:['A keyword','An object','A loop','A package'],answer:1,explain:'An object describing the condition.',miss:{0:'Keywords handle it.',2:'No.',3:'No.'},hint:'Created with new.'},
 {q:'Manually generated exceptions are usually used to:',options:['Speed up code','Report an error condition to the caller','Replace loops','Close files'],answer:1,explain:'As stated in the book.',miss:{0:'No.',2:'No.',3:'That is finally.'},hint:'Tell the caller.'},
 {q:'Which is NOT one of the five exception keywords?',options:['try','catch','final','throws'],answer:2,explain:'It is finally, not final.',miss:{0:'It is one.',1:'It is one.',3:'It is one.'},hint:'Spelling.'}],
exam:[{q:'Q. What is an exception object?',marks:'2 marks',a:'<p>An exception in Java is an object that describes an exceptional condition that occurred in code. It is created and thrown in the method where the problem occurred; the method can handle it or pass it on, and eventually it is caught and processed.</p>'},
 {q:'Q. Explain the fundamentals of throwing exceptions.',marks:'5 marks',a:'<p>When an exceptional situation arises, an object representing the exception is created and thrown in the method that caused it. The method may handle it (try-catch) or pass it on (throws). At some point it is caught and processed.</p><p>Exceptions are generated by: (1) the <b>Java run-time system</b>, for basic errors that violate the rules of the language or limits of the environment (e.g. ArithmeticException, NullPointerException); (2) <b>your own code</b>, manually using throw, to report an error condition to the caller.</p><p>Handling uses five keywords: <b>try</b> (code to monitor), <b>catch</b> (handle), <b>throw</b> (throw manually), <b>throws</b> (declare), <b>finally</b> (code that must always run).</p><pre class="code">if (marks &gt; 100) throw new IllegalArgumentException("invalid");</pre>'}]
});

L({id:'java:2.3.3',source:'OOP Using Java, Module II, 2.3.3',
core:`Java defines many exception classes in <b>java.lang</b>; the most common are subclasses of <b>RuntimeException</b>. Built-in exceptions are divided into two kinds. <b>Checked exceptions</b> (compile-time exceptions): checked by the <b>compiler</b>; you must handle them with try-catch or declare them with throws, or the code will not compile. Examples: ClassNotFoundException, CloneNotSupportedException, IllegalAccessException, InstantiationException, InterruptedException, NoSuchFieldException, NoSuchMethodException, and IOException / FileNotFoundException (FileInputStream constructor, read(), close()). Because <b>FileNotFoundException is a child of IOException</b>, declaring <code>throws IOException</code> covers both. <b>Unchecked exceptions</b>: not checked at compile time; the program compiles even if you ignore them; they usually come from wrong data at run time. Examples: ArithmeticException, ArrayIndexOutOfBoundsException, ArrayStoreException, ClassCastException, IllegalArgumentException, IllegalStateException, NegativeArraySizeException, NullPointerException, NumberFormatException, StringIndexOutOfBoundsException, UnsupportedOperationException. <code>int result = 35 / 0;</code> compiles but fails at run time.`,
terms:[['Checked exception','compiler forces you to catch or declare it'],['Unchecked exception','RuntimeException and subclasses; not checked by compiler'],['RuntimeException','parent of most unchecked exceptions'],['IOException','checked; parent of FileNotFoundException']],
analogy:{title:'checks before a flight vs turbulence in the air',
 story:`<p><b>Checked</b> exceptions are like airport checks: before take-off (compile time) the staff insist you show a passport. No passport plan, no boarding. <b>Unchecked</b> exceptions are like turbulence: nobody checks for it at the gate; it happens during the flight (run time), often because of conditions you did not expect (bad data).</p>`,
 map:[['Gate check before boarding','compiler checks checked exceptions'],['"Show your passport plan"','try-catch or throws IOException'],['Turbulence mid-flight','ArithmeticException at run time'],['Nobody checked at the gate','no compile error for unchecked']],
 limit:'turbulence is not your fault; unchecked exceptions usually are bugs or bad input you could have checked.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Checked vs unchecked built-in exceptions: when does Java catch the problem?',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Checked vs unchecked'},
  {id:'cp',art:'cpu',x:250,y:150,s:.9,label:'compile time',ly:62},
  {id:'rn',art:'pc',x:710,y:150,s:.9,label:'run time',ly:56},
  {id:'ck',kind:'box',x:250,y:300,w:360,h:90,text:'Checked',sub:'compiler forces try-catch or throws',o:0,s:.6,fill:'#e6eef6'},
  {id:'ckx',kind:'text',x:250,y:380,size:13,text:'IOException · FileNotFoundException',o:0},
  {id:'ckx2',kind:'text',x:250,y:405,size:13,text:'ClassNotFoundException · InterruptedException',o:0},
  {id:'uc',kind:'box',x:710,y:300,w:360,h:90,text:'Unchecked',sub:'compiles fine, fails on bad data',o:0,s:.6,fill:'#f8e3dc'},
  {id:'ucx',kind:'text',x:710,y:380,size:13,text:'ArithmeticException · NullPointerException',o:0},
  {id:'ucx2',kind:'text',x:710,y:405,size:13,text:'ArrayIndexOutOfBounds · NumberFormatException',o:0},
  {id:'code',kind:'text',x:710,y:470,size:16,text:'int result = 35 / 0;  // compiles, then crashes',o:0},
  {id:'io',kind:'text',x:250,y:470,size:14,text:'throws IOException also covers FileNotFoundException',o:0}
 ],
 steps:[
  {cap:'Java\'s built-in exceptions (in java.lang, mostly under <b>RuntimeException</b>) fall into two groups, split by <b>when</b> the problem is caught.',
   to:{cp:{hl:1,d:.2},rn:{hl:1,d:.6}}},
  {cap:'<b>Checked</b> exceptions are checked by the <b>compiler</b>. You must handle them with try-catch or declare them with <b>throws</b>, or the code will not compile.',
   to:{cp:{hl:0},rn:{hl:0},ck:{o:1,s:1,d:.2,hl:1},ckx:{o:1,d:.8},ckx2:{o:1,d:1},io:{o:1,d:1.6}}},
  {cap:'<b>Unchecked</b> exceptions are not checked at compile time. The program compiles, then fails at <b>run time</b> on wrong data, like 35 / 0.',
   to:{ck:{hl:0},uc:{o:1,s:1,d:.2,hl:1},ucx:{o:1,d:.8},ucx2:{o:1,d:1},code:{o:1,d:1.6}}}
 ]},
tryit:{sim:'buckets',intro:'Checked or unchecked?',prompt:'Tap each exception, then a bucket.',
 buckets:['Checked (compile time)','Unchecked (run time)'],
 items:[{text:'IOException',bucket:0,why:'Must be caught or declared.'},{text:'FileNotFoundException',bucket:0,why:'Subclass of IOException.'},{text:'ClassNotFoundException',bucket:0,why:'Book table of checked exceptions.'},{text:'InterruptedException',bucket:0,why:'Checked.'},
  {text:'ArithmeticException',bucket:1,why:'RuntimeException subclass.'},{text:'NullPointerException',bucket:1,why:'Unchecked.'},{text:'NumberFormatException',bucket:1,why:'Unchecked.'},{text:'ClassCastException',bucket:1,why:'Unchecked.'},{text:'NegativeArraySizeException',bucket:1,why:'Unchecked.'}]},
example:{title:'checked: handle or declare',
 html:`<pre class="code">import java.io.*;
class ReadDemo {
    public static void main(String args[]) {
        try {
            FileInputStream in = new FileInputStream("Hell.txt");   // FileNotFoundException
            int m;
            while ((m = in.read()) != -1)                           // IOException
                System.out.print((char) m);
            in.close();                                             // IOException
        } catch (FileNotFoundException fnfe) {
            System.out.println("File Not Found!");
        } catch (IOException ioe) {
            System.out.println("I/O error occurred: " + ioe);
        }
    }
}</pre>
<pre class="out">File Not Found!       (when Hell.txt does not exist)</pre>
<p>Or simply declare: <code>public static void main(String args[]) throws IOException</code>. One IOException covers FileNotFoundException because it is the parent. FileNotFoundException must be caught <b>before</b> IOException if both are caught.</p>`},
compare:{title:'Checked vs unchecked: what the compiler says',intro:'Neither is handled.',
 items:[{label:'Checked',html:'<pre class="code">FileInputStream f = new FileInputStream("a.txt");</pre><pre class="out"><mark class="d">error: unreported exception FileNotFoundException;\nmust be caught or declared to be thrown</mark></pre>',effect:'the program does not even compile.'},
  {label:'Unchecked',html:'<pre class="code">int result = 35 / 0;</pre><pre class="out">(compiles)\n<mark class="d">Exception in thread "main" java.lang.ArithmeticException: / by zero</mark></pre>',effect:'compiles fine; fails when it runs.'}],
 rule:'Checked = compiler insists. Unchecked = discovered while running.'},
quiz:[{q:'Which is a checked exception?',options:['NullPointerException','IOException','ArithmeticException','NumberFormatException'],answer:1,explain:'IOException must be caught or declared.',miss:{0:'Unchecked.',2:'Unchecked.',3:'Unchecked.'},hint:'Files.'},
 {q:'Why is <code>throws IOException</code> enough for FileNotFoundException too?',options:['It is a subclass of IOException','They are unrelated','The compiler ignores it','It is unchecked'],answer:0,explain:'Parent covers child.',miss:{1:'They are related.',2:'No.',3:'It is checked.'},hint:'Parent class.'},
 {q:'<code>int r = 35 / 0;</code> gives:',options:['Compile error','ArithmeticException at run time','0','Infinity'],answer:1,explain:'Unchecked: compiles, fails at run time.',miss:{0:'Compiler does not check it.',2:'No.',3:'Only for floating point.'},hint:'Run time.'}],
exam:[{q:'Q. Differentiate between checked and unchecked exceptions.',marks:'2 marks',a:'<p><b>Checked</b> exceptions are checked by the compiler at compile time; they must be caught or declared with throws (e.g. IOException, ClassNotFoundException). <b>Unchecked</b> exceptions (RuntimeException and subclasses) are not checked at compile time and occur at run time (e.g. ArithmeticException, NullPointerException).</p>'},
 {q:'Q. Explain Java\'s built-in exceptions with examples.',marks:'5 marks',a:`<p>Built-in exceptions are defined in java.lang (and other packages). They are of two types.</p>
<p><b>Checked exceptions:</b> compile-time; the compiler ensures they are handled. Examples: ClassNotFoundException, CloneNotSupportedException, IllegalAccessException, InstantiationException, InterruptedException, NoSuchFieldException, NoSuchMethodException, IOException, FileNotFoundException. Handled with try-catch or by declaring <code>throws IOException</code>.</p>
<p><b>Unchecked exceptions:</b> subclasses of RuntimeException; not checked at compile time; usually caused by wrong data. Examples: ArithmeticException, ArrayIndexOutOfBoundsException, ClassCastException, IllegalArgumentException, NegativeArraySizeException, NullPointerException, NumberFormatException, StringIndexOutOfBoundsException.</p>
<pre class="code">int a = 35, zero = 0;
int result = a / zero;   // compiles; ArithmeticException at run time</pre>`}]
});

L({id:'java:2.3.4',source:'OOP Using Java, Module II, 2.3.4',
core:`To create your own exception type, declare a <b>subclass of Exception</b> (itself a subclass of Throwable). The subclass need not add anything; its existence in the type system is enough. Exception declares no methods of its own; it inherits <b>Throwable</b>'s methods: <code>getMessage()</code>, <code>getLocalizedMessage()</code>, <code>getCause()</code>, <code>initCause()</code>, <code>getStackTrace()</code>, <code>setStackTrace()</code>, <code>fillInStackTrace()</code>, <code>printStackTrace()</code> and <code>toString()</code> (called by println). Exception has four constructors; two common ones: <code>Exception()</code> and <code>Exception(String msg)</code>. You may <b>override toString()</b> for cleaner output. Book: <b>MyExceptiondemo</b> stores a detail value and is thrown by <code>calculate(a)</code> when a &gt; 10: output "Called calculate(2) / Normal exit / Called calculate(22) / Caught MyExceptiondemo[22]". <b>Chained exceptions</b> (JDK 1.4): attach a <b>cause</b> to an exception with <code>initCause(cause)</code> (only once) and read it with <code>getCause()</code>: "Caught: java.lang.NullPointerException: top tier / Original cause: java.lang.ArithmeticException: Reason".`,
terms:[['Exception subclass','class MyEx extends Exception'],['toString()','text shown when the exception is printed'],['getMessage()','description text only'],['Chained exception','an exception that carries its underlying cause'],['initCause() / getCause()','set / read the cause']],
analogy:{title:'your own complaint form, with a reason attached',
 story:`<p>A hostel makes its own <b>complaint form</b> "Late Entry" on the standard complaint paper (extends Exception). It can print the form the hostel's way (override toString). For a chained exception, the warden staples a second note: "Reason: bus breakdown" (initCause). Whoever reads the complaint can flip to the stapled reason (getCause).</p>`,
 map:[['Standard complaint paper','Exception / Throwable'],['Hostel\'s own "Late Entry" form','class MyExceptiondemo extends Exception'],['Printing it the hostel\'s way','override toString()'],['Stapled reason note','initCause(new ArithmeticException("Reason"))'],['Reading the stapled note','e.getCause()']],
 limit:'you can staple many notes; initCause can be called only once per exception.'},
watch:{sim:'trace',intro:'The book\'s ExceptionDemo1 with an overridden toString().',code:['class MyExceptiondemo extends Exception {','  private int detail;','  MyExceptiondemo(int a) { detail = a; }','  public String toString() { return "MyExceptiondemo[" + detail + "]"; }','}','static void calculate(int a) throws MyExceptiondemo {','  System.out.println("Called calculate(" + a + ")");','  if (a > 10) throw new MyExceptiondemo(a);','  System.out.println("Normal exit");','}','try { calculate(2); calculate(22); }','catch (MyExceptiondemo e) { System.out.println("Caught " + e); }'],
 steps:[{line:0,note:'Our own exception class: a subclass of Exception.'},
  {line:10,note:'calculate(2) is called first.'},{line:6,vars:{a:2},out:'Called calculate(2)'},{line:7,note:'2 &gt; 10? No.'},{line:8,out:'Normal exit'},
  {line:6,vars:{a:22},out:'Called calculate(22)'},
  {line:7,heap:{e:{cls:'MyExceptiondemo',f:{detail:22}}},ex:'throw new MyExceptiondemo(22)',note:'22 &gt; 10: our exception object is created and thrown.'},
  {line:11,out:'Caught MyExceptiondemo[22]',note:'println calls our overridden <b>toString()</b>, so it prints MyExceptiondemo[22] instead of the default name: message.'}]},
tryit:{sim:'model',intro:'Change the limit and the value passed to calculate(), and whether toString() is overridden.',
 inputs:[{id:'v',label:'Value passed',min:0,max:30,step:1,value:22},{id:'l',label:'Limit (throw if value > limit)',min:0,max:30,step:1,value:10},{id:'t',label:'Override toString()',type:'toggle',value:true}],
 compute:v=>{const th=v.v>v.l;const out='Called calculate('+v.v+')\n'+(th?'Caught '+(v.t?'MyExceptiondemo['+v.v+']':'MyExceptiondemo'):'Normal exit');
  return{svg:`<pre class="out">${out}</pre>`,outs:[['Thrown?',th?'Yes':'No','']],note:'<b>Why:</b> '+(th?v.v+' &gt; '+v.l+', so the exception is thrown. '+(v.t?'Our toString() decides the printed text.':'Without overriding, Throwable\'s toString() prints just the class name (no message was given).'):v.v+' is not above '+v.l+', so the method exits normally.')};}},
example:{title:'chained exception (book program)',
 html:`<pre class="code">class ChainExceptionsDemo {
    static void demoexception() {
        NullPointerException e = new NullPointerException("top tier");
        e.initCause(new ArithmeticException("Reason"));     // attach a cause
        throw e;
    }
    public static void main(String args[]) {
        try {
            demoexception();
        } catch (NullPointerException e) {
            System.out.println("Caught: " + e);
            System.out.println("Original cause: " + e.getCause());
        }
    }
}</pre>
<pre class="out">Caught: java.lang.NullPointerException: top tier
Original cause: java.lang.ArithmeticException: Reason</pre>
<table class="t"><tr><th>Throwable method</th><th>Returns / does</th></tr><tr><td>getMessage()</td><td>description</td></tr><tr><td>toString()</td><td>name: description (used by println)</td></tr><tr><td>printStackTrace()</td><td>prints the stack trace</td></tr><tr><td>getStackTrace()</td><td>array of StackTraceElement</td></tr><tr><td>getCause() / initCause()</td><td>read / set the underlying cause</td></tr><tr><td>fillInStackTrace()</td><td>Throwable with completed trace</td></tr></table>`},
compare:{title:'Default toString vs overridden toString',intro:'Same exception, different printout.',
 items:[{label:'Default',html:'<pre class="code">class MyEx extends Exception {\n  MyEx(String s) { super(s); }\n}\nSystem.out.println(new MyEx("bad value"));</pre><pre class="out"><mark class="d">MyEx: bad value</mark></pre>',effect:'Throwable\'s version: class name, colon, message.'},
  {label:'Overridden',html:'<pre class="code">class MyEx extends Exception {\n  int d; MyEx(int a) { d = a; }\n  public String toString() { return "MyEx[" + d + "]"; }\n}</pre><pre class="out"><mark class="d">MyEx[22]</mark></pre>',effect:'your own clean format.'}],
 rule:'Override toString() to control how your exception prints.'},
quiz:[{q:'To create your own exception you:',options:['implement Exception','extend Exception','extend String','use the exception keyword'],answer:1,explain:'Exception is a class.',miss:{0:'Exception is a class, not an interface.',2:'No.',3:'No such keyword.'},hint:'Subclass.'},
 {q:'Which method attaches a cause to an exception?',options:['getCause()','initCause()','setMessage()','addCause()'],answer:1,explain:'initCause(Throwable), only once.',miss:{0:'Reads the cause.',2:'No such method.',3:'No such method.'},hint:'Initialise.'},
 {q:'println(e) on an exception calls:',options:['getMessage()','toString()','printStackTrace()','getCause()'],answer:1,explain:'println uses toString().',miss:{0:'Only the message.',2:'No.',3:'No.'},hint:'Any object.'}],
exam:[{q:'Q. What are chained exceptions?',marks:'2 marks',a:'<p>Added in JDK 1.4, chained exceptions let you associate another exception (the cause) with an exception. initCause(Throwable) sets the cause (only once) and getCause() returns it (or null). Example: a NullPointerException whose cause is an ArithmeticException.</p>'},
 {q:'Q. Explain how to write exception subclasses with an example.',marks:'5 marks',a:`<p>Create a class that extends Exception. Exception defines no methods of its own; it inherits Throwable's methods such as getMessage(), toString(), printStackTrace(), getCause(), initCause(), getStackTrace(). Constructors: Exception() and Exception(String msg). toString() can be overridden for cleaner output.</p>
<pre class="code">class MyExceptiondemo extends Exception {
    private int detail;
    MyExceptiondemo(int a) { detail = a; }
    public String toString() { return "MyExceptiondemo[" + detail + "]"; }
}
class ExceptionDemo1 {
    static void calculate(int a) throws MyExceptiondemo {
        System.out.println("Called calculate(" + a + ")");
        if (a &gt; 10) throw new MyExceptiondemo(a);
        System.out.println("Normal exit");
    }
    public static void main(String args[]) {
        try { calculate(2); calculate(22); }
        catch (MyExceptiondemo e) { System.out.println("Caught " + e); }
    }
}</pre>
<pre class="out">Called calculate(2)
Normal exit
Called calculate(22)
Caught MyExceptiondemo[22]</pre>`}]
});

L({id:'java:2.3.5',source:'OOP Using Java, Module II, 2.3.5',
core:`Exception handling is a powerful mechanism for programs with many dynamic run-time conditions. Think of <b>try, throw and catch</b> as clean ways to handle errors and unusual <b>boundary conditions</b> in program logic. Unlike languages that return <b>error codes</b> to signal failure, Java uses <b>exceptions</b>: when a method cannot do its job, it throws an exception. Caution from the book: exception-handling statements should <b>not</b> be used as a general mechanism for <b>non-local branching</b> (jumping around the program); that makes code confusing and hard to maintain. Book example: numerator 10, denominator 0 inside try; the catch for ArithmeticException prints <b>"Error: Division by zero."</b> and the program does not crash.`,
terms:[['Boundary condition','edge case such as zero, empty input, last index'],['Error code','special return value meaning failure (C style)'],['Non-local branching','jumping to far-away code; do not use exceptions for this'],['Graceful handling','responding to an error without crashing']],
analogy:{title:'a fire exit, not a shortcut',
 story:`<p>A building's <b>fire exit</b> is for emergencies. Using it every day as a shortcut to the canteen (exceptions for normal jumps) confuses everyone and makes the building hard to manage. Old buildings had a "status board" each floor had to check by hand (error codes); a fire exit with an alarm (exception) is clearer: when there is trouble, everyone knows where to go.</p>`,
 map:[['Emergency → fire exit','failure → throw / catch'],['Status board checked by hand','error return codes'],['Using the exit as a shortcut','exceptions for non-local branching (avoid)'],['Calm evacuation','graceful handling, no crash']],
 limit:'an exception can also carry details about the problem, which a fire exit does not.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Exceptions vs error codes, and a division-by-zero example that does not crash.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Exceptions, not error codes'},
  {id:'ec',kind:'box',x:265,y:200,w:380,h:80,text:'Other languages',sub:'return -1 to signal failure',o:0,s:.6,fill:'#f8e3dc'},
  {id:'jx',kind:'box',x:695,y:200,w:380,h:80,text:'Java',sub:'method cannot do its job → throws',o:0,s:.6,fill:'#eaf2e6'},
  {id:'wn',kind:'text',x:480,y:320,size:15,text:'caution: never use exceptions just to jump around the program',o:0},
  {id:'tr',kind:'frame',x:330,y:280,w:440,h:200,o:0},
  {id:'trt',kind:'text',x:330,y:170,size:16,text:'try',o:0},
  {id:'n',kind:'text',x:330,y:230,size:17,text:'numerator = 10',o:0},
  {id:'d',kind:'text',x:330,y:270,size:17,text:'denominator = 0',o:0},
  {id:'dv',kind:'text',x:330,y:320,size:17,text:'10 / 0',o:0},
  {id:'ct',kind:'box',x:760,y:280,w:300,h:80,text:'catch ArithmeticException',sub:'prints "Error: Division by zero."',o:0,s:.6,fill:'#eaf2e6'},
  {id:'fl',kind:'flow',x0:420,y0:320,x1:620,y1:290,art:'doc',n:1,period:1.6,arc:-30,o:0},
  {id:'ok',art:'check',x:760,y:400,s:.8,o:0,label:'program keeps running',ly:50}
 ],
 steps:[
  {cap:'Some languages return <b>error codes</b> to signal failure. In Java, when a method cannot do its job, it <b>throws an exception</b>.',
   to:{ec:{o:1,s:1,d:.2},jx:{o:1,s:1,d:.8}}},
  {cap:'Use try, throw and catch for <b>errors and unusual boundary cases</b>, never as a general way to jump around the program.',
   to:{wn:{o:1,d:.2},jx:{hl:1,d:.2}}},
  {cap:'Book example: inside <b>try</b>, 10 is divided by 0. An <b>ArithmeticException</b> is thrown and the <b>catch</b> prints "Error: Division by zero." The program does not crash.',
   to:{title:{text:'Example: divide by zero'},ec:{o:0},jx:{o:0,hl:0},wn:{o:0},tr:{o:1,d:.2},trt:{o:1,d:.2},n:{o:1,d:.5},d:{o:1,d:.8},dv:{o:1,d:1.1},ct:{o:1,s:1,d:1.4},fl:{o:1,d:1.6},ok:{o:1,d:2.4}}}
 ]},
tryit:{sim:'model',intro:'The book\'s ExceptionHandlingExample. Change the denominator.',
 inputs:[{id:'n',label:'numerator',min:0,max:50,step:1,value:10},{id:'d',label:'denominator',min:0,max:10,step:1,value:0},{id:'h',label:'Wrap in try-catch',type:'toggle',value:true}],
 compute:v=>{let out,ok=true;if(v.d!==0)out='Result: '+Math.trunc(v.n/v.d);else if(v.h)out='Error: Division by zero.';else{out='Exception in thread "main" java.lang.ArithmeticException: / by zero';ok=false;}
  return{svg:`<pre class="out">${out}</pre>`,outs:[['Program ended normally?',ok?'Yes':'No (crash)','']],note:'<b>Why:</b> '+(v.d!==0?'no exception; integer division gives '+Math.trunc(v.n/v.d)+'.':(v.h?'the boundary case 0 is caught and reported politely.':'nothing catches the exception, so the default handler stops the program.'))};}},
example:{title:'the complete mechanism in one program',
 html:`<pre class="code">class InvalidAgeException extends Exception {          // custom (2.3.4)
    InvalidAgeException(String m) { super(m); }
}
public class Admission {
    static void admit(String name, int age) throws InvalidAgeException {   // throws
        if (age &lt; 17) throw new InvalidAgeException(name + " is under 17");  // throw
        System.out.println(name + " admitted");
    }
    public static void main(String[] args) {
        String[] names = { "Asha", "Raj" };
        int[] ages = { 19, 15 };
        for (int i = 0; i &lt;= names.length; i++) {               // bug: &lt;= on purpose
            try {
                admit(names[i], ages[i]);
            } catch (InvalidAgeException e) {                      // checked, ours
                System.out.println("Rejected: " + e.getMessage());
            } catch (ArrayIndexOutOfBoundsException e) {           // unchecked, built-in
                System.out.println("No more students");
            } finally {
                System.out.println("-- record closed");
            }
        }
    }
}</pre>
<pre class="out">Asha admitted
-- record closed
Rejected: Raj is under 17
-- record closed
No more students
-- record closed</pre>`},
compare:{title:'Good use vs misuse of exceptions',intro:'Both "work", only one is good style.',
 items:[{label:'Good',html:'<pre class="code">if (d == 0) throw new ArithmeticException("divide by zero");\n<mark class="d">// for a real error condition</mark></pre>',effect:'signals a failure the caller should know about.'},
  {label:'Misuse',html:'<pre class="code">try {\n  for (int i = 0; ; i++) sum += a[i];\n} catch (ArrayIndexOutOfBoundsException e) { <mark class="d">// used to end the loop</mark> }</pre>',effect:'uses an exception as a jump (non-local branching). Confusing and slow; write <code>i &lt; a.length</code> instead.'}],
 rule:'Exceptions are for exceptional situations, not normal control flow.'},
quiz:[{q:'Java signals method failure mainly through:',options:['Error return codes','Exceptions','goto','Global flags'],answer:1,explain:'The book contrasts this with error codes in other languages.',miss:{0:'That is the older style.',2:'Java has no goto.',3:'No.'},hint:'throw.'},
 {q:'The book warns not to use exception handling for:',options:['Division by zero','File errors','Non-local branching','Custom errors'],answer:2,explain:'It makes code confusing.',miss:{0:'That is a proper use.',1:'Proper use.',3:'Proper use.'},hint:'Jumping around.'},
 {q:'Output of the book example (10 / 0 inside try with ArithmeticException catch)?',options:['Result: 0','Error: Division by zero.','Infinity','Crash'],answer:1,explain:'The catch prints the message.',miss:{0:'No result is computed.',2:'Integer division does not give Infinity.',3:'It is caught.'},hint:'Handled.'}],
exam:[{q:'Q. Why is exception handling better than returning error codes?',marks:'2 marks',a:'<p>With error codes, every caller must check a special return value, and a forgotten check silently gives wrong results. Exceptions transfer control to a handler automatically and cannot be ignored silently; they also carry details (type, message, stack trace). The handling code is kept separate from normal logic.</p>'},
 {q:'Q. Write a program showing the implementation of the exception handling mechanism.',marks:'5 marks',a:`<pre class="code">public class ExceptionHandlingExample {
    public static void main(String[] args) {
        int numerator = 10;
        int denominator = 0;
        try {
            int result = numerator / denominator;     // may throw
            System.out.println("Result: " + result);
        } catch (ArithmeticException e) {
            System.out.println("Error: Division by zero.");
        } finally {
            System.out.println("Done");
        }
    }
}</pre>
<pre class="out">Error: Division by zero.
Done</pre>
<p>try encloses code that may fail; catch handles a specific exception; finally always runs. Java uses exceptions rather than error codes to signal failure. They should be used for errors and boundary conditions, not for general non-local branching, which makes code hard to maintain.</p>`}]
});
L({id:'java:3.1.1',source:'OOP Using Java, Module III intro, 3.1 and 3.1.1',
core:`Initialising every variable each time you create an object is tedious, so Java lets objects <b>initialise themselves</b> when created, using a <b>constructor</b>. A constructor is a special method that: has the <b>same name as the class</b>; has <b>no return type, not even void</b> (its implicit return type is the class itself); is called <b>automatically</b> right after the object is created, before <code>new</code> finishes; and sets initial values or does any set-up the object needs. If you write no constructor, Java supplies a <b>default constructor</b> with an empty body, which is why earlier programs still worked. Book: <code>Table()</code> sets width, height and depth to 10 and prints "Constructing Table"; two objects each print that line and each has volume <b>1000.0</b>.`,
terms:[['Constructor','special method that initialises a new object'],['Same name as class','Table() inside class Table'],['No return type','not even void'],['Default constructor','empty no-argument constructor Java adds if you write none'],['new','creates the object and calls the constructor']],
analogy:{title:'a new phone\'s first-time setup',
 story:`<p>When a new phone is switched on for the first time, a <b>setup wizard</b> runs automatically: language, time zone, Wi-Fi. You do not call it; it runs because the phone is new. Every phone of that model runs the same wizard. If the maker skipped writing a wizard, the phone would still start with factory blanks (default constructor).</p>`,
 map:[['New phone switched on','new Table()'],['Setup wizard runs by itself','constructor called automatically'],['Wizard named after the model','constructor has the class name'],['Wizard returns nothing, phone is ready','no return type'],['Factory blanks with no wizard','default constructor: 0, null']],
 limit:'a wizard can be re-run later; a constructor runs only once per object, at creation.'},
watch:{sim:'trace',intro:'Book TableDemo. Watch the constructor run at each <code>new</code>.',code:['class Table {','  double width, height, depth;','  Table() {','    System.out.println("Constructing Table");','    width = 10; height = 10; depth = 10;','  }','  double volume() { return width * height * depth; }','}','Table myTable1 = new Table();','Table myTable2 = new Table();','System.out.println("Volume is " + myTable1.volume());','System.out.println("Volume is " + myTable2.volume());'],
 steps:[{line:8,vars:{myTable1:{ref:'a'}},heap:{a:{cls:'Table',f:{width:0,height:0,depth:0}}},note:'<b>new</b> creates the object with default 0.0 values...'},
  {line:3,out:'Constructing Table',note:'...and immediately calls the constructor Table().'},
  {line:4,heap:{a:{f:{width:10,height:10,depth:10}}},note:'The constructor sets all three fields to 10.'},
  {line:9,vars:{myTable2:{ref:'b'}},heap:{b:{cls:'Table',f:{width:0,height:0,depth:0}}},note:'Second object.'},
  {line:3,out:'Constructing Table',note:'The constructor runs again, for this object.'},
  {line:4,heap:{b:{f:{width:10,height:10,depth:10}}}},
  {line:10,out:'Volume is 1000.0'},{line:11,out:'Volume is 1000.0',note:'Same constructor, same values, same volume.'}]},
tryit:{sim:'model',intro:'Edit what the Table() constructor sets, and how many objects you create.',
 inputs:[{id:'w',label:'width = ',min:1,max:20,step:1,value:10},{id:'h',label:'height = ',min:1,max:20,step:1,value:10},{id:'d',label:'depth = ',min:1,max:20,step:1,value:10},{id:'n',label:'Objects created with new',min:1,max:4,step:1,value:2}],
 compute:v=>{const vol=v.w*v.h*v.d;return{svg:`<pre class="out">${('Constructing Table\n').repeat(v.n)}${('Volume is '+vol.toFixed(1)+'\n').repeat(v.n)}</pre>`,outs:[['Volume of each',vol,''],['Times constructor ran',v.n,'']],note:'<b>Why:</b> the constructor runs <b>once per new</b>, so it printed '+v.n+' times. Every object gets the same '+v.w+' × '+v.h+' × '+v.d+', because this constructor takes no parameters (3.1.3 shows how to give each object its own values).'};}},
example:{title:'constructor vs a set-up method',
 html:`<pre class="code">class Table {
    double width, height, depth;
    void setDim(double w, double h, double d) {    // ordinary method
        width = w; height = h; depth = d;
    }
    Table() {                                      // constructor
        width = 10; height = 10; depth = 10;
    }
}
public class Demo {
    public static void main(String[] a) {
        Table t1 = new Table();                    // already 10 x 10 x 10
        Table t2 = new Table();
        t2.setDim(2, 3, 4);                        // must remember to call
        System.out.println(t1.width * t1.height * t1.depth);
        System.out.println(t2.width * t2.height * t2.depth);
    }
}</pre>
<pre class="out">1000.0
24.0</pre>
<p class="note">The book's main writes <code>new table()</code> and uses myTable2 without declaring it; this version fixes those typos.</p>`},
compare:{title:'Constructor vs method',intro:'They look similar. Spot the differences.',
 items:[{label:'Constructor',html:'<pre class="code"><mark class="d">Table()</mark> {\n    width = 10;\n}</pre>',effect:'same name as class; no return type; called automatically by new; runs once per object.'},
  {label:'Method',html:'<pre class="code"><mark class="d">void setDim()</mark> {\n    width = 10;\n}</pre>',effect:'any name; has a return type (void here); called by you, any number of times.'}],
 rule:'Constructor = automatic, once, no return type, class name.'},
quiz:[{q:'What is the return type of a constructor?',options:['void','int','None, not even void','The same as its first field'],answer:2,explain:'Its implicit type is the class itself.',miss:{0:'Writing void makes it a normal method.',1:'No.',3:'No.'},hint:'Not even...'},
 {q:'When is a constructor called?',options:['When you call it by name','Automatically when the object is created with new','At program end','When the class is compiled'],answer:1,explain:'new calls it.',miss:{0:'You do not call it like a method.',2:'No.',3:'No.'},hint:'new.'},
 {q:'If you write no constructor:',options:['Compile error','Java provides a default constructor','Objects cannot be created','Fields stay undefined'],answer:1,explain:'An empty default constructor is supplied.',miss:{0:'No.',2:'They can.',3:'They get default values.'},hint:'Always one.'}],
exam:[{q:'Q. What is a constructor?',marks:'2 marks',a:'<p>A constructor is a special method used to initialise an object. It has the same name as the class, has no return type (not even void), and is called automatically when an object is created with new. If none is written, Java provides a default constructor.</p>'},
 {q:'Q. Explain constructors with a program.',marks:'5 marks',a:`<p>A constructor initialises an object immediately when it is created. Features: same name as the class; no return type; called automatically by new; can set initial values or do set-up; if not written, Java supplies an empty default constructor.</p>
<pre class="code">class Table {
    double width, height, depth;
    Table() {
        System.out.println("Constructing Table");
        width = 10; height = 10; depth = 10;
    }
    double volume() { return width * height * depth; }
}
class TableDemo {
    public static void main(String args[]) {
        Table t1 = new Table();
        Table t2 = new Table();
        System.out.println("Volume is " + t1.volume());
        System.out.println("Volume is " + t2.volume());
    }
}</pre>
<pre class="out">Constructing Table
Constructing Table
Volume is 1000.0
Volume is 1000.0</pre>`}]
});

L({id:'java:3.1.2',source:'OOP Using Java, Module III, 3.1.2',
core:`Creating a class creates a new data type. Getting an object of it is a <b>two-step</b> process: (1) <b>declare a variable</b> of the class type; it does not hold an object, only something that can <b>refer</b> to one; (2) create the actual object with <b>new</b>, which <b>dynamically allocates</b> memory at run time and returns a <b>reference</b> (roughly, its memory address) that is stored in the variable. <code>Table myTable = new Table();</code> is the same as <code>Table myTable; myTable = new Table();</code>. General form: <code>class-var = new ClassName();</code> where ClassName() is the constructor. Primitives (int, char) do not need new because they are not objects, which is more efficient. If memory runs out, new fails with a run-time error. <b>Assigning references:</b> <code>Table a2 = a1;</code> does <b>not</b> copy the object; both refer to the <b>same</b> object, so changes through a2 are seen through a1. Later <code>a1 = null;</code> only unhooks a1; a2 still refers to the object. Book table: an <b>object</b> is an instance with state and behaviour that can change; a <b>reference</b> is just a variable holding the address, like a name that refers to a person.`,
terms:[['Declaration','Table t;  creates only a reference variable'],['Instantiation','new Table()  creates the object'],['Dynamic allocation','memory given at run time by new'],['Reference assignment','a2 = a1 copies the address, not the object'],['null','reference that points to no object']],
analogy:{title:'a TV and its remote controls',
 story:`<p>The <b>TV</b> is the object. A <b>remote</b> is a reference. Buying a remote alone (declaring <code>Table t;</code>) gives you nothing to watch. Buying the TV (new) and pairing the remote gives you control. A second remote paired to the same TV (<code>a2 = a1</code>) changes the same channel. Throwing away one remote (<code>a1 = null</code>) does not switch off the TV; the other remote still works.</p>`,
 map:[['TV','object in heap'],['Remote','reference variable'],['Remote with no TV','Table t; (no object yet)'],['Second remote paired to same TV','Table a2 = a1;'],['Throwing one remote away','a1 = null;']],
 limit:'when no remote is left at all, Java\'s garbage collector may take the TV away.'},
watch:{sim:'trace',intro:'The book\'s reference-assignment example.',code:['Table a1;','a1 = new Table();','Table a2 = a1;','a2.width = 50;','System.out.println(a1.width);','a1 = null;','System.out.println(a2.width);'],
 steps:[{line:0,vars:{a1:'(no object)'},note:'Step 1: a variable that <b>can</b> refer to a Table. No object yet.'},
  {line:1,vars:{a1:{ref:'t'}},heap:{t:{cls:'Table',f:{width:10}}},note:'Step 2: <b>new</b> allocates the object at run time and stores its reference in a1.'},
  {line:2,vars:{a2:{ref:'t'}},note:'a2 = a1 copies the <b>reference</b>. Same colour arrow: one object, two names.'},
  {line:3,heap:{t:{f:{width:50}}},note:'Changing through a2 changes the only object.'},
  {line:4,out:'50.0',note:'a1 sees the change.'},
  {line:5,vars:{a1:'null'},note:'a1 is unhooked. The object is untouched.'},
  {line:6,out:'50.0',note:'a2 still refers to the original object.'}]},
tryit:{sim:'model',intro:'Choose how b is made, then change b.width.',
 inputs:[{id:'k',label:'Line 2',type:'select',options:['Table b = a;','Table b = new Table();'],value:0},{id:'w',label:'b.width = ',min:1,max:99,step:1,value:50},{id:'n',label:'Then a = null',type:'toggle',value:false}],
 compute:v=>{const same=v.k===0;const aw=v.n?'NullPointerException':(same?v.w:10);
  return{svg:`<pre class="code">Table a = new Table();      // width 10\n${['Table b = a;','Table b = new Table();'][v.k]}\nb.width = ${v.w};\n${v.n?'a = null;\n':''}System.out.println(a.width);\nSystem.out.println(b.width);</pre><pre class="out">${v.n?'Exception in thread "main" java.lang.NullPointerException':aw+'.0\n'+v.w+'.0'}</pre>`,outs:[['Objects in heap',same?1:2,''],['a.width',aw,'']],
   note:'<b>Why:</b> '+(same?'b = a copies the reference, so there is only one object; ':'new makes a second, separate object; ')+(v.n?'after a = null, a refers to nothing, so a.width throws NullPointerException (b is fine).':(same?'changing b.width changes what a sees.':'a keeps its own width 10.'))};}},
example:{title:'two-step creation and the book\'s object vs reference table',
 html:`<pre class="code">Table myTable;            // step 1: reference only (no object)
myTable = new Table();    // step 2: object created, reference stored
Table other = myTable;    // another reference, same object
int x = 5;                // primitive: no new, not an object</pre>
<table class="t"><tr><th></th><th>Object</th><th>Reference</th></tr>
<tr><td>Definition</td><td>Instance of a class, based on its blueprint</td><td>Memory reference pointing to where the object is stored</td></tr>
<tr><td>Creation</td><td>ClassName ref = new ClassName(args);</td><td>Created alongside the object, given a variable name</td></tr>
<tr><td>Contains</td><td>Methods and variables of the class</td><td>Bits storing the object's address</td></tr>
<tr><td>Changeable</td><td>State and behaviour can change</td><td>Stays of its declared type</td></tr>
<tr><td>Meaning</td><td>Real-world entity holding data</td><td>Just a name that refers to it, like a person's name</td></tr></table>`},
compare:{title:'Copy the reference vs make a new object',intro:'Only the right-hand side changes.',
 items:[{label:'a2 = a1',html:'<pre class="code">Table a2 = <mark class="d">a1</mark>;</pre>',effect:'one object, two references. Changes through either are shared.'},
  {label:'a2 = new Table()',html:'<pre class="code">Table a2 = <mark class="d">new Table()</mark>;</pre>',effect:'two separate objects. Changing a2 does not affect a1.'}],
 rule:'Only new makes an object; = copies arrows.'},
quiz:[{q:'<code>Table t;</code> creates:',options:['A Table object','Only a reference variable','Two objects','A class'],answer:1,explain:'Step 1 only.',miss:{0:'new is needed for an object.',2:'No.',3:'The class already exists.'},hint:'Step 1.'},
 {q:'After <code>Table a2 = a1; a1 = null;</code> what does a2 refer to?',options:['null','The original object','A copy','Nothing; error'],answer:1,explain:'Setting a1 to null does not affect a2.',miss:{0:'Only a1 became null.',2:'No copy was ever made.',3:'No error.'},hint:'Two remotes.'},
 {q:'Why don\'t int and char need new?',options:['They are objects','They are primitives, not objects, for efficiency','They are final','They are static'],answer:1,explain:'Primitives are stored as normal variables.',miss:{0:'They are not objects.',2:'No.',3:'No.'},hint:'Efficiency.'}],
exam:[{q:'Q. What does the new operator do?',marks:'2 marks',a:'<p>new dynamically allocates memory for an object at run time, calls the constructor, and returns a reference to the object, which is stored in a reference variable: <code>class-var = new ClassName();</code></p>'},
 {q:'Q. Differentiate between an object and an object reference with an example.',marks:'5 marks',a:`<p>Obtaining an object is a two-step process: declare a reference variable, then create the object with new and assign its reference.</p>
<pre class="code">Table a1 = new Table();
Table a2 = a1;      // both refer to the same object
a1 = null;          // a2 still refers to it</pre>
<table class="t"><tr><th>Object</th><th>Reference</th></tr><tr><td>Instance of a class</td><td>Variable holding the address of an object</td></tr><tr><td>Created with new</td><td>Created with a declaration</td></tr><tr><td>Contains fields and methods</td><td>Contains only an address</td></tr><tr><td>State can change</td><td>Keeps its declared type</td></tr><tr><td>Real entity in memory</td><td>Just a name referring to it</td></tr></table>`}]
});

L({id:'java:3.1.3',source:'OOP Using Java, Module III, 3.1.3',
core:`Two types of constructor: (1) <b>Parameterized constructor</b>: takes parameters, so each object can be given <b>different</b> values. <code>Table(double w, double h, double d)</code>: <code>new Table(5, 20, 15)</code> gives volume <b>1500.0</b>, <code>new Table(4, 6, 9)</code> gives <b>216.0</b>. (2) <b>Default (no-argument) constructor</b>: takes no parameters; fields not set by it keep default values (<b>0</b>, <b>null</b>, false) according to their type: book demo prints "Constructor called", <b>null</b>, <b>0</b>. <b>The this keyword</b>: inside any method or constructor, <code>this</code> refers to the <b>current object</b> (the one on which it was called). <code>this.width = w;</code> is correct though redundant when names differ; it becomes necessary when a parameter has the <b>same name</b> as a field.`,
terms:[['Parameterized constructor','constructor with parameters'],['Default / no-arg constructor','constructor with no parameters'],['Default values','0 for numbers, null for objects, false for boolean'],['this','reference to the current object'],['Shadowing','a parameter with the same name hides the field']],
analogy:{title:'ordering a custom cake vs a standard cake',
 story:`<p>A bakery's <b>standard cake</b> comes out the same every time: 1 kg vanilla (default constructor). A <b>custom order</b> form asks for weight, flavour and message, and each cake is made to those details (parameterized constructor). The baker writing "<b>this</b> cake's message = Happy Birthday" makes clear which cake he means.</p>`,
 map:[['Standard cake','new Demo() with default values'],['Custom order form','Table(double w, double h, double d)'],['Each custom cake different','new Table(5,20,15), new Table(4,6,9)'],['"this cake"','this.width = width;']],
 limit:'a baker may refuse an order; a constructor accepts any values unless you add checks.'},
watch:{sim:'trace',intro:'Book TableDemo7: a parameterized constructor gives each object its own size.',code:['Table(double w, double h, double d) {','  width = w; height = h; depth = d;','}','Table myTable1 = new Table(5, 20, 15);','Table myTable2 = new Table(4, 6, 9);','System.out.println("Volume is " + myTable1.volume());','System.out.println("Volume is " + myTable2.volume());'],
 steps:[{line:3,vars:{myTable1:{ref:'a'}},heap:{a:{cls:'Table',f:{width:0,height:0,depth:0}}},note:'new Table(5, 20, 15): object made...'},
  {line:1,vars:{w:5,h:20,d:15},heap:{a:{f:{width:5,height:20,depth:15}}},note:'...the values 5, 20, 15 arrive as w, h, d and are copied into the fields.'},
  {line:4,vars:{myTable2:{ref:'b'},w:4,h:6,d:9},heap:{b:{cls:'Table',f:{width:4,height:6,depth:9}}},note:'Second object, different arguments, different state.'},
  {line:5,vars:{w:null,h:null,d:null},out:'Volume is 1500.0',note:'5 × 20 × 15 = 1500'},
  {line:6,out:'Volume is 216.0',note:'4 × 6 × 9 = 216'}]},
tryit:{sim:'model',intro:'Pass your own arguments to <code>new Table(w, h, d)</code>, and try the "same names" mistake.',
 inputs:[{id:'w',label:'w',min:1,max:20,step:1,value:5},{id:'h',label:'h',min:1,max:20,step:1,value:20},{id:'d',label:'d',min:1,max:20,step:1,value:15},{id:'k',label:'Constructor body',type:'select',options:['width = w; ... (different names)','this.width = width; ... (same names with this)','width = width; ... (same names, no this)'],value:0}],
 compute:v=>{const bad=v.k===2;const vol=bad?0:v.w*v.h*v.d;
  return{svg:`<pre class="code">Table(double ${v.k===0?'w, double h, double d':'width, double height, double depth'}) {\n    ${['width = w; height = h; depth = d;','this.width = width; this.height = height; this.depth = depth;','width = width; height = height; depth = depth;'][v.k]}\n}\nnew Table(${v.w}, ${v.h}, ${v.d}).volume()</pre><pre class="out">Volume is ${vol.toFixed(1)}</pre>`,outs:[['Volume',vol,'']],note:'<b>Why:</b> '+(bad?'with the same names and no <b>this</b>, "width = width" just assigns the parameter to itself. The fields stay 0, so volume is 0. Use this.width = width.':'the arguments were stored in this object\'s fields: '+v.w+' × '+v.h+' × '+v.d+' = '+vol+'.')};}},
example:{title:'both constructors in one class (overloaded)',
 html:`<pre class="code">class Demo {
    int num;
    String name;
    Demo() {                                  // default (no-arg)
        System.out.println("Constructor called");
    }
    Demo(int num, String name) {              // parameterized
        this.num = num;                       // this = current object
        this.name = name;
    }
}
public class Demo1 {
    public static void main(String[] args) {
        Demo d1 = new Demo();
        System.out.println(d1.name);
        System.out.println(d1.num);
        Demo d2 = new Demo(7, "Ravi");
        System.out.println(d2.name + " " + d2.num);
    }
}</pre>
<pre class="out">Constructor called
null
0
Ravi 7</pre>`},
compare:{title:'Default vs parameterized',intro:'What the caller writes and what the object gets.',
 items:[{label:'Default',html:'<pre class="code">Table() { width = 10; ... }\nnew Table()<mark class="d"></mark></pre>',effect:'no arguments; every object gets the same values (or 0/null).'},
  {label:'Parameterized',html:'<pre class="code">Table(double w, double h, double d) { ... }\nnew Table(<mark class="d">5, 20, 15</mark>)</pre>',effect:'caller supplies values; every object can be different.'}],
 rule:'Parameters let each object start with its own state.'},
quiz:[{q:'<code>new Table(4, 6, 9).volume()</code> with the book\'s parameterized constructor gives:',options:['1000.0','216.0','1500.0','0.0'],answer:1,explain:'4 × 6 × 9.',miss:{0:'That is the default 10 × 10 × 10.',2:'That is 5 × 20 × 15.',3:'Fields were set.'},hint:'Multiply.'},
 {q:'A no-arg constructor that sets nothing leaves a String field as:',options:['""','null','0','"null"'],answer:1,explain:'Default for objects is null.',miss:{0:'Empty string is not the default.',2:'0 is for numbers.',3:'It is the value null, printed as null.'},hint:'Object default.'},
 {q:'<code>this</code> refers to:',options:['The class','The current object','The parent class','The main method'],answer:1,explain:'The object the method/constructor was called on.',miss:{0:'No.',2:'That is super.',3:'No.'},hint:'Current.'}],
exam:[{q:'Q. What is a parameterized constructor?',marks:'2 marks',a:'<p>A constructor that takes parameters, so different objects can be initialised with different values. Example: <code>Table(double w, double h, double d) { width = w; height = h; depth = d; }</code>; <code>new Table(5, 20, 15)</code> gives volume 1500.0.</p>'},
 {q:'Q. Explain the types of constructors and the this keyword.',marks:'5 marks',a:`<p><b>1. Default (no-argument) constructor:</b> has no parameters; fields not set get default values (0, null).</p>
<pre class="code">Demo() { System.out.println("Constructor called"); }   // name → null, num → 0</pre>
<p><b>2. Parameterized constructor:</b> has parameters; each object can be initialised differently.</p>
<pre class="code">Table(double w, double h, double d) { width = w; height = h; depth = d; }
Table t1 = new Table(5, 20, 15);   // 1500.0
Table t2 = new Table(4, 6, 9);     // 216.0</pre>
<p><b>this keyword:</b> refers to the current object. Used when parameter names are the same as field names: <code>this.width = width;</code></p>`}]
});

L({id:'java:3.1.4',source:'OOP Using Java, Module III, 3.1.4',
core:`In inheritance, every class can have its own constructor, and when a subclass object is created the constructors run in a fixed order following the class hierarchy. (1) <b>Single inheritance</b>: <code>new SonClass()</code> prints "FatherClass constructor executed." <b>first</b>, then "SonClass constructor executed.". (2) <b>Multilevel inheritance</b>: <code>new Patient()</code> (Patient extends Department extends Hospital) prints Hospital, then Department, then Patient. (3) <b>Calling another constructor of the same class with this(...)</b>: a default constructor can call <code>this("CallParam")</code> as its first line, so "Parameterized constructor executed." is printed before "Default constructor executed.". Java does this by placing an implicit <code>super()</code> call at the start of every constructor that does not call this(...) or super(...) itself.`,
terms:[['super()','call to the parent constructor; must be the first line'],['this(...)','call to another constructor of the same class; must be the first line'],['Implicit super()','added by the compiler if you write neither'],['Constructor chaining','constructors calling each other up the chain']],
analogy:{title:'building floors',
 story:`<p>You cannot build the second floor before the ground floor. Creating a <b>Patient</b> record in a hospital system first needs the <b>Hospital</b> to exist, then the <b>Department</b>, then the Patient. Each builder (constructor) first asks the builder below to finish (super()), then does its own floor.</p>`,
 map:[['Ground floor','Hospital() (top superclass)'],['First floor','Department()'],['Second floor','Patient()'],['"Finish your floor first"','implicit super() call'],['Same builder, two plans','this("CallParam") inside the same class']],
 limit:'buildings go bottom-up physically; in code the call goes up first, then printing happens on the way down.'},
watch:{sim:'trace',intro:'Book OrderofExecution2: <code>new Patient()</code>.',stackTitle:'Constructor calls (stack)',code:['class Hospital {','  Hospital() { System.out.println("Hospital constructor executed"); }','}','class Department extends Hospital {','  Department() { /* super(); */ System.out.println("Department constructor executed"); }','}','class Patient extends Department {','  Patient() { /* super(); */ System.out.println("Patient constructor executed"); }','}','new Patient();'],
 steps:[{line:9,vars:{'1':'Patient()'},note:'new Patient() calls Patient\'s constructor.'},
  {line:7,vars:{'2':'Department()'},note:'Its hidden first line is <b>super()</b>, so Department() is called before anything prints.'},
  {line:4,vars:{'3':'Hospital()'},note:'Department\'s hidden super() calls Hospital().'},
  {line:1,out:'Hospital constructor executed',note:'Hospital has no parent class except Object, so it prints first.'},
  {line:4,vars:{'3':null},out:'Department constructor executed',note:'Back in Department(): now it prints.'},
  {line:7,vars:{'2':null},out:'Patient constructor executed',note:'Finally Patient() prints. Order: superclass to subclass.'}]},
tryit:{sim:'model',intro:'Build a chain and see the print order.',
 inputs:[{id:'n',label:'Levels of inheritance',min:1,max:4,step:1,value:3},{id:'t',label:'Patient() starts with this("x") calling Patient(String)',type:'toggle',value:false}],
 compute:v=>{const names=['Hospital','Department','Ward','Patient'].slice(4-v.n);let lines=names.slice(0,-1).map(n=>n+' constructor executed');const last=names[names.length-1];if(v.t){lines.push(last+'(String) executed');lines.push(last+'() executed');}else lines.push(last+' constructor executed');
  return{svg:`<pre class="out">${lines.join('\n')}</pre>`,outs:[['Lines printed',lines.length,'']],note:'<b>Why:</b> each constructor first calls its parent (super) before running its own body, so printing goes from the top superclass down.'+(v.t?' this("x") runs the other '+last+' constructor first; that one calls super(), then prints, then control returns.':'')};}},
example:{title:'single inheritance and this(...) (book programs)',
 html:`<pre class="code">class FatherClass {
    FatherClass() { System.out.println("FatherClass constructor executed."); }
}
class SonClass extends FatherClass {
    SonClass() { System.out.println("SonClass constructor executed."); }
}
public class OrderofExecution3 {
    OrderofExecution3() {
        this("CallParam");                         // must be first line
        System.out.println("Default constructor executed.");
    }
    OrderofExecution3(String str) {
        System.out.println("Parameterized constructor executed.");
    }
    public static void main(String ar[]) {
        System.out.println("Order of constructor execution...");
        new SonClass();
        new OrderofExecution3();
    }
}</pre>
<pre class="out">Order of constructor execution...
FatherClass constructor executed.
SonClass constructor executed.
Parameterized constructor executed.
Default constructor executed.</pre>`},
compare:{title:'super(...) vs this(...)',intro:'Both must be the first statement.',
 items:[{label:'super(...)',html:'<pre class="code">Manager(String n) {\n  <mark class="d">super(n);</mark>   // parent constructor\n}</pre>',effect:'calls the <b>parent class</b> constructor.'},
  {label:'this(...)',html:'<pre class="code">Table() {\n  <mark class="d">this(10, 10, 10);</mark>   // same class\n}</pre>',effect:'calls <b>another constructor of the same class</b>.'}],
 rule:'super goes up the family; this stays in the class. Only one of them, and only as the first line.'},
quiz:[{q:'<code>new SonClass()</code>: which constructor body runs first?',options:['SonClass','FatherClass','Both together','Neither'],answer:1,explain:'Parent first.',miss:{0:'Son waits for super() to finish.',2:'No.',3:'Both run.'},hint:'Parent before child.'},
 {q:'Where must <code>this(...)</code> appear in a constructor?',options:['Anywhere','First statement','Last statement','Only in main'],answer:1,explain:'Like super(...).',miss:{0:'No.',2:'No.',3:'No.'},hint:'First.'},
 {q:'If a constructor has no super(...) or this(...) line, the compiler:',options:['Gives an error','Adds super() automatically','Skips the parent','Adds this()'],answer:1,explain:'Implicit super().',miss:{0:'No.',2:'Parent always runs.',3:'No.'},hint:'Hidden call.'}],
exam:[{q:'Q. In what order are constructors executed in multilevel inheritance?',marks:'2 marks',a:'<p>From the top superclass down to the subclass. For Patient extends Department extends Hospital, <code>new Patient()</code> runs Hospital(), then Department(), then Patient(), because each constructor first calls super().</p>'},
 {q:'Q. Explain implementation of constructors in inheritance with examples.',marks:'5 marks',a:`<p>Every class in a hierarchy can have its own constructor. When a subclass object is created, the superclass constructor runs first, because every constructor implicitly calls super() as its first statement.</p>
<p><b>Single inheritance:</b></p><pre class="code">class FatherClass { FatherClass() { System.out.println("Father"); } }
class SonClass extends FatherClass { SonClass() { System.out.println("Son"); } }
new SonClass();   // Father, Son</pre>
<p><b>Multilevel:</b> Hospital → Department → Patient prints Hospital, Department, Patient.</p>
<p><b>this(...):</b> a constructor can call another constructor of the same class as its first line.</p>
<pre class="code">OrderofExecution3() { this("CallParam"); System.out.println("Default"); }
OrderofExecution3(String s) { System.out.println("Parameterized"); }
// new OrderofExecution3() prints Parameterized, then Default</pre>`}]
});

L({id:'java:3.1.5',source:'OOP Using Java, Module III, 3.1.5',
core:`In a class hierarchy, constructors are invoked in <b>order of derivation</b>: from <b>superclass to subclass</b>. Because <b>super()</b> must be the first statement executed in a subclass constructor, the order is the same <b>whether or not super() is written</b>. If super() is not written, the <b>default (parameterless)</b> constructor of each superclass is executed. Book CallingCons: MNO extends XYZ extends ABC; <code>new MNO()</code> prints "Inside ABC's constructor", "Inside XYZ's constructor", "Inside MNO's constructor". Reason: a superclass knows nothing about its subclasses, and any initialisation it does may be a <b>prerequisite</b> for the subclass's initialisation, so it must run first.`,
terms:[['Order of derivation','superclass first, then each subclass'],['Prerequisite','something that must be ready before the next step'],['Parameterless constructor','called automatically if super(...) is not written']],
analogy:{title:'getting dressed',
 story:`<p>You put on a vest, then a shirt, then a blazer. The blazer cannot go on first: each layer assumes the one beneath is already there. Superclass constructors are the inner layers: they must be finished before the subclass adds its own layer.</p>`,
 map:[['Vest','ABC() (top superclass)'],['Shirt','XYZ()'],['Blazer','MNO()'],['Each layer assumes the one below','subclass init depends on superclass init']],
 limit:'you could dress wrongly by mistake; Java always enforces the order.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. In which order are constructors called in a class hierarchy?',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Order of constructor calls'},
  {id:'A',kind:'box',x:260,y:140,w:220,h:56,text:'ABC',size:18,s:.9,fill:'#e6eef6'},
  {id:'X',kind:'box',x:260,y:250,w:220,h:56,text:'XYZ extends ABC',size:15,s:.9,fill:'#eaf2e6'},
  {id:'M',kind:'box',x:260,y:360,w:220,h:56,text:'MNO extends XYZ',size:15,s:.9,fill:'#fff6dc'},
  {id:'k1',kind:'flow',from:'X',to:'A',art:'dot',n:1,period:1.2,arc:0},
  {id:'k2',kind:'flow',from:'M',to:'X',art:'dot',n:1,period:1.2,arc:0},
  {id:'nw',kind:'text',x:260,y:450,size:18,text:'new MNO();',o:0},
  {id:'scr',kind:'frame',x:690,y:250,w:400,h:220,o:0},
  {id:'o1',kind:'text',x:690,y:190,size:15,text:'Inside ABC\'s constructor',o:0},
  {id:'o2',kind:'text',x:690,y:250,size:15,text:'Inside XYZ\'s constructor',o:0},
  {id:'o3',kind:'text',x:690,y:310,size:15,text:'Inside MNO\'s constructor',o:0},
  {id:'sp',kind:'text',x:690,y:420,size:14,text:'super() runs first, written or not',o:0},
  {id:'why',kind:'text',x:690,y:460,size:14,text:'parent set-up may be needed by the child',o:0}
 ],
 steps:[
  {cap:'Three classes: <b>MNO</b> extends <b>XYZ</b>, which extends <b>ABC</b>. What prints when we write <b>new MNO()</b>?',
   to:{nw:{o:1,d:.3},M:{hl:1,d:.3}}},
  {cap:'Constructors run in <b>order of derivation</b>: superclass first. ABC\'s runs, then XYZ\'s, then MNO\'s.',
   to:{scr:{o:1,d:.1},A:{hl:1,d:.3},o1:{o:1,d:.4},X:{hl:1,d:1.2},o2:{o:1,d:1.3},M:{hl:1,d:2.1},o3:{o:1,d:2.2}}},
  {cap:'This happens because <b>super()</b> is always the first statement, even if you don\'t write it. A parent knows nothing about its children, and its set-up may be needed first.',
   to:{sp:{o:1,d:.2},why:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Write super() explicitly or not. Does the order change?',
 inputs:[{id:'s',label:'MNO() and XYZ() start with an explicit super();',type:'toggle',value:false},{id:'p',label:'ABC has only ABC(int x) (no default constructor)',type:'toggle',value:false}],
 compute:v=>{if(v.p)return{svg:'<pre class="out">error: constructor ABC in class ABC cannot be applied to given types;\n  required: int\n  found: no arguments</pre>',outs:[['Result','Compile error','']],note:'<b>Why:</b> XYZ() implicitly calls super(), i.e. ABC() with no arguments, which no longer exists. XYZ must call super(5) explicitly.'};
  return{svg:'<pre class="out">Inside ABC\'s constructor\nInside XYZ\'s constructor\nInside MNO\'s constructor</pre>',outs:[['Order','ABC → XYZ → MNO','']],note:'<b>Why:</b> '+(v.s?'you wrote super() yourself':'the compiler inserted super() for you')+'; either way super() is the first thing executed, so the order is the same.'};}},
example:{title:'CallingCons (book) with explicit super',
 html:`<pre class="code">class ABC {
    ABC() { System.out.println("Inside ABC's constructor."); }
}
class XYZ extends ABC {
    XYZ() { super(); System.out.println("Inside XYZ's constructor."); }
}
class MNO extends XYZ {
    MNO() { System.out.println("Inside MNO's constructor."); }   // super() implied
}
class CallingCons {
    public static void main(String args[]) {
        MNO z = new MNO();
    }
}</pre>
<pre class="out">Inside ABC's constructor.
Inside XYZ's constructor.
Inside MNO's constructor.</pre>`},
compare:{title:'Why superclass first?',intro:'A subclass often relies on what the parent set up.',
 items:[{label:'Parent first (Java)',html:'<pre class="code">class Account { double bal; Account() { bal = 1000; } }\nclass Savings extends Account {\n  double interest;\n  Savings() { <mark class="d">interest = bal * 0.04;</mark> }   // 40.0\n}</pre>',effect:'bal is already 1000 when Savings() runs, so interest is correct.'},
  {label:'If child ran first (imaginary)',html:'<pre class="code">interest = bal * 0.04;   // bal still 0 → <mark class="d">0.0</mark>\nbal = 1000;</pre>',effect:'the child would use data that was not ready yet. That is why Java forbids it.'}],
 rule:'The parent\'s set-up is a prerequisite for the child\'s.'},
quiz:[{q:'Constructors in a hierarchy are invoked:',options:['Subclass to superclass','Superclass to subclass','Randomly','Only the subclass'],answer:1,explain:'Order of derivation.',miss:{0:'Reverse.',2:'No.',3:'All run.'},hint:'Derivation.'},
 {q:'If super() is not written, which superclass constructor runs?',options:['None','The default (parameterless) one','The one with most parameters','A random one'],answer:1,explain:'Implicit super() calls the no-arg constructor.',miss:{0:'One always runs.',2:'No.',3:'No.'},hint:'No arguments.'},
 {q:'Why must the superclass constructor run first?',options:['It is shorter','Its initialisation may be a prerequisite for the subclass','Alphabetical order','For speed'],answer:1,explain:'The superclass knows nothing of subclasses.',miss:{0:'No.',2:'No.',3:'No.'},hint:'Prerequisite.'}],
exam:[{q:'Q. In what order are constructors called in a class hierarchy?',marks:'2 marks',a:'<p>In order of derivation, from superclass to subclass. super() must be the first statement in a subclass constructor, so the order is the same whether or not super() is written explicitly. If it is not written, the default constructor of each superclass runs.</p>'},
 {q:'Q. Explain the order of invocation of constructors with a program.',marks:'5 marks',a:`<pre class="code">class ABC { ABC() { System.out.println("Inside ABC's constructor."); } }
class XYZ extends ABC { XYZ() { System.out.println("Inside XYZ's constructor."); } }
class MNO extends XYZ { MNO() { System.out.println("Inside MNO's constructor."); } }
class CallingCons {
    public static void main(String args[]) { MNO z = new MNO(); }
}</pre>
<pre class="out">Inside ABC's constructor.
Inside XYZ's constructor.
Inside MNO's constructor.</pre>
<p>Constructors are called in order of derivation, from superclass to subclass. Since super() must be executed first in a subclass constructor, the order is the same whether or not super() is used; if not used, the parameterless constructor of each superclass is executed. This makes sense because a superclass has no knowledge of its subclasses and its initialisation may be a prerequisite for the subclass.</p>`}]
});
L({id:'java:3.2.1',source:'OOP Using Java, Module III, 3.2 and 3.2.1',
core:`Topic 3.2: <b>wrapper classes</b> represent primitive values as <b>objects</b>; each primitive has one in <b>java.lang</b>. They are needed because <b>collections</b> store only objects. The <b>String</b> class represents a sequence of characters and is <b>immutable</b>. 3.2.1: a wrapper class is a class whose object <b>wraps</b> a primitive in a field. The eight wrappers: boolean→<b>Boolean</b>, char→<b>Character</b>, byte→<b>Byte</b>, short→<b>Short</b>, int→<b>Integer</b>, long→<b>Long</b>, float→<b>Float</b>, double→<b>Double</b>. Character: <code>Character(char a)</code>, <code>charValue()</code>. Boolean: <code>Boolean(boolean)</code>, <code>Boolean(String)</code> ("true" in any case gives true), <code>booleanValue()</code>. Numeric wrappers extend the abstract class <b>Number</b>, which defines <code>byteValue()</code>, <code>shortValue()</code>, <code>intValue()</code>, <code>longValue()</code>, <code>floatValue()</code>, <code>doubleValue()</code>; constructors <code>Integer(int)</code> and <code>Integer(String)</code> (non-numeric string → NumberFormatException). <b>Boxing</b> = putting a primitive into a wrapper; <b>unboxing</b> = taking it out (<code>a.intValue()</code>). Since JDK 5, <b>autoboxing</b> and <b>auto-unboxing</b> do this automatically: <code>Integer a = 30; int x = a;</code>. They also happen in method calls, return values and <b>expressions</b> (<code>++x</code> unboxes, adds, reboxes: 100 → 101; <code>x + x/3</code> = 134), and with Boolean in if/while conditions and Character.`,
terms:[['Wrapper class','class that holds one primitive value as an object'],['Boxing','primitive → wrapper object'],['Unboxing','wrapper object → primitive'],['Autoboxing','automatic boxing (JDK 5+)'],['Number','abstract parent of numeric wrappers']],
analogy:{title:'a gift box for a coin',
 story:`<p>A coin (primitive int) is just a value. Some places only accept <b>parcels</b> (collections accept only objects). So you put the coin in a <b>gift box</b> labelled "Integer" (boxing). When you need to spend it, you take it out (unboxing). A modern counter does the boxing and unboxing for you without being asked (autoboxing).</p>`,
 map:[['Coin','int 30'],['Gift box labelled Integer','Integer object'],['Putting coin in box','Integer a = new Integer(30)  (boxing)'],['Taking it out','a.intValue()  (unboxing)'],['Counter boxes it for you','Integer a = 30;  (autoboxing)'],['Shop that takes only parcels','ArrayList&lt;Integer&gt;']],
 limit:'a box costs a little extra space and time; that is why primitives are still used for plain arithmetic.'},
watch:{sim:'trace',intro:'Book AutoBox demo: boxing and unboxing inside expressions.',code:['Integer x = 100;','System.out.println("Original value of x: " + x);','++x;','System.out.println("After ++x: " + x);','Integer b = x + (x / 3);','int i = x + (x / 3);','System.out.println(b + " " + i);'],
 steps:[{line:0,vars:{x:{ref:'i1'}},heap:{i1:{cls:'Integer',f:{value:100}}},note:'<b>Autoboxing</b>: 100 is wrapped into an Integer object automatically.'},
  {line:1,out:'Original value of x: 100'},
  {line:2,vars:{x:{ref:'i2'}},heap:{i2:{cls:'Integer',f:{value:101}}},note:'++x: x is <b>unboxed</b> to 100, incremented to 101, then <b>reboxed</b> into an Integer.'},
  {line:3,out:'After ++x: 101'},
  {line:4,vars:{b:{ref:'i3'}},heap:{i3:{cls:'Integer',f:{value:134}}},note:'101 + 101/3 = 101 + 33 = 134 (integer division). The result is reboxed into b.'},
  {line:5,vars:{i:134},note:'Same expression, but assigned to an int: not reboxed.'},
  {line:6,out:'134 134'}]},
tryit:{sim:'model',intro:'Pick a primitive and see its wrapper, the boxing line and the unboxing method.',
 inputs:[{id:'t',label:'Primitive',type:'select',options:['int','double','char','boolean','long','byte'],value:0}],
 compute:v=>{const R=[['int','Integer','30','intValue()'],['double','Double','3.5','doubleValue()'],['char','Character',"'x'",'charValue()'],['boolean','Boolean','true','booleanValue()'],['long','Long','90000L','longValue()'],['byte','Byte','(byte) 7','byteValue()']][v.t];
  return{svg:`<pre class="code">${R[0]} p = ${R[2]};\n${R[1]} obj = ${R[2]};            // autoboxing\n${R[1]} obj2 = ${R[1]}.valueOf(${R[2]});   // explicit boxing\n${R[0]} back = obj.${R[3]};      // unboxing\n${R[0]} back2 = obj;              // auto-unboxing</pre>`,outs:[['Wrapper class',R[1],''],['Unboxing method',R[3],'']],note:'<b>Why:</b> every primitive has exactly one wrapper in java.lang. Note the two irregular names: int → <b>Integer</b> and char → <b>Character</b>.'};}},
example:{title:'wrappers in a collection and in methods',
 html:`<pre class="code">import java.util.ArrayList;
class Wrapdemo {
    static int twice(Integer b) { return b * 2; }      // auto-unbox inside
    public static void main(String args[]) {
        Integer a = Integer.valueOf(30);   // boxing (new Integer(30) is old style)
        int x = a.intValue();              // unboxing
        System.out.println(x + " " + a);
        ArrayList&lt;Integer&gt; marks = new ArrayList&lt;&gt;();
        marks.add(75);                     // autoboxed: lists hold objects only
        marks.add(82);
        int total = marks.get(0) + marks.get(1);   // auto-unboxed
        System.out.println("Total = " + total);
        Integer r = twice(30);             // 30 boxed in, int result boxed out
        System.out.println(r);
        Boolean ok = true;
        if (ok) System.out.println("x is true");   // Boolean unboxed in if
        Character ch = 'x'; char ch2 = ch;
        System.out.println("ch2 is " + ch2);
    }
}</pre>
<pre class="out">30 30
Total = 157
60
x is true
ch2 is x</pre>`},
compare:{title:'Manual vs automatic boxing',intro:'Same result, less code.',
 items:[{label:'Before JDK 5',html:'<pre class="code">Integer a = <mark class="d">new Integer(30)</mark>;\nint x = a.<mark class="d">intValue()</mark>;</pre>',effect:'you box and unbox yourself.'},
  {label:'Autoboxing',html:'<pre class="code">Integer a = <mark class="d">30</mark>;\nint x = <mark class="d">a</mark>;</pre>',effect:'Java boxes and unboxes for you; fewer errors.'}],
 rule:'Autoboxing does the same work, just invisibly.'},
quiz:[{q:'The wrapper class for char is:',options:['Char','Character','String','Chr'],answer:1,explain:'char → Character.',miss:{0:'No such class.',2:'String is a sequence.',3:'No.'},hint:'Full word.'},
 {q:'Extracting a value from a wrapper is called:',options:['Boxing','Unboxing','Casting','Parsing'],answer:1,explain:'intValue(), doubleValue()...',miss:{0:'That is putting in.',2:'Casting converts types.',3:'Parsing reads strings.'},hint:'Out of the box.'},
 {q:'<code>Integer x = 101; Integer b = x + (x / 3);</code> b is:',options:['134','134.67','135','101'],answer:0,explain:'101/3 = 33 (integer division); 101 + 33 = 134.',miss:{1:'Integer division drops the fraction.',2:'No rounding up.',3:'No.'},hint:'Integer division.'},
 {q:'Numeric wrappers extend:',options:['Object directly','Number','String','Math'],answer:1,explain:'The abstract class Number.',miss:{0:'Indirectly via Number.',2:'No.',3:'No.'},hint:'Number.'}],
exam:[{q:'Q. What are wrapper classes? List them.',marks:'2 marks',a:'<p>Wrapper classes wrap primitive values in objects, converting primitives to objects and back. They are in java.lang: Boolean, Character, Byte, Short, Integer, Long, Float, Double (for boolean, char, byte, short, int, long, float, double).</p>'},
 {q:'Q. Explain wrapper classes, boxing, unboxing and autoboxing with examples.',marks:'5 marks',a:`<p>A wrapper class encapsulates a primitive value in an object. There are 8, one per primitive. Numeric wrappers extend Number, which provides intValue(), doubleValue() etc.</p>
<p><b>Boxing:</b> putting a primitive into a wrapper: <code>Integer a = new Integer(30);</code></p>
<p><b>Unboxing:</b> extracting the value: <code>int x = a.intValue();</code></p>
<p><b>Autoboxing / auto-unboxing</b> (JDK 5): done automatically whenever an object or primitive is needed: in assignments, method arguments, return values and expressions.</p>
<pre class="code">Integer x = 100;      // autobox
int i = x;            // auto-unbox
++x;                  // unbox, increment, rebox → 101
Boolean b = true; if (b) ...   // unboxed in condition</pre>
<p>They are needed because collections store only objects.</p>`}]
});

L({id:'java:3.2.2',source:'OOP Using Java, Module III, 3.2.2',
core:`In Java a <b>string</b> is a sequence of characters implemented as an object of class <b>String</b> (not a char array as in C). This gives built-in methods to compare, search, join and change case. A String is <b>immutable</b>: once created its characters cannot change; every "modification" produces a <b>new</b> String and the original is unchanged. Immutable strings are more efficient. For changeable strings Java provides <b>StringBuffer</b> and <b>StringBuilder</b>. <b>String constructors</b>: <code>new String()</code> (empty); <code>new String(char chars[])</code> ({'x','y','z'} → "xyz"); <code>new String(char chars[], int start, int numChars)</code>; <code>new String(String strObj)</code> (copy: "BCA" → "BCA"); <code>new String(byte asciiChars[])</code> and with a subrange ({65..70} → "ABCDEF", (ascii, 2, 3) → "CDE"). <b>Characters</b>: Java's <b>char</b> is <b>16-bit Unicode</b> (0 to 65,535), unlike 8-bit C chars. The <b>Character</b> class has static test methods: <code>isDigit()</code>, <code>isLetter()</code>, <code>isLetterOrDigit()</code>, <code>isLowerCase()</code>, <code>isUpperCase()</code>, <code>isWhitespace()</code>, <code>isSpaceChar()</code>, and conversions <code>toUpperCase()</code>, <code>toLowerCase()</code>, <code>forDigit()</code>, <code>digit()</code>, plus <code>compareTo()</code>.`,
terms:[['String','immutable sequence of characters (object)'],['Immutable','cannot be changed after creation'],['char','16-bit Unicode character'],['Character class','wrapper with static tests like isDigit()'],['StringBuffer / StringBuilder','mutable alternatives to String']],
analogy:{title:'printed name badges and a letter-sorting machine',
 story:`<p>A <b>printed name badge</b> (String) cannot be edited; to fix a spelling you print a <b>new</b> badge. You can print a badge from loose letter tiles (char array), from part of the tiles (subrange), or by copying another badge. A <b>sorting machine</b> (Character class) looks at one tile and says "digit", "letter", "capital" or "space".</p>`,
 map:[['Printed badge','String object'],['Print a new badge to fix it','new String created for every change'],['Letter tiles','char[] {\'x\',\'y\',\'z\'}'],['Part of the tiles','String(chars, start, count)'],['Sorting machine','Character.isDigit(), isLetter()...']],
 limit:'reprinting badges wastes paper; for many edits use StringBuffer (3.3).'},
watch:{sim:'trace',intro:'String constructors from the book. Watch the objects made.',code:["char chars[] = {'x','y','z'};",'String a = new String(chars);',"char demo[] = {'a','b','c','d','e','f'};",'String z = new String(demo, 2, 3);','String a2 = new String(a);','byte ascii[] = {65, 66, 67, 68, 69, 70};','String s1 = new String(ascii);','String s2 = new String(ascii, 2, 3);'],
 steps:[{line:1,vars:{a:{ref:'s1'}},heap:{s1:{cls:'String',f:{value:'"xyz"'}}},note:'From a whole char array.'},
  {line:3,vars:{z:{ref:'s2'}},heap:{s2:{cls:'String',f:{value:'"cde"'}}},note:'From index <b>2</b>, take <b>3</b> characters: c, d, e. (The book writes (charsdemo, 3, 4, 5); the correct call is (demo, 2, 3).)'},
  {line:4,vars:{a2:{ref:'s3'}},heap:{s3:{cls:'String',f:{value:'"xyz"'}}},note:'A <b>copy</b>: a new, separate object with the same characters.'},
  {line:6,vars:{s1:{ref:'s4'}},heap:{s4:{cls:'String',f:{value:'"ABCDEF"'}}},note:'From bytes: 65 is "A" in ASCII.'},
  {line:7,vars:{s2:{ref:'s5'}},heap:{s5:{cls:'String',f:{value:'"CDE"'}}},note:'Bytes from index 2, count 3.'}]},
tryit:{sim:'model',intro:'Type one character and see what the Character class says about it.',
 inputs:[{id:'c',label:'Character',type:'select',options:['m','M','7','?',' (space)','é'],value:0}],
 compute:v=>{const ch=['m','M','7','?',' ','é'][v.c];const d=/[0-9]/.test(ch),l=/\p{L}/u.test(ch),w=ch===' ',u=l&&ch===ch.toUpperCase()&&ch!==ch.toLowerCase(),lo=l&&ch===ch.toLowerCase()&&ch!==ch.toUpperCase();
  const lines=[];if(d)lines.push(ch+' is a digit.');if(l)lines.push(ch+' is a letter.');if(w)lines.push('  is whitespace.');if(u)lines.push(ch+' is uppercase.');if(lo)lines.push(ch+' is lowercase.');
  return{svg:`<pre class="out">${lines.join('\n')||'(no test is true)'}</pre>`,outs:[['isDigit',String(d),''],['isLetter',String(l),''],['isUpperCase',String(u),''],['code',String(ch.charCodeAt(0)),'']],note:'<b>Why:</b> Java char is 16-bit <b>Unicode</b>, so letters like é ('+'é'.charCodeAt(0)+') are letters too. "?" is neither a letter nor a digit.'};}},
example:{title:'Character tests (book Demochar)',
 html:`<pre class="code">class Demochar {
    public static void main(String args[]) {
        char x[] = {'m', 'n', '7', '?', 'M', ' '};
        for (int y = 0; y &lt; x.length; y++) {
            if (Character.isDigit(x[y]))      System.out.println(x[y] + " is a digit.");
            if (Character.isLetter(x[y]))     System.out.println(x[y] + " is a letter.");
            if (Character.isWhitespace(x[y])) System.out.println(x[y] + " is whitespace.");
            if (Character.isUpperCase(x[y]))  System.out.println(x[y] + " is uppercase.");
            if (Character.isLowerCase(x[y]))  System.out.println(x[y] + " is lowercase.");
        }
        System.out.println(Character.toUpperCase('q') + " " + Character.digit('7', 10));
    }
}</pre>
<pre class="out">m is a letter.
m is lowercase.
n is a letter.
n is lowercase.
7 is a digit.
M is a letter.
M is uppercase.
  is whitespace.
Q 7</pre>`},
compare:{title:'Java String vs C string',intro:'Same idea, different design.',
 items:[{label:'C',html:'<pre class="code">char s[] = "hi";   <mark class="d">// array of 8-bit chars</mark>\ns[0] = \'H\';        // changed in place</pre>',effect:'a mutable array; you manage the length and memory.'},
  {label:'Java',html:'<pre class="code">String s = "hi";    <mark class="d">// immutable object, 16-bit chars</mark>\ns = s.toUpperCase(); // new object "HI"</pre>',effect:'an object with methods; never changes; "changes" create new strings.'}],
 rule:'Java strings are objects and immutable.'},
quiz:[{q:'What does "immutable" mean for String?',options:['It cannot be printed','Its characters cannot change after creation','It cannot be passed to methods','It is always empty'],answer:1,explain:'Changes create new String objects.',miss:{0:'No.',2:'No.',3:'No.'},hint:'Cannot change.'},
 {q:'<code>new String(new char[]{\'a\',\'b\',\'c\',\'d\'}, 1, 2)</code> is:',options:['"ab"','"bc"','"bcd"','"cd"'],answer:1,explain:'Start at index 1, take 2.',miss:{0:'Starts at 1.',2:'Only 2 characters.',3:'Index 1 is b.'},hint:'start, count.'},
 {q:'Size of char in Java:',options:['8 bits','16 bits','32 bits','1 bit'],answer:1,explain:'Unicode.',miss:{0:'That is C.',2:'No.',3:'No.'},hint:'Unicode.'},
 {q:'<code>Character.isLetter(\'7\')</code> returns:',options:['true','false'],answer:1,explain:'7 is a digit.',miss:{0:'7 is not a letter.'},hint:'Digit.'}],
exam:[{q:'Q. Why are Java strings called immutable?',marks:'2 marks',a:'<p>Because once a String object is created, its characters cannot be changed. Every operation that seems to modify a string (concatenation, replace, toUpperCase) creates a new String object, leaving the original unchanged. For modifiable strings Java provides StringBuffer and StringBuilder.</p>'},
 {q:'Q. Explain String constructors and the Character class methods.',marks:'5 marks',a:`<p><b>String constructors:</b></p>
<pre class="code">String s = new String();                  // empty
char c[] = {'x','y','z'};
String a = new String(c);                 // "xyz"
String b = new String(c, 1, 2);           // "yz"
String d = new String(a);                 // copy "xyz"
byte ascii[] = {65,66,67,68,69,70};
String e = new String(ascii);             // "ABCDEF"
String f = new String(ascii, 2, 3);       // "CDE"</pre>
<p><b>Characters:</b> char is 16-bit Unicode (0–65,535). The Character class provides static methods: isDigit(), isLetter(), isLetterOrDigit(), isUpperCase(), isLowerCase(), isWhitespace(), toUpperCase(), toLowerCase(), digit(), forDigit().</p>
<pre class="code">Character.isDigit('7')      // true
Character.isUpperCase('M')  // true</pre>`}]
});

L({id:'java:3.2.3',source:'OOP Using Java, Module III, 3.2.3',
core:`<b>String literals</b>: "xyz" automatically creates a String object; <code>"abc".length()</code> gives 3. <b>Concatenation</b> with <b>+</b>: <code>"She is " + age + " years old."</code>; other types are converted to strings. Careful: <code>"four: " + 2 + 2</code> gives <b>"four: 22"</b> (left to right), but <code>"four: " + (2 + 2)</code> gives "four: 4". Conversion uses <b>valueOf()</b>, which calls an object's <b>toString()</b>. <b>Comparison</b>: <code>equals()</code> (case-sensitive), <code>equalsIgnoreCase()</code> ("Java" vs "JAVA" → false, true), <code>regionMatches()</code>, <code>startsWith()</code>, <code>endsWith()</code>, <code>compareTo()</code> (&lt;0, 0, &gt;0 in dictionary order; used to sort words) and <code>compareToIgnoreCase()</code>. <b>equals() vs ==</b>: equals compares <b>characters</b>; == compares <b>references</b> ("Welcome" and new String("Welcome"): equals true, == false). <b>Searching</b>: <code>indexOf()</code>, <code>lastIndexOf()</code> for a char or substring, optionally from a start index (in "Now is the time for all good men to come to the aid of their country.": indexOf('t') = 7, lastIndexOf('t') = 65, indexOf("the") = 7, lastIndexOf("the") = 55). <b>Modifying</b> (each returns a <b>new</b> string): <code>substring(start)</code>, <code>substring(start, end)</code> (end not included), <code>concat()</code>, <code>replace(old, new)</code>, <code>trim()</code> (removes leading and trailing spaces). Others: contains(), isEmpty(), matches(), split(), replaceAll(), toUpperCase(), toLowerCase().`,
terms:[['Literal','"text" written directly in code'],['equals()','same characters?'],['==','same object?'],['compareTo()','dictionary order: negative, 0, positive'],['indexOf()','first position, -1 if not found'],['substring(s, e)','characters from s to e-1']],
analogy:{title:'working with printed name badges',
 story:`<p>Comparing two badges letter by letter is <b>equals()</b>. Asking "is it the <b>same physical badge</b>?" is <b>==</b>. Two identical badges printed separately are equal but not the same badge. Cutting out part of a badge gives you a <b>new piece</b> (substring); the original badge is untouched.</p>`,
 map:[['Same letters?','a.equals(b)'],['Same physical badge?','a == b'],['Alphabetical order on a list','compareTo()'],['Finding a letter\'s position','indexOf()'],['Cutting a piece out','substring() returns a new string']],
 limit:'Java reuses identical literals, so "Hi" == "Hi" may be true; never rely on == for text.'},
watch:{sim:'trace',intro:'equals() vs == (book EqualsNotEqualTodemo), then some operations.',code:['String a1 = "Welcome";','String a2 = new String(a1);','System.out.println(a1.equals(a2));','System.out.println(a1 == a2);','String s = "  Hello World  ".trim();','String t = s.substring(6);','String u = s.replace(\'l\', \'w\');','System.out.println(s + "|" + t + "|" + u);'],
 steps:[{line:0,vars:{a1:{ref:'p'}},heap:{p:{cls:'String',f:{value:'"Welcome"'}}}},
  {line:1,vars:{a2:{ref:'q'}},heap:{q:{cls:'String',f:{value:'"Welcome"'}}},note:'new String(a1) makes a <b>separate</b> object with the same characters.'},
  {line:2,out:'true',note:'<b>equals</b>: same characters → true.'},
  {line:3,out:'false',note:'<b>==</b>: different objects (different arrow colours) → false.'},
  {line:4,vars:{s:{ref:'r'}},heap:{r:{cls:'String',f:{value:'"Hello World"'}}},note:'trim() returns a <b>new</b> string without the outer spaces.'},
  {line:5,vars:{t:{ref:'w'}},heap:{w:{cls:'String',f:{value:'"World"'}}},note:'substring(6): from index 6 to the end.'},
  {line:6,vars:{u:{ref:'x'}},heap:{x:{cls:'String',f:{value:'"Hewwo Worwd"'}}},note:'replace makes yet another new string; s is unchanged.'},
  {line:7,out:'Hello World|World|Hewwo Worwd'}]},
tryit:{sim:'model',intro:'Run a String method on the book sentence.',
 inputs:[{id:'m',label:'Method',type:'select',options:['indexOf(\'t\')','lastIndexOf(\'t\')','indexOf("the")','lastIndexOf("the")','indexOf(\'t\', 10)','indexOf("the", 10)','substring(7, 15)','length()','indexOf("xyz")','toUpperCase().substring(0, 6)'],value:0}],
 compute:v=>{const a='Now is the time for all good men to come to the aid of their country.';const R=[a.indexOf('t'),a.lastIndexOf('t'),a.indexOf('the'),a.lastIndexOf('the'),a.indexOf('t',10),a.indexOf('the',10),'"'+a.substring(7,15)+'"',a.length,a.indexOf('xyz'),'"'+a.toUpperCase().substring(0,6)+'"'][v.m];
  const W=['first t at index 7 ("the").','last t is in "country" at 65.','"the" first appears at 7.','last "the" is in "their" at 55.','searching from index 10 skips the t at 7; next t is in "time" at 11.','from 10, the next "the" is at 44.','characters 7 to 14 (end index 15 is not included).','69 characters including spaces and the full stop.','not found gives -1.','a new upper-case string, then the first 6 characters.'][v.m];
  return{svg:`<pre class="code">String a = "${a}";\na.${['indexOf(\'t\')','lastIndexOf(\'t\')','indexOf("the")','lastIndexOf("the")','indexOf(\'t\', 10)','indexOf("the", 10)','substring(7, 15)','length()','indexOf("xyz")','toUpperCase().substring(0, 6)'][v.m]}</pre><pre class="out">${R}</pre>`,outs:[['Result',String(R),'']],note:'<b>Why:</b> indexes start at 0; '+W};}},
example:{title:'concatenation traps and sorting with compareTo',
 html:`<pre class="code">class StrOps {
    public static void main(String args[]) {
        int age = 50;
        System.out.println("She is " + age + " years old.");
        System.out.println("four: " + 2 + 2);       // left to right
        System.out.println("four: " + (2 + 2));     // brackets first
        String a1 = "Java", a4 = "JAVA";
        System.out.println(a1.equals(a4) + " " + a1.equalsIgnoreCase(a4));
        System.out.println("apple".compareTo("banana") &lt; 0);   // apple comes first
        String w[] = { "the", "Now", "aid", "is" };
        for (int j = 0; j &lt; w.length; j++)                   // simple bubble sort
            for (int i = j + 1; i &lt; w.length; i++)
                if (w[i].compareTo(w[j]) &lt; 0) { String t = w[j]; w[j] = w[i]; w[i] = t; }
        for (String s : w) System.out.print(s + " ");
    }
}</pre>
<pre class="out">She is 50 years old.
four: 22
four: 4
false true
true
Now aid is the </pre>
<p class="note">"Now" sorts first because upper-case letters come before lower-case in Unicode. compareToIgnoreCase() would put it after "is".</p>`},
compare:{title:'equals() vs ==',intro:'Two ways to compare, two different questions.',
 items:[{label:'equals()',html:'<pre class="code">a1.<mark class="d">equals</mark>(a2)   // "Welcome" vs new String("Welcome")</pre><pre class="out">true</pre>',effect:'compares the <b>characters</b>.'},
  {label:'==',html:'<pre class="code">a1 <mark class="d">==</mark> a2</pre><pre class="out">false</pre>',effect:'compares <b>references</b>: are they the same object?'}],
 rule:'For text, always use equals().'},
quiz:[{q:'<code>"four: " + 2 + 2</code> gives:',options:['four: 4','four: 22','four: 2 2','error'],answer:1,explain:'Left to right: "four: 2" then "four: 22".',miss:{0:'That needs brackets.',2:'No space added.',3:'Valid.'},hint:'Left to right.'},
 {q:'<code>"Hello".substring(1, 3)</code> is:',options:['"Hel"','"el"','"ell"','"ello"'],answer:1,explain:'Index 1 to 2.',miss:{0:'Starts at 1.',2:'End 3 is excluded.',3:'No.'},hint:'End excluded.'},
 {q:'<code>s1.compareTo(s2)</code> returns 0 when:',options:['s1 is shorter','The strings are equal','s1 comes first','Always'],answer:1,explain:'0 means equal.',miss:{0:'No.',2:'Then it is negative.',3:'No.'},hint:'Zero difference.'},
 {q:'<code>"abc".indexOf(\'z\')</code> returns:',options:['0','-1','3','null'],answer:1,explain:'Not found.',miss:{0:'That is a.',2:'No.',3:'int, not null.'},hint:'Not found.'}],
exam:[{q:'Q. Differentiate between equals() and ==.',marks:'2 marks',a:'<p>equals() compares the characters of two strings; == compares the references, i.e. whether both refer to the same object. For <code>String a1 = "Welcome"; String a2 = new String(a1);</code> a1.equals(a2) is true but a1 == a2 is false.</p>'},
 {q:'Q. Explain any five String methods with examples.',marks:'5 marks',a:`<pre class="code">String s = "Now is the time";
s.length()              // 15
s.charAt(4)             // 'i'
s.indexOf("the")        // 7
s.substring(4, 6)       // "is"
s.concat("!")           // "Now is the time!"
s.replace('i', 'I')     // "Now Is the tIme"
"  hi  ".trim()         // "hi"
s.equals("now is the time")            // false
s.equalsIgnoreCase("now is the time")  // true
"apple".compareTo("banana")            // negative</pre>
<p>length() returns number of characters; indexOf() returns first position (−1 if absent); substring(s, e) returns characters from s to e−1; concat() joins; replace() replaces characters; trim() removes leading/trailing spaces; equals() compares content; compareTo() compares in dictionary order. All modifying methods return a new String because strings are immutable.</p>`}]
});

L({id:'java:3.2.4',source:'OOP Using Java, Module III, 3.2.4',
core:`<b>valueOf()</b> converts data from its internal format into a <b>human-readable String</b>. It is a <b>static</b> method of String, <b>overloaded</b> for all built-in types and for <b>Object</b>: <code>static String valueOf(double)</code>, <code>valueOf(long)</code>, <code>valueOf(Object)</code>, <code>valueOf(char[])</code>, and <code>valueOf(char chars[], int startIndex, int numChars)</code> for part of a char array. Java calls it during <b>concatenation</b>. Simple types become their usual text; for an <b>object</b>, valueOf() returns the result of its <b>toString()</b>. For most arrays it returns a cryptic text such as "[I@1b6d3586", but for <b>char arrays</b> it builds a String of the characters. Book ValueOfdemo: <code>String.valueOf(90)</code> → "90"; "90" + 90 → <b>"9090"</b>; <code>String.valueOf(3.56789)</code> → "3.56789"; "91" + "3.56789" → <b>"913.56789"</b>.`,
terms:[['valueOf()','static String method: any type → String'],['Overloaded','same name, versions for each parameter type'],['toString()','object\'s own text form, used by valueOf(Object)'],['Wrapper valueOf','Integer.valueOf("91") goes the other way: String → Integer']],
analogy:{title:'a printer for every kind of document',
 story:`<p>An office printer accepts numbers, dates, photos, forms. Whatever you send, it prints readable text on paper (String). It has one button, "Print", but a different internal routine for each input type (overloading). For a custom form, it asks the form how it wants to be printed (toString()).</p>`,
 map:[['One "Print" button','String.valueOf'],['Different routine per input','overloaded versions'],['Printed paper','the String returned'],['Form decides its layout','toString() of the object']],
 limit:'a printer uses ink; valueOf just creates a new String object.'},
watch:{sim:'trace',intro:'Book ValueOfdemo.',code:['int i = 90;','double f = 3.56789;','String a = "91";','String sample = String.valueOf(i);','System.out.println(sample);','System.out.println(sample + i);','sample = String.valueOf(f);','System.out.println(sample);','System.out.println(a + sample);'],
 steps:[{line:0,vars:{i:90}},{line:1,vars:{f:3.56789}},{line:2,vars:{a:'"91"'}},
  {line:3,vars:{sample:'"90"'},note:'The int 90 becomes the <b>text</b> "90".'},
  {line:4,out:'90'},
  {line:5,out:'9090',note:'"90" + 90: one side is a String, so + <b>joins</b> text: "9090", not 180.'},
  {line:6,vars:{sample:'"3.56789"'},note:'valueOf(double).'},{line:7,out:'3.56789'},
  {line:8,out:'913.56789',note:'"91" + "3.56789" joins to "913.56789".'}]},
tryit:{sim:'model',intro:'Pick a value and see what String.valueOf returns, and what + does with it.',
 inputs:[{id:'k',label:'Argument',type:'select',options:['90 (int)','3.56789 (double)','true (boolean)',"'x' (char)","char[] {'J','a','v','a'}","char[] {'J','a','v','a'}, 1, 2",'new int[]{1,2}','new Student("Ravi") with toString()'],value:0}],
 compute:v=>{const R=[['"90"','valueOf(int)'],['"3.56789"','valueOf(double)'],['"true"','valueOf(boolean)'],['"x"','valueOf(char)'],['"Java"','char arrays become their characters'],['"av"','start index 1, 2 characters'],['"[I@1b6d3586" (cryptic)','most arrays give type@hashcode'],['"Student: Ravi"','valueOf(Object) calls the object\'s toString()']][v.k];
  return{svg:`<pre class="out" style="font-size:18px">${R[0]}</pre>`,outs:[['Returned String',R[0],'']],note:'<b>Why:</b> '+R[1]+'.'};}},
example:{title:'valueOf with an object and the reverse direction',
 html:`<pre class="code">class Student {
    String name;
    Student(String n) { name = n; }
    public String toString() { return "Student: " + name; }
}
public class Conv {
    public static void main(String[] args) {
        String s1 = String.valueOf(42);                 // int → "42"
        String s2 = String.valueOf(new Student("Ravi")); // calls toString()
        char c[] = {'J','a','v','a'};
        String s3 = String.valueOf(c, 1, 2);            // "av"
        int back = Integer.parseInt("91") + 1;          // String → int
        Integer w = Integer.valueOf("91");              // String → Integer
        System.out.println(s1 + 1);
        System.out.println(s2);
        System.out.println(s3);
        System.out.println(back + " " + w);
    }
}</pre>
<pre class="out">421
Student: Ravi
av
92 91</pre>`},
compare:{title:'Number to text vs text to number',intro:'Two directions.',
 items:[{label:'String.valueOf',html:'<pre class="code">String s = String.<mark class="d">valueOf</mark>(90);\ns + 10</pre><pre class="out">"9010"</pre>',effect:'number → String. + now joins text.'},
  {label:'Integer.parseInt',html:'<pre class="code">int n = Integer.<mark class="d">parseInt</mark>("90");\nn + 10</pre><pre class="out">100</pre>',effect:'String → number. + now adds.'}],
 rule:'valueOf gives text; parseInt gives a number.'},
quiz:[{q:'<code>String.valueOf(90) + 90</code> is:',options:['180','"9090"','"90 90"','error'],answer:1,explain:'Text + number joins.',miss:{0:'One side is a String.',2:'No space.',3:'Valid.'},hint:'Concatenation.'},
 {q:'valueOf(Object obj) returns:',options:['obj.hashCode()','obj.toString()','null always','The class name only'],answer:1,explain:'It calls toString().',miss:{0:'No.',2:'Only if obj is null it returns "null".',3:'Only if toString is not overridden does it look like Class@hash.'},hint:'Text form.'},
 {q:'For which array type does valueOf give readable characters?',options:['int[]','double[]','char[]','Object[]'],answer:2,explain:'char arrays become strings.',miss:{0:'Cryptic text.',1:'Cryptic.',3:'Cryptic.'},hint:'Characters.'}],
exam:[{q:'Q. What is the use of valueOf() method?',marks:'2 marks',a:'<p>valueOf() is a static, overloaded method of String that converts data of any built-in type or any object into a human-readable String. For objects it returns the result of toString(); for char arrays it returns the characters. Example: <code>String.valueOf(90)</code> returns "90".</p>'},
 {q:'Q. Explain data conversion using valueOf() with a program.',marks:'5 marks',a:`<p>valueOf() is overloaded for all simple types and Object:</p>
<pre class="code">static String valueOf(double num)
static String valueOf(long num)
static String valueOf(Object ob)
static String valueOf(char chars[])
static String valueOf(char chars[], int startIndex, int numChars)</pre>
<p>It is used automatically during concatenation and can be called directly. Objects are converted by calling toString(); most arrays give a cryptic string, but char arrays give their characters.</p>
<pre class="code">int i = 90; double f = 3.56789; String a = "91";
String sample = String.valueOf(i);
System.out.println(sample);        // 90
System.out.println(sample + i);    // 9090
sample = String.valueOf(f);
System.out.println(sample);        // 3.56789
System.out.println(a + sample);    // 913.56789</pre>`}]
});
L({id:'java:3.3.1',source:'OOP Using Java, Module III, 3.3 and 3.3.1',
core:`Topic 3.3: <b>StringBuffer</b> stores <b>mutable</b> (changeable) strings. Unlike String, where every operation creates a new object, StringBuffer <b>modifies the existing object</b>, so it is more efficient when a string is changed often (append, insert, delete, reverse). 3.3.1: StringBuffer is like String except that it can be altered. <b>Four constructors</b>: (1) <code>StringBuffer()</code>: empty, room for <b>16</b> characters; (2) <code>StringBuffer(int size)</code>: sets the buffer size explicitly; (3) <code>StringBuffer(String str)</code>: starts with str and reserves room for <b>16 more</b> characters; (4) <code>StringBuffer(CharSequence chars)</code>: starts with that character sequence. The extra 16 characters are reserved because <b>reallocation is expensive</b> in time and can <b>fragment memory</b>; spare room means fewer reallocations.`,
terms:[['Mutable','can be changed in place'],['Buffer','internal storage area for the characters'],['Reallocation','making a bigger buffer and copying the old contents'],['CharSequence','interface implemented by String, StringBuffer, StringBuilder'],['Fragmentation','memory broken into scattered small free pieces']],
analogy:{title:'a whiteboard with spare space',
 story:`<p>A String is a printed notice. A StringBuffer is a <b>whiteboard</b>: you write, erase and add on the same board. A new whiteboard comes with some <b>empty space</b> (16 characters) so you can add without fetching a bigger board each time. Fetching a bigger board and copying everything (reallocation) takes time, so you leave room in advance.</p>`,
 map:[['Whiteboard','StringBuffer object'],['Writing more on it','append()'],['Empty space on a new board','16 extra characters of capacity'],['Fetching a bigger board','reallocation'],['Board size chosen at purchase','StringBuffer(int size)']],
 limit:'a whiteboard is fixed; a StringBuffer grows automatically when it runs out of space.'},
watch:{sim:'trace',intro:'The four constructors and the capacity each one gives.',code:['StringBuffer a = new StringBuffer();','StringBuffer b = new StringBuffer(50);','StringBuffer c = new StringBuffer("Welcome");','StringBuffer d = new StringBuffer((CharSequence) "Hi");','System.out.println(a.capacity() + " " + b.capacity() + " " + c.capacity() + " " + d.capacity());'],
 steps:[{line:0,vars:{a:{ref:'A'}},heap:{A:{cls:'StringBuffer',f:{text:'""',length:0,capacity:16}}},note:'Default: empty, room for 16.'},
  {line:1,vars:{b:{ref:'B'}},heap:{B:{cls:'StringBuffer',f:{text:'""',length:0,capacity:50}}},note:'You chose the size: 50.'},
  {line:2,vars:{c:{ref:'C'}},heap:{C:{cls:'StringBuffer',f:{text:'"Welcome"',length:7,capacity:23}}},note:'"Welcome" (7) + 16 spare = 23.'},
  {line:3,vars:{d:{ref:'D'}},heap:{D:{cls:'StringBuffer',f:{text:'"Hi"',length:2,capacity:18}}},note:'From a CharSequence: 2 + 16 = 18.'},
  {line:4,out:'16 50 23 18'}]},
tryit:{sim:'model',intro:'Start with a StringBuffer and keep appending 6 characters. Count reallocations.',
 inputs:[{id:'s',label:'Starting text length',min:0,max:20,step:1,value:4},{id:'n',label:'Number of append("Tpoint") calls',min:0,max:40,step:1,value:10},{id:'c',label:'Constructor',type:'select',options:['StringBuffer(String): length + 16','StringBuffer(int 300)'],value:0}],
 compute:v=>{let cap=v.c===0?v.s+16:300,len=v.s,re=0;for(let i=0;i<v.n;i++){if(len+6>cap){cap=Math.max(cap*2+2,len+6);re++;}len+=6;}
  return{svg:SIMS.bars([{label:'Length used',value:len,text:len+' chars',color:'good'},{label:'Capacity',value:cap,text:cap+' chars'}],{max:Math.max(cap,len,40)}),outs:[['Final length',len,''],['Capacity',cap,''],['Reallocations',re,'']],
   note:'<b>Why:</b> when the text no longer fits, Java makes a bigger buffer (about double + 2) and copies everything: a reallocation. '+(v.c===1?'Reserving 300 up front avoids reallocations for this many appends.':'The 16 spare characters delay the first one; choosing a size in advance (or ensureCapacity) avoids them.')};}},
example:{title:'one object, changed in place',
 html:`<pre class="code">public class SBDemo {
    public static void main(String[] args) {
        StringBuffer sb = new StringBuffer("Java");
        StringBuffer same = sb;                 // second reference to the SAME object
        sb.append(" is fun");
        System.out.println(same);               // sees the change
        String s = "Java";
        String old = s;
        s = s + " is fun";                      // new String object
        System.out.println(old);                // old one unchanged
    }
}</pre>
<pre class="out">Java is fun
Java</pre>`},
compare:{title:'String vs StringBuffer when you "change" it',intro:'Same code shape, different memory behaviour.',
 items:[{label:'String',html:'<pre class="code">String s = "Java";\ns = s + "!";   <mark class="d">// new object</mark></pre>',effect:'immutable: a new String is created; the old one is left for garbage collection.'},
  {label:'StringBuffer',html:'<pre class="code">StringBuffer s = new StringBuffer("Java");\ns.append("!");  <mark class="d">// same object</mark></pre>',effect:'mutable: the same object changes; no new object is made.'}],
 rule:'Many changes → StringBuffer. Fixed text → String.'},
quiz:[{q:'Capacity of <code>new StringBuffer()</code>:',options:['0','16','32','8'],answer:1,explain:'Room for 16 characters.',miss:{0:'It reserves 16.',2:'No.',3:'No.'},hint:'Sixteen.'},
 {q:'Capacity of <code>new StringBuffer("Welcome")</code>:',options:['7','16','23','32'],answer:2,explain:'7 + 16.',miss:{0:'That is the length.',1:'Plus the text.',3:'No.'},hint:'Length + 16.'},
 {q:'Why reserve extra room?',options:['For security','Reallocation is expensive and fragments memory','Strings need padding','To print faster'],answer:1,explain:'Fewer reallocations.',miss:{0:'No.',2:'No.',3:'No.'},hint:'Copying costs.'}],
exam:[{q:'Q. What is StringBuffer?',marks:'2 marks',a:'<p>StringBuffer is a class in java.lang used to create mutable (modifiable) strings. It is like String but its contents can be changed in place using methods like append(), insert(), delete(), reverse(), so it is efficient for frequent modifications.</p>'},
 {q:'Q. Explain the constructors of StringBuffer.',marks:'5 marks',a:`<p>StringBuffer has four constructors:</p>
<p>1. <b>StringBuffer()</b>: empty buffer with room for 16 characters.</p>
<p>2. <b>StringBuffer(int size)</b>: sets the buffer size explicitly.</p>
<p>3. <b>StringBuffer(String str)</b>: initial contents str, plus room for 16 more characters.</p>
<p>4. <b>StringBuffer(CharSequence chars)</b>: initial contents from the character sequence.</p>
<pre class="code">StringBuffer a = new StringBuffer();           // capacity 16
StringBuffer b = new StringBuffer(50);         // capacity 50
StringBuffer c = new StringBuffer("Welcome");  // capacity 23</pre>
<p>Extra room is reserved because reallocation is costly in time and fragments memory.</p>`}]
});

L({id:'java:3.3.2',source:'OOP Using Java, Module III, 3.3.2',
core:`<code>java.lang.StringBuffer</code> represents a <b>mutable sequence of characters</b> stored in an <b>internal buffer</b>. Every StringBuffer has three important properties: (1) <b>Buffer</b>: the storage where the characters are kept; (2) <b>Capacity</b>: the size of that storage (<code>capacity()</code>); (3) <b>Length</b>: the number of characters actually stored (<code>length()</code>). Length ≤ capacity. When length would exceed capacity, the buffer is reallocated to a bigger one. Book: <code>new StringBuffer("Welcome")</code> → length <b>7</b>, capacity <b>23</b>.`,
terms:[['Buffer','the storage area'],['Capacity','how many characters fit before growing'],['Length','how many characters are stored now'],['length() / capacity()','methods that return these numbers']],
analogy:{title:'a water bottle',
 story:`<p>A bottle (buffer) has a <b>size</b> printed on it, 1 litre (capacity), and an <b>amount of water</b> inside, 300 ml (length). You can keep pouring until it is full; after that you need a bigger bottle.</p>`,
 map:[['The bottle','buffer'],['Printed size','capacity()'],['Water inside','length()'],['Bigger bottle needed','reallocation']],
 limit:'a StringBuffer switches to a bigger "bottle" automatically.'},
watch:{sim:'trace',intro:'Watch length and capacity change.',code:['StringBuffer a = new StringBuffer("Welcome");','System.out.println(a.length() + " " + a.capacity());','a.append(" to Java programming!!");','System.out.println(a.length() + " " + a.capacity());'],
 steps:[{line:0,vars:{a:{ref:'A'}},heap:{A:{cls:'StringBuffer',f:{buffer:'"Welcome" + 16 empty',length:7,capacity:23}}},note:'Three properties: buffer, capacity 23, length 7.'},
  {line:1,out:'7 23'},
  {line:2,heap:{A:{f:{buffer:'"Welcome to Java programming!!" + 18 empty',length:29,capacity:48}}},note:'29 characters do not fit in 23, so the buffer grows to (23 × 2) + 2 = 48.'},
  {line:3,out:'29 48'}]},
tryit:{sim:'model',intro:'Type a starting word length and how many characters you add.',
 inputs:[{id:'l',label:'Initial text length',min:0,max:30,step:1,value:7},{id:'a',label:'Characters appended',min:0,max:80,step:1,value:22}],
 compute:v=>{let cap=v.l+16,len=v.l+v.a;let re=0;while(len>cap){cap=Math.max(cap*2+2,len);re++;}
  return{svg:SIMS.bars([{label:'length()',value:len,text:String(len),color:'good'},{label:'capacity()',value:cap,text:String(cap)}],{max:Math.max(cap,40)}),outs:[['length()',len,''],['capacity()',cap,''],['Grew how many times',re,'']],note:'<b>Why:</b> capacity starts at '+v.l+' + 16 = '+(v.l+16)+'. '+(re?'The text needed more room, so the buffer grew.':'Everything still fits, so capacity is unchanged.')};}},
example:{title:'book StringBufferDemo (fixed)',
 html:`<pre class="code">class StringBufferDemo {
    public static void main(String args[]) {
        StringBuffer a = new StringBuffer("Welcome");
        System.out.println("buffer = " + a);
        System.out.println("length = " + a.length());
        System.out.println("capacity = " + a.capacity());
    }
}</pre>
<pre class="out">buffer = Welcome
length = 7
capacity = 23</pre>
<p class="note">The book prints <code>sb.capacity()</code> but the variable is a, and says the string is "Hello"; it is "Welcome" (7 letters).</p>`},
compare:{title:'length vs capacity',intro:'Two numbers for one object.',
 items:[{label:'length()',html:'<pre class="code">new StringBuffer("Welcome").<mark class="d">length()</mark></pre><pre class="out">7</pre>',effect:'characters actually stored.'},
  {label:'capacity()',html:'<pre class="code">new StringBuffer("Welcome").<mark class="d">capacity()</mark></pre><pre class="out">23</pre>',effect:'characters that fit before the buffer must grow.'}],
 rule:'length ≤ capacity, always.'},
quiz:[{q:'The three properties of a StringBuffer are:',options:['Buffer, capacity, length','Key, value, size','Head, tail, count','Name, type, value'],answer:0,explain:'As listed in the book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Storage, size, used.'},
 {q:'<code>new StringBuffer("Hi")</code>: length and capacity?',options:['2 and 2','2 and 18','16 and 18','0 and 16'],answer:1,explain:'2 characters + 16 spare.',miss:{0:'Spare room is added.',2:'No.',3:'It contains Hi.'},hint:'+16.'},
 {q:'Which can be larger?',options:['length','capacity'],answer:1,explain:'Capacity ≥ length.',miss:{0:'Length can never exceed capacity.'},hint:'Bottle vs water.'}],
exam:[{q:'Q. Differentiate between length and capacity of StringBuffer.',marks:'2 marks',a:'<p><b>Length</b> (length()) is the number of characters currently stored. <b>Capacity</b> (capacity()) is the size of the buffer, i.e. how many characters it can hold before it must be reallocated. For new StringBuffer("Welcome"), length = 7, capacity = 23.</p>'},
 {q:'Q. Write the properties of the StringBuffer class.',marks:'5 marks',a:'<p>java.lang.StringBuffer is a mutable sequence of characters stored in an internal buffer. Three properties:</p><p><b>1. Buffer:</b> the storage where characters are kept.</p><p><b>2. Capacity:</b> the size of the storage; default 16, or length of initial string + 16.</p><p><b>3. Length:</b> the number of characters stored.</p><pre class="code">StringBuffer a = new StringBuffer("Welcome");\na.length();    // 7\na.capacity();  // 23</pre><p>When the length would exceed the capacity, the buffer is automatically enlarged.</p>'}]
});

L({id:'java:3.3.3',source:'OOP Using Java, Module III, 3.3.3',
core:`Main StringBuffer methods (all change the <b>same</b> object, and most return it so calls can be <b>chained</b>): <code>append(x)</code> adds the text form of any value to the end (uses String.valueOf); <code>insert(index, x)</code> inserts at a position; <code>replace(start, end, str)</code> replaces characters start..end-1 ("This was a java." → replace(5, 8, "is") → "This is a java."); <code>delete(start, end)</code> removes start..end-1; <code>deleteCharAt(loc)</code> removes one character; <code>reverse()</code> reverses; <code>charAt(i)</code> / <code>setCharAt(i, ch)</code> read / set one character; <code>setLength(n)</code> cuts or pads (with null characters) the content; <code>length()</code>, <code>capacity()</code>, <code>ensureCapacity(n)</code> pre-allocates room; <code>getChars(start, end, target[], targetStart)</code> copies into a char array; <code>substring(start)</code> / <code>substring(start, end)</code> return a String; <code>indexOf()</code>, <code>lastIndexOf()</code> search; <code>trimToSize()</code> shrinks capacity to fit. The compiler itself uses append() to implement <b>+</b> on Strings, then calls toString().`,
terms:[['append','add to the end'],['insert','add at an index'],['replace(s, e, str)','replace characters s..e-1'],['delete(s, e)','remove characters s..e-1'],['Chaining','sb.append("a").append(1).append("!")'],['ensureCapacity','reserve space in advance']],
analogy:{title:'editing on a whiteboard',
 story:`<p>On a whiteboard you can write more at the end (append), squeeze words in the middle (insert), wipe a few letters and write new ones (replace), wipe letters (delete), read or fix one letter (charAt, setCharAt), or rewrite the whole line backwards for fun (reverse). It is all the same board.</p>`,
 map:[['Write at the end','append()'],['Squeeze in the middle','insert()'],['Wipe and rewrite','replace()'],['Wipe out','delete(), deleteCharAt()'],['Fix one letter','setCharAt()'],['Write it backwards','reverse()']],
 limit:'on a whiteboard you can scribble anywhere; Java throws StringIndexOutOfBoundsException for a bad index.'},
watch:{sim:'trace',intro:'One StringBuffer, many edits. Watch the same object change.',code:['StringBuffer a = new StringBuffer("This was a java.");','a.replace(5, 8, "is");','a.insert(10, "nice ");','a.setCharAt(15, \'J\');','a.delete(10, 15);','a.append(" Rs.").append(45).append("!");','a.reverse();','System.out.println(a);'],
 steps:[{line:0,vars:{a:{ref:'A'}},heap:{A:{cls:'StringBuffer',f:{text:'"This was a java."'}}}},
  {line:1,heap:{A:{f:{text:'"This is a java."'}}},note:'replace(5, 8, "is"): characters 5–7 ("was") become "is". (The book writes replace(5, 7, ...), which would leave "This iss a java.")'},
  {line:2,heap:{A:{f:{text:'"This is a nice java."'}}},note:'insert at index 10.'},
  {line:3,heap:{A:{f:{text:'"This is a nice Java."'}}},note:'setCharAt(15, \'J\') changes one character.'},
  {line:4,heap:{A:{f:{text:'"This is a Java."'}}},note:'delete(10, 15) removes "nice " (indexes 10–14).'},
  {line:5,heap:{A:{f:{text:'"This is a Java. Rs.45!"'}}},note:'append returns the same object, so calls <b>chain</b>; 45 is converted with valueOf.'},
  {line:6,heap:{A:{f:{text:'"!54.sR .avaJ a si sihT"'}}},note:'reverse() flips it in place.'},
  {line:7,out:'!54.sR .avaJ a si sihT',note:'Seven edits, still one object (same colour throughout).'}]},
tryit:{sim:'model',intro:'Apply one method to <code>new StringBuffer("Welcome Java!")</code>.',
 inputs:[{id:'m',label:'Method call',type:'select',options:['append(" 2026")','insert(8, "to ")','insert(2, "to ")','replace(0, 7, "Hello")','delete(7, 12)','deleteCharAt(0)','reverse()','setLength(7)','charAt(8)','indexOf("Java")'],value:1}],
 compute:v=>{const s='Welcome Java!';const R=[s+' 2026',s.slice(0,8)+'to '+s.slice(8),s.slice(0,2)+'to '+s.slice(2),'Hello'+s.slice(7),s.slice(0,7)+s.slice(12),s.slice(1),[...s].reverse().join(''),s.slice(0,7),"'J' (returns a char, buffer unchanged)",'8 (returns an int, buffer unchanged)'][v.m];
  const W=['adds to the end.','inserts at index 8, just before "Java": this is the right index for "Welcome to Java!".','index 2 is inside "Welcome": the book\'s example uses 2, which gives "Weto lcome...". Use 8.','characters 0–6 ("Welcome") are replaced.','removes indexes 7–11 (" Java").','removes the first character.','reverses in place.','keeps only the first 7 characters.','reads one character.','searches like String.indexOf.'][v.m];
  return{svg:`<pre class="out" style="font-size:18px">${R}</pre>`,outs:[['Result',R,'']],note:'<b>Why:</b> '+W};}},
example:{title:'book examples, corrected',
 html:`<pre class="code">class SBMethods {
    public static void main(String args[]) {
        StringBuffer a = new StringBuffer("This was a java.");
        a.replace(5, 8, "is");
        System.out.println("After replace: " + a);

        StringBuffer h = new StringBuffer("Hello");
        System.out.println("buffer before = " + h + ", charAt(1) = " + h.charAt(1));
        h.setCharAt(1, 'i');
        h.setLength(2);
        System.out.println("buffer after = " + h + ", charAt(1) = " + h.charAt(1));

        int i = 45;
        String s = new StringBuffer(40).append("i = ").append(i).append("!").toString();
        System.out.println(s);

        StringBuffer w = new StringBuffer("Welcome Java!");
        w.insert(8, "to ");
        System.out.println(w);
    }
}</pre>
<pre class="out">After replace: This is a java.
buffer before = Hello, charAt(1) = e
buffer after = Hi, charAt(1) = i
i = 45!
Welcome to Java!</pre>
<p class="note">The book uses replace(5, 7, ...) (that gives "This iss"), its insert uses index 2, and its append demo declares <code>a</code> twice; all three are fixed here.</p>`},
compare:{title:'delete(s, e) vs deleteCharAt(i)',intro:'On "Welcome".',
 items:[{label:'delete(0, 3)',html:'<pre class="code">new StringBuffer("Welcome").<mark class="d">delete(0, 3)</mark></pre><pre class="out">come</pre>',effect:'removes a <b>range</b>: indexes 0, 1, 2.'},
  {label:'deleteCharAt(0)',html:'<pre class="code">new StringBuffer("Welcome").<mark class="d">deleteCharAt(0)</mark></pre><pre class="out">elcome</pre>',effect:'removes <b>one</b> character.'}],
 rule:'Ranges in Java always exclude the end index.'},
quiz:[{q:'<code>new StringBuffer("abcdef").delete(1, 3)</code> gives:',options:['"adef"','"aef"','"def"','"abef"'],answer:0,explain:'Removes indexes 1 and 2 (b, c).',miss:{1:'End index 3 is kept.',2:'a is kept.',3:'b and c go.'},hint:'End excluded.'},
 {q:'Which method makes chaining possible?',options:['Methods return void','append returns the same StringBuffer','toString','capacity'],answer:1,explain:'Each append returns the buffer.',miss:{0:'Then chaining would fail.',2:'No.',3:'No.'},hint:'Returns this.'},
 {q:'<code>sb.setLength(2)</code> on "Hello" leaves:',options:['"He"','"Hello"','"lo"','""'],answer:0,explain:'Keeps first 2 characters.',miss:{1:'It cuts.',2:'From the start.',3:'Length 2.'},hint:'Cut.'}],
exam:[{q:'Q. Write any four methods of StringBuffer.',marks:'2 marks',a:'<p>append() adds text at the end; insert(index, str) inserts at a position; reverse() reverses the characters; delete(start, end) removes characters from start to end-1. Others: replace(), charAt(), setCharAt(), length(), capacity().</p>'},
 {q:'Q. Explain the methods of StringBuffer with examples.',marks:'10 marks',a:`<pre class="code">StringBuffer a = new StringBuffer("This was a java.");
a.replace(5, 8, "is");         // This is a java.
a.insert(10, "nice ");         // This is a nice java.
a.delete(10, 15);              // This is a java.
a.deleteCharAt(0);             // his is a java.
a.append(45).append("!");      // his is a java.45!
a.reverse();                   // !54.avaj a si sih
a.length(); a.capacity();
a.charAt(1); a.setCharAt(0, 'X');
a.setLength(5);
a.ensureCapacity(100);
String s = a.substring(1, 3);
int p = a.indexOf("a");</pre>
<p><b>append()</b> adds any value at the end using String.valueOf; returns the buffer so calls can be chained. <b>insert()</b> inserts at an index. <b>replace(s, e, str)</b> replaces characters s..e−1. <b>delete(s, e)</b> / <b>deleteCharAt(i)</b> remove characters. <b>reverse()</b> reverses. <b>charAt / setCharAt</b> get/set one character. <b>setLength()</b> truncates or pads. <b>length()</b> and <b>capacity()</b> return size information; <b>ensureCapacity()</b> pre-allocates. <b>substring()</b> and <b>indexOf()</b> work like String's. All modify the same object (mutable).</p>`}]
});
L({id:'java:4.1.1',source:'OOP Using Java, Module IV introduction, 4.1 and 4.1.1',
core:`Module IV opens with the everyday meaning of an <b>interface</b>: something unrelated things use to work together (a TV remote between you and the TV; a common language between two people). Java does <b>not</b> allow <b>multiple inheritance</b> of classes (one class extending two or more superclasses, as C++ allows) because it adds complexity; <b>interfaces</b> give most of the same benefits. 4.1: an interface is a <b>reference type</b>, like a class, that lists methods a class <b>must</b> implement: a <b>contract</b> for <i>what</i> a class can do, not <i>how</i>. 4.1.1: an interface is a <b>blueprint of a class</b>. It holds <b>constants</b> (public, static, final by default) and <b>abstract methods</b> (public, no body). It is used to achieve <b>abstraction</b> and <b>multiple inheritance</b>. A class that <b>implements</b> an interface must define <b>all</b> its methods (or be declared abstract). You cannot create an object of an interface, but you <b>can</b> declare a variable of interface type, e.g. <code>Drawable figure = new Line();</code>. Five reasons to use interfaces: (1) architects design interfaces, programmers write classes that implement them; (2) expose a project's API to third parties (a bank exposing payment methods to shopping sites); (3) customise features for multipurpose use; (4) full abstraction; (5) multiple inheritance of type.`,
terms:[['Interface','blueprint with constants and abstract methods'],['implements','keyword a class uses to accept an interface contract'],['Abstract method','method with no body'],['Multiple inheritance','one class with two or more direct parents; not allowed for classes in Java'],['Contract','list of methods a class promises to provide']],
analogy:{title:'a TV remote',
 story:`<p>A TV remote has buttons: power, volume up, channel next. The remote does not know how a Sony or a Samsung TV switches on; it only says <b>"these buttons must work"</b>. Every TV maker builds the inside differently. In Java the <b>interface</b> is the button layout; each <b>class</b> that implements it is a TV brand that wires the buttons its own way.</p>`,
 map:[['Remote button layout','interface (list of methods)'],['A button with no wiring','abstract method'],['Sony TV, Samsung TV','classes that implement the interface'],['How each TV switches on','method body in each class'],['"Any TV works with this remote"','interface-type variable can hold any implementing object']],
 limit:'a real remote can work even if a button is missing on the TV; in Java the class must implement every method or be abstract.'},
watch:{sim:'trace',intro:'The book\'s Drawable idea: one interface-type variable, two different classes.',code:['interface Drawable { void draw(); }','class Line implements Drawable { public void draw(){ System.out.println("Line drawn"); } }','class FilledCircle implements Drawable { public void draw(){ System.out.println("Circle drawn"); } }','Drawable figure = new Line();','figure.draw();','figure = new FilledCircle();','figure.draw();'],
 steps:[{line:0,note:'The interface only lists draw(): no body.'},
  {line:1,note:'Line promises draw() and writes its own body.'},
  {line:2,note:'FilledCircle also implements draw(), differently.'},
  {line:3,vars:{figure:{ref:'L'}},heap:{L:{cls:'Line',f:{}}},note:'A Drawable variable may refer to any class that implements Drawable.'},
  {line:4,vars:{figure:{ref:'L'}},heap:{L:{cls:'Line',f:{}}},out:'Line drawn',note:'Line\'s draw() runs.'},
  {line:5,vars:{figure:{ref:'C'}},heap:{C:{cls:'FilledCircle',f:{}}},note:'Same variable now refers to a FilledCircle.'},
  {line:6,vars:{figure:{ref:'C'}},heap:{C:{cls:'FilledCircle',f:{}}},out:'Circle drawn',note:'Same call, different method: "one interface, multiple methods".'}]},
tryit:{sim:'model',intro:'Choose what the class does with the interface and see whether it compiles.',
 inputs:[{id:'k',label:'Class declaration',type:'select',options:['class Car implements Vehicle (both methods written)','class Car implements Vehicle (only brake written)','abstract class Car implements Vehicle (only brake written)','Vehicle v = new Vehicle();'],value:0}],
 compute:v=>{const head='interface Vehicle {\n    void brake();\n    void accelerate();\n}\n';
  const c=[['class Car implements Vehicle {\n    public void brake(){ System.out.println("Stop"); }\n    public void accelerate(){ System.out.println("Go"); }\n}','Compiles','Every abstract method has a body.'],
   ['class Car implements Vehicle {\n    public void brake(){ System.out.println("Stop"); }\n}','Error: Car is not abstract and does not override accelerate()','A concrete class must implement ALL interface methods.'],
   ['abstract class Car implements Vehicle {\n    public void brake(){ System.out.println("Stop"); }\n}','Compiles','An abstract class may leave methods for its subclasses.'],
   ['Vehicle v = new Vehicle();','Error: Vehicle is abstract; cannot be instantiated','You cannot create an object of an interface, only a variable of its type.']][v.k];
  return{svg:'<pre class="code">'+head+c[0]+'</pre><pre class="out">'+c[1]+'</pre>',outs:[['Result',c[1].startsWith('Error')?'Error':'Compiles','']],note:'<b>Why:</b> '+c[2]};}},
example:{title:'a bank payment interface (reason 2 from the book)',
 html:`<pre class="code">interface Payment {
    void pay(int amount);           // public abstract by default
}
class UpiPayment implements Payment {
    public void pay(int amount) { System.out.println("UPI paid " + amount); }
}
class CardPayment implements Payment {
    public void pay(int amount) { System.out.println("Card paid " + amount); }
}
public class Shop {
    public static void main(String[] args) {
        Payment p = new UpiPayment();
        p.pay(500);
        p = new CardPayment();
        p.pay(800);
    }
}</pre>
<pre class="out">UPI paid 500
Card paid 800</pre><p>The shop only knows the <b>Payment</b> contract; the bank decides how each payment works.</p>`},
compare:{title:'abstract class vs interface',intro:'Both cannot be instantiated; they differ in what they may hold and how many you can inherit.',
 items:[{label:'Abstract class',html:'<pre class="code"><mark class="d">abstract class</mark> Shape {\n    int sides;            // normal field\n    abstract void draw();\n    void info(){ ... }    // can have a body\n}\nclass Sq <mark class="d">extends</mark> Shape { ... }</pre>',effect:'can have normal fields and methods with bodies; a class extends only ONE.'},
  {label:'Interface',html:'<pre class="code"><mark class="d">interface</mark> Drawable {\n    int SIZE = 10;        // public static final\n    void draw();          // public abstract\n}\nclass Sq <mark class="d">implements</mark> Drawable, Printable { ... }</pre>',effect:'only constants and abstract methods (in the book\'s view); a class can implement MANY.'}],
 rule:'Need multiple inheritance of type → interface. Need shared code and fields → abstract class.'},
quiz:[{q:'An interface in Java is best described as:',options:['A blueprint of a class with constants and abstract methods','A class with a main method','A kind of object','A package'],answer:0,explain:'Book definition.',miss:{1:'No main is needed.',2:'You cannot create an object of an interface.',3:'Packages group classes.'},hint:'Blueprint.'},
 {q:'Fields in an interface are by default:',options:['private','public, static and final','protected','instance variables'],answer:1,explain:'They are constants.',miss:{0:'No.',2:'No.',3:'They are not per object.'},hint:'Constants.'},
 {q:'Why does Java use interfaces instead of multiple class inheritance?',options:['Multiple inheritance of classes adds complexity, so Java avoids it','Interfaces run faster','Classes cannot have methods','C++ does not allow it'],answer:0,explain:'Java designers kept the language simple.',miss:{1:'Speed is not the reason.',2:'They can.',3:'C++ does allow it.'},hint:'Simplicity.'},
 {q:'Which is valid if Drawable is an interface and Line implements it?',options:['Drawable d = new Drawable();','Drawable d = new Line();','Line d = new Drawable();','Drawable d = Drawable();'],answer:1,explain:'Interface-type variable holds an implementing object.',miss:{0:'Cannot instantiate an interface.',2:'Cannot instantiate an interface.',3:'Not valid syntax.'},hint:'Variable yes, object no.'}],
exam:[{q:'Q. What is an interface in Java?',marks:'2 marks',a:'<p>An interface is a blueprint of a class. It contains constants (public, static, final) and abstract methods (public, without body). A class uses the keyword <b>implements</b> to use an interface and must give a body to all its methods. It is used to achieve abstraction and multiple inheritance.</p>'},
 {q:'Q. Explain interfaces in Java with an example and give reasons for using them.',marks:'5-6 marks',a:`<p><b>Meaning:</b> In general an interface lets unrelated things work together (a TV remote between you and the TV). In Java, an interface is a reference type, like a class, that lists the methods a class must implement. It is a contract: it says what a class does, not how.</p>
<p><b>Features:</b> (1) declared with the keyword <b>interface</b>; (2) variables are public, static and final; (3) methods are public and abstract; (4) objects of an interface cannot be created, but a variable of interface type can refer to any object of an implementing class; (5) a class implementing it must define all methods or be abstract.</p>
<p><b>Syntax:</b> <code>interface Name { constants; abstract methods; }</code></p>
<p><b>Example:</b> <code>interface Drawable { void draw(); }</code> ... <code>class Line implements Drawable { public void draw(){...} }</code> ... <code>Drawable figure = new Line(); figure.draw();</code></p>
<p><b>Why interfaces:</b> Java does not allow a class to extend more than one class (no multiple inheritance), so interfaces are used to get it. Reasons: architects design interfaces and programmers implement them; to share an API with third parties (bank payment methods for shopping sites); to customise software for many uses; to achieve full abstraction; to achieve multiple inheritance.</p>`}]});

L({id:'java:4.1.2',source:'OOP Using Java, Module IV, 4.1.2',
core:`4.1.2 shows a complete program implementing an interface. Interface <code>I1</code> declares a constant <code>x = 10</code> (public, static and final, even though only <code>final</code> is written) and an abstract method <code>display()</code>. Class <code>TestClass implements I1</code> writes <code>public void display()</code> printing "Welcome". In <code>main</code>, an object is created, <code>display()</code> is called, and <code>x</code> is printed directly because the class inherits the interface constant. Output: <b>Welcome</b> then <b>10</b>. Note: the method in the class must be <b>public</b>, because interface methods are public and you cannot reduce visibility. (The book's printed code is missing the line <code>class TestClass implements I1</code> and has a stray "er"; the version here is corrected.)`,
terms:[['implements','class accepts the interface contract'],['Interface constant','field that is public static final by default'],['Override','give a body to the inherited abstract method'],['Weaker access','making a public method non-public: not allowed']],
analogy:{title:'a printed form with a fixed field',
 story:`<p>An exam form (interface) has a <b>pre-printed</b> college code 10 that nobody can change, and a blank box "Write your name". Every student (class) who fills the form must write in the blank box. The printed code is the <b>constant x</b>; the blank box is the <b>abstract method display()</b>; filling it in is <b>implementing</b> it.</p>`,
 map:[['Printed college code 10','final int x = 10'],['Blank box to fill','void display();'],['Student filling the box','TestClass writing display()'],['Reading the printed code','System.out.println(x)']],
 limit:'a form may be left partly blank; a concrete class must fill every method.'},
watch:{sim:'trace',intro:'Run the corrected book program line by line.',code:['interface I1 {','    final int x = 10;      // public static final','    void display();        // public abstract','}','class TestClass implements I1 {','    public void display() { System.out.println("Welcome"); }','    public static void main(String[] args) {','        TestClass i = new TestClass();','        i.display();','        System.out.println(x);','    }','}'],
 steps:[{line:1,note:'x is a constant shared by everyone who implements I1.'},
  {line:2,note:'display() has no body here.'},
  {line:4,note:'TestClass accepts the contract.'},
  {line:5,note:'It supplies the body, marked public.'},
  {line:7,vars:{i:{ref:'T'}},heap:{T:{cls:'TestClass',f:{}}},note:'Create the object.'},
  {line:8,vars:{i:{ref:'T'}},heap:{T:{cls:'TestClass',f:{}}},out:'Welcome',note:'Calls TestClass\'s display().'},
  {line:9,vars:{i:{ref:'T'}},heap:{T:{cls:'TestClass',f:{}}},out:'Welcome\n10',note:'x is inherited from I1 and printed.'}]},
tryit:{sim:'model',intro:'Change one thing in the program and see what the compiler says.',
 inputs:[{id:'c',label:'Change',type:'select',options:['No change','Remove "public" from display() in the class','Add x = 20; inside main','Print I1.x instead of x','Delete the display() method from the class'],value:0}],
 compute:v=>{const r=[['Welcome\n10','Runs','The original program.'],
  ['error: display() in TestClass cannot implement display() in I1; attempting to assign weaker access privileges; was public','Error','Interface methods are public, so the class version must be public too.'],
  ['error: cannot assign a value to final variable x','Error','Interface fields are final constants.'],
  ['Welcome\n10','Runs','x is static, so it can also be reached through the interface name.'],
  ['error: TestClass is not abstract and does not override abstract method display() in I1','Error','Every abstract method must be implemented.']][v.c];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[1],'']],note:'<b>Why:</b> '+r[2]};}},
example:{title:'two classes, same interface constant',
 html:`<pre class="code">interface Rate { double GST = 0.18; double price(); }
class Pen implements Rate  { public double price(){ return 10 + 10*GST; } }
class Book implements Rate { public double price(){ return 200 + 200*GST; } }
public class Bill {
    public static void main(String[] a){
        System.out.println(new Pen().price());
        System.out.println(new Book().price());
        System.out.println(Rate.GST);
    }
}</pre>
<pre class="out">11.8
236.0
0.18</pre>`},
compare:{title:'method in the interface vs method in the class',intro:'Same method name, two places.',
 items:[{label:'In interface I1',html:'<pre class="code">void display()<mark class="d">;</mark></pre>',effect:'no body; automatically public abstract.'},
  {label:'In TestClass',html:'<pre class="code"><mark class="d">public</mark> void display() <mark class="d">{ System.out.println("Welcome"); }</mark></pre>',effect:'has a body and must be written as public.'}],
 rule:'Interface declares; class defines, and keeps it public.'},
quiz:[{q:'Output of the 4.1.2 program?',options:['Welcome then 10','10 then Welcome','Welcome only','Compile error'],answer:0,explain:'display() runs first, then x prints.',miss:{1:'Order of calls.',2:'x is printed too.',3:'The corrected program compiles.'},hint:'Order of lines in main.'},
 {q:'Why must display() in TestClass be public?',options:['Interface methods are public; you cannot weaken access','main is public','Because x is final','It need not be'],answer:0,explain:'Weaker access is an error.',miss:{1:'Unrelated.',2:'Unrelated.',3:'Removing public causes an error.'},hint:'Visibility.'},
 {q:'Can main change x to 20?',options:['Yes','No, x is final','Only inside the interface','Only if static'],answer:1,explain:'Constants cannot be reassigned.',miss:{0:'It is final.',2:'Still final.',3:'It is already static.'},hint:'final.'}],
exam:[{q:'Q. Write a program to implement an interface in Java.',marks:'5 marks',a:`<pre class="code">interface I1 {
    final int x = 10;
    void display();
}
class TestClass implements I1 {
    public void display() {
        System.out.println("Welcome");
    }
    public static void main(String[] args) {
        TestClass i = new TestClass();
        i.display();
        System.out.println(x);
    }
}</pre><p><b>Output:</b> Welcome / 10</p><p><b>Explanation:</b> I1 has a constant x (public static final) and an abstract method display(). TestClass implements I1 and gives a public body to display(). In main we create an object, call display() and print x, which is inherited from the interface.</p>`}]});

L({id:'java:4.1.3',source:'OOP Using Java, Module IV, 4.1.3',
core:`4.1.3: the <b>name of an interface can be used as the type of a reference variable</b>. Such a variable can refer <b>only</b> to objects of classes that implement that interface. Example from the book: Java has the interface <code>Runnable</code> and the class <code>Thread</code> implements it, so <code>Runnable r; r = new Thread();</code> is legal. The compiler allows an assignment to an interface-type variable only if it can be sure the object implements the interface. A <b>cast</b> to the interface type is allowed because the cast promises it; if the compiler cannot prove the real class, it adds a check that runs at <b>execution time</b>, and if the object does not implement the interface a <b>ClassCastException</b> is thrown.`,
terms:[['Reference variable','variable that holds the address of an object'],['Runnable','built-in interface with run()'],['Cast','(Type) value: tells the compiler to treat a value as another type'],['ClassCastException','runtime error when a cast is not valid'],['Compile time vs run time','checked by javac vs checked while the program runs']],
analogy:{title:'a "licensed drivers only" parking slot',
 story:`<p>A parking slot marked <b>"Licensed drivers only"</b> (interface type) accepts anyone who holds a licence (implements the interface). The guard at the gate (compiler) lets you in if your card clearly shows a licence. If you just <b>claim</b> to have one (a cast), the guard waves you in but a checker inside (the runtime) verifies it, and if you lied you are thrown out (<b>ClassCastException</b>).</p>`,
 map:[['Slot type "licensed drivers"','Runnable r'],['Person with a licence','object of a class that implements Runnable'],['Gate guard','compiler'],['"Trust me, I have one"','cast (Runnable) obj'],['Checker inside','runtime check'],['Thrown out','ClassCastException']],
 limit:'in Java the check is automatic and exact; there is no partial entry.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Using an interface name as the type of a reference variable.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Interface as a variable type'},
  {id:'ri',kind:'box',x:220,y:150,w:240,h:60,text:'interface Runnable',size:16,s:.9,fill:'#e6eef6'},
  {id:'th',kind:'box',x:220,y:300,w:240,h:60,text:'class Thread',size:16,s:.9,fill:'#eaf2e6'},
  {id:'im',kind:'flow',from:'th',to:'ri',art:'dot',n:1,period:1.2,arc:0},
  {id:'imt',kind:'text',x:300,y:225,size:13,text:'implements'},
  {id:'c1',kind:'text',x:660,y:150,size:20,text:'Runnable r;',o:0},
  {id:'c2',kind:'text',x:660,y:210,size:20,text:'r = new Thread();',o:0},
  {id:'ok',art:'check',x:850,y:210,s:.6,o:0},
  {id:'ob',kind:'box',x:660,y:320,w:200,h:60,text:'Thread object',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'rf',kind:'flow',x0:600,y0:160,x1:640,y1:300,art:'dot',n:2,period:1.2,arc:0,o:0},
  {id:'cs',kind:'text',x:660,y:150,size:18,text:'r = (Runnable) someObject;',o:0},
  {id:'ck',kind:'box',x:660,y:260,w:320,h:66,text:'check at run time',sub:'does it really implement Runnable?',o:0,s:.6,fill:'#fff6dc'},
  {id:'ce',kind:'text',x:660,y:360,size:15,text:'no → ClassCastException',o:0}
 ],
 steps:[
  {cap:'Java has the interface <b>Runnable</b>, and the class <b>Thread</b> implements it.',
   to:{ri:{hl:1,d:.2},th:{hl:1,d:.6}}},
  {cap:'So <b>Runnable r = new Thread();</b> is legal. An interface-type variable can refer only to objects whose class <b>implements</b> that interface.',
   to:{ri:{hl:0},th:{hl:0},c1:{o:1,d:.2},c2:{o:1,d:.7},ok:{o:1,d:1.2},ob:{o:1,s:1,d:1.4},rf:{o:1,d:1.6}}},
  {cap:'A <b>cast</b> to the interface type is allowed. If the compiler cannot be sure, it adds a <b>run-time check</b>. If the object does not implement it, a <b>ClassCastException</b> is thrown.',
   to:{c1:{o:0},c2:{o:0},ok:{o:0},ob:{o:0},rf:{o:0},cs:{o:1,d:.2},ck:{o:1,s:1,d:.7},ce:{o:1,d:1.4}}}
 ]},
tryit:{sim:'model',intro:'Pick what is assigned to <code>Runnable r</code>.',
 inputs:[{id:'a',label:'Assignment',type:'select',options:['r = new Thread();','r = new MyTask();  (MyTask implements Runnable)','Object o = new Thread(); r = o;','Object o = new Thread(); r = (Runnable) o;','Object o = "hi"; r = (Runnable) o;'],value:0}],
 compute:v=>{const r=[['OK','Compiles and runs','Thread implements Runnable.'],
  ['OK','Compiles and runs','Any class that implements Runnable is accepted.'],
  ['error: incompatible types: Object cannot be converted to Runnable','Compile error','The compiler cannot be sure an Object is Runnable; a cast is needed.'],
  ['OK','Compiles; runtime check passes','The cast promises it; at run time the object really is a Thread.'],
  ['Exception in thread "main" java.lang.ClassCastException: class java.lang.String cannot be cast to class java.lang.Runnable','Compiles; fails at run time','The cast is checked at run time and String is not Runnable.']][v.a];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['When',r[1],'']],note:'<b>Why:</b> '+r[2]};}},
example:{title:'an interface-type variable calling run()',
 html:`<pre class="code">class MyTask implements Runnable {
    public void run() { System.out.println("Task running"); }
}
public class RefDemo {
    public static void main(String[] args) {
        Runnable r = new MyTask();     // interface reference
        r.run();
        Object o = "text";
        try {
            Runnable bad = (Runnable) o;   // compiles, fails at run time
        } catch (ClassCastException e) {
            System.out.println("Not Runnable");
        }
    }
}</pre>
<pre class="out">Task running
Not Runnable</pre>`},
compare:{title:'assignment without cast vs with cast',intro:'Same object, two ways of putting it in a Runnable variable.',
 items:[{label:'No cast',html:'<pre class="code">Object o = new Thread();\nRunnable r = <mark class="d">o</mark>;</pre>',effect:'compile error: compiler cannot be sure.'},
  {label:'With cast',html:'<pre class="code">Object o = new Thread();\nRunnable r = <mark class="d">(Runnable) o</mark>;</pre>',effect:'compiles; checked at run time; ClassCastException if wrong.'}],
 rule:'Compiler sure → allowed. Not sure → cast, and Java checks at run time.'},
quiz:[{q:'A variable of type Runnable can refer to:',options:['Any object','Only objects of classes that implement Runnable','Only Thread objects','Nothing; interfaces have no variables'],answer:1,explain:'Book rule.',miss:{0:'Too broad.',2:'Any implementer, not only Thread.',3:'Interface-type variables are allowed.'},hint:'Implementing classes.'},
 {q:'An invalid cast to an interface type causes:',options:['Compile error always','ClassCastException at run time','NullPointerException','Nothing'],answer:1,explain:'The cast is verified when the program runs.',miss:{0:'The cast compiles.',2:'Different exception.',3:'It is checked.'},hint:'Runtime.'},
 {q:'Is <code>Runnable r = new Thread();</code> valid?',options:['Yes, Thread implements Runnable','No, cannot use new with Runnable','Only with a cast','Only inside main'],answer:0,explain:'Book example.',miss:{1:'new is used on Thread, not Runnable.',2:'Not needed.',3:'Not related.'},hint:'Thread implements Runnable.'}],
exam:[{q:'Q. Explain reference variables of interface type.',marks:'3-4 marks',a:`<p>The name of an interface can be used as the type of a reference variable. Such a variable can refer only to objects of classes that implement that interface. Example: Thread implements Runnable, so <code>Runnable r; r = new Thread();</code> is valid.</p><p>The compiler allows the assignment only if it is sure the object implements the interface. If we use a cast like <code>(Runnable) obj</code>, the compiler adds a check at run time; if the object does not implement the interface, a <b>ClassCastException</b> is thrown.</p>`}]});

L({id:'java:4.1.4',source:'OOP Using Java, Module IV, 4.1.4',
core:`4.1.4: an interface can <b>extend</b> another interface using the keyword <b>extends</b>. The child interface has its own members <b>plus</b> all members of the parent. A class that implements the child interface must give code for methods of <b>both</b> child and parent, otherwise it must be declared <b>abstract</b>. Book rules: an interface can extend another interface; an interface cannot implement an interface or a class. Uses: (1) keep constants in one interface and methods in another (<code>interface Abc extends XYZ</code> gets x and y); (2) one interface can extend several interfaces: <code>interface MNO extends ABC, XYZ</code>. Program: ParentInterface (parentMethod), ChildInterface extends ParentInterface (childMethod), ImplementingClass implements ChildInterface and writes both. Output: <b>Welcome to Java!!</b> / <b>Interface extend!</b>. <i>Note:</i> one bullet in the book says "an interface cannot extend multiple interfaces", but its own example <code>MNO extends ABC, XYZ</code> and real Java allow it. Interfaces <b>can</b> extend many interfaces; classes can extend only one class.`,
terms:[['extends (interface)','child interface inherits parent\'s members'],['Child interface','interface that extends another'],['Multiple extension','interface I extends A, B'],['abstract class','may leave inherited methods unimplemented']],
analogy:{title:'job description with an add-on',
 story:`<p>A "Driver" job description says: <b>drive</b>. A "Delivery Driver" description <b>extends</b> it: drive <b>and</b> deliver parcels. Anyone hired as a Delivery Driver must do both duties. In Java, ChildInterface extends ParentInterface; ImplementingClass must write both methods.</p>`,
 map:[['Driver description','ParentInterface'],['Delivery Driver description','ChildInterface extends ParentInterface'],['Person hired','ImplementingClass'],['Both duties','parentMethod() and childMethod()']],
 limit:'a job description can be partly ignored in practice; Java\'s compiler checks every method.'},
watch:{sim:'trace',intro:'The book program (spaces restored).',code:['interface ParentInterface { void parentMethod(); }','interface ChildInterface extends ParentInterface { void childMethod(); }','class ImplementingClass implements ChildInterface {','    public void childMethod()  { System.out.println("Welcome to Java!!"); }','    public void parentMethod() { System.out.println("Interface extend!"); }','}','ImplementingClass obj = new ImplementingClass();','obj.childMethod();','obj.parentMethod();'],
 steps:[{line:0,note:'Parent declares parentMethod().'},
  {line:1,note:'Child adds childMethod() and inherits parentMethod().'},
  {line:2,note:'The class implements the child, so it owes BOTH methods.'},
  {line:3,note:'Body for the child\'s method.'},
  {line:4,note:'Body for the inherited parent method.'},
  {line:6,vars:{obj:{ref:'O'}},heap:{O:{cls:'ImplementingClass',f:{}}},note:'Create the object.'},
  {line:7,vars:{obj:{ref:'O'}},heap:{O:{cls:'ImplementingClass',f:{}}},out:'Welcome to Java!!'},
  {line:8,vars:{obj:{ref:'O'}},heap:{O:{cls:'ImplementingClass',f:{}}},out:'Welcome to Java!!\nInterface extend!',note:'Both contracts fulfilled.'}]},
tryit:{sim:'model',intro:'Change the declarations and see if they compile.',
 inputs:[{id:'c',label:'Declaration',type:'select',options:['interface Child extends Parent','interface MNO extends ABC, XYZ','interface Child implements Parent','class Impl implements Child, writes only childMethod()','abstract class Impl implements Child, writes only childMethod()','class C extends A, B (two classes)'],value:0}],
 compute:v=>{const r=[['Compiles','An interface extends another with extends.'],
  ['Compiles','An interface may extend several interfaces (the book\'s own example).'],
  ['Error: \'{\' expected','An interface can never "implement"; it only extends.'],
  ['Error: Impl is not abstract and does not override parentMethod()','The class owes the parent\'s methods too.'],
  ['Compiles','An abstract class may leave methods to its subclasses.'],
  ['Error: \'{\' expected','A class can extend only one class.']][v.c];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('Error')?'Error':'Compiles','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'constants in one interface, methods in another (book form 1)',
 html:`<pre class="code">interface XYZ { int x = 10; int y = 20; }
interface Abc extends XYZ { void show(); }
class Demo implements Abc {
    public void show() { System.out.println(x + y); }
    public static void main(String[] a) { new Demo().show(); }
}</pre>
<pre class="out">30</pre><p>Abc carries x and y from XYZ, so Demo can use them.</p>`},
compare:{title:'class extends vs interface extends',intro:'Same keyword, different limits.',
 items:[{label:'Class',html:'<pre class="code">class C extends <mark class="d">A</mark> { }</pre>',effect:'exactly one parent class.'},
  {label:'Interface',html:'<pre class="code">interface MNO extends <mark class="d">ABC, XYZ</mark> { }</pre>',effect:'many parent interfaces allowed.'},
  {label:'Class with interfaces',html:'<pre class="code">class C extends A <mark class="d">implements I1, I2</mark> { }</pre>',effect:'one class plus many interfaces.'}],
 rule:'Class to class: extends one. Interface to interface: extends many. Class to interface: implements.'},
quiz:[{q:'Keyword used when one interface inherits another:',options:['implements','extends','inherits','super'],answer:1,explain:'interface B extends A.',miss:{0:'Classes implement interfaces.',2:'Not a Java keyword.',3:'Not for this.'},hint:'Same as classes.'},
 {q:'A class implementing ChildInterface must write:',options:['Only childMethod()','Only parentMethod()','Both, or be abstract','Neither'],answer:2,explain:'Child includes parent\'s members.',miss:{0:'Parent methods are inherited.',1:'Child method too.',3:'No.'},hint:'Both.'},
 {q:'Is <code>interface MNO extends ABC, XYZ</code> valid?',options:['Yes','No, only one parent','Only if ABC is a class','Only with implements'],answer:0,explain:'Interfaces may extend many interfaces (the book\'s bullet saying otherwise is wrong).',miss:{1:'That rule is for classes.',2:'Interfaces cannot extend classes.',3:'Interfaces never implement.'},hint:'Book\'s own example.'},
 {q:'Output of ExtendingAnInterface?',options:['Interface extend! / Welcome to Java!!','Welcome to Java!! / Interface extend!','Welcome to Java!! only','Error'],answer:1,explain:'childMethod() is called first.',miss:{0:'Check call order.',2:'Both are called.',3:'It compiles.'},hint:'Order in main.'}],
exam:[{q:'Q. How can one interface extend another? Explain with a program.',marks:'5 marks',a:`<p>An interface can inherit another interface using <b>extends</b>. The child interface has its own members and all members of the parent. A class implementing the child must define methods of both, otherwise it must be abstract. An interface can extend more than one interface (e.g. <code>interface MNO extends ABC, XYZ</code>), but it cannot implement an interface or a class.</p>
<pre class="code">interface ParentInterface { void parentMethod(); }
interface ChildInterface extends ParentInterface { void childMethod(); }
class ImplementingClass implements ChildInterface {
    public void childMethod()  { System.out.println("Welcome to Java!!"); }
    public void parentMethod() { System.out.println("Interface extend!"); }
}
public class ExtendingAnInterface {
    public static void main(String[] args) {
        ImplementingClass obj = new ImplementingClass();
        obj.childMethod();
        obj.parentMethod();
    }
}</pre><p><b>Output:</b> Welcome to Java!! / Interface extend!</p>`}]});
L({id:'java:4.2.1',source:'OOP Using Java, Module IV, 4.2 and 4.2.1',
core:`4.2: interfaces define methods that implementing classes must provide: a contract saying <i>what</i> methods a class has, not <i>how</i> they run. 4.2.1 lists the types of methods in an interface: (1) <b>Abstract methods</b> (the only kind before <b>Java 8</b>): only the signature, no body; the implementing class writes the body. (2) <b>Default methods</b> (Java 8 and later): declared with <code>default</code> and <b>have a body</b>, giving a ready-made implementation. They keep <b>backward compatibility</b>: a new method can be added to an old interface without breaking classes that already implement it. (The next subtopics also cover <b>static</b> methods, 4.2.3.)`,
terms:[['Abstract method','signature only, ends with ;'],['Default method','interface method with a body, keyword default'],['Backward compatibility','old code keeps working after a change'],['Java 8','version that added default and static interface methods']],
analogy:{title:'a phone charger standard',
 story:`<p>A charging standard (interface) says <b>"must accept power"</b> (abstract: each phone does it its own way). Later the standard adds <b>"fast charge"</b>. If every old phone had to be rebuilt, people would be angry, so the standard ships a <b>default fast-charge behaviour</b> that old phones get automatically. New phones can still override it.</p>`,
 map:[['"Must accept power"','abstract method'],['Default fast-charge behaviour','default method with body'],['Old phones still work','backward compatibility'],['New phone with its own fast charge','class overriding the default']],
 limit:'a real standard cannot push behaviour into old devices; Java can because the default body lives in the interface.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Abstract and default methods in an interface, and why default methods were added.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Methods in an interface'},
  {id:'it',kind:'frame',x:480,y:200,w:560,h:200},
  {id:'itt',kind:'text',x:480,y:120,size:18,text:'interface Vehicle'},
  {id:'am',kind:'text',x:480,y:180,size:18,text:'void drive();   // abstract: no body',o:0},
  {id:'dm',kind:'text',x:480,y:240,size:18,text:'default void horn() { … }   // Java 8+',o:0},
  {id:'c1',kind:'box',x:250,y:400,w:220,h:66,text:'Car',sub:'writes drive()',o:0,s:.6,fill:'#eaf2e6'},
  {id:'c2',kind:'box',x:710,y:400,w:220,h:66,text:'Bike',sub:'writes drive()',o:0,s:.6,fill:'#e6eef6'},
  {id:'k1',kind:'flow',from:'c1',to:'it',art:'dot',n:1,period:1.3,o:0},
  {id:'k2',kind:'flow',from:'c2',to:'it',art:'dot',n:1,period:1.3,o:0},
  {id:'ok',kind:'text',x:480,y:480,size:15,text:'horn() added later: Car and Bike still compile (backward compatible)',o:0}
 ],
 steps:[
  {cap:'An interface is a <b>contract</b>: what methods a class has, not how they run. <b>Abstract methods</b> have only a signature; the implementing class writes the body.',
   to:{am:{o:1,d:.3},c1:{o:1,s:1,d:.8},c2:{o:1,s:1,d:1},k1:{o:1,d:1.2},k2:{o:1,d:1.3}}},
  {cap:'<b>Default methods</b> (Java 8+) use the <b>default</b> keyword and have a body, so every class gets a ready-made version.',
   to:{dm:{o:1,d:.3,hl:1}}},
  {cap:'Why? <b>Backward compatibility</b>: a new method can be added to an old interface without breaking classes that already implement it.',
   to:{ok:{o:1,d:.3},c1:{hl:1,d:.8},c2:{hl:1,d:.8}}}
 ]},
tryit:{sim:'model',intro:'An old interface gets a new method. What happens to an old class?',
 inputs:[{id:'k',label:'New method added as',type:'select',options:['abstract: void print();','default: default void print(){ System.out.println("Shape"); }'],value:0},{id:'o',label:'Old class overrides print()?',type:'select',options:['No','Yes'],value:0}],
 compute:v=>{let res,why;if(v.k===0&&v.o===0){res='error: Circle is not abstract and does not override abstract method print()';why='Adding an abstract method breaks every existing class. This is the problem Java 8 solved.';}
  else if(v.k===0){res='Compiles';why='The class had to be edited to add print().';}
  else if(v.o===0){res='Compiles; new Circle().print() prints "Shape"';why='The default body is used. Old classes keep working: backward compatibility.';}
  else{res='Compiles; the class\'s own print() runs';why='A class may override a default method.';}
  return{svg:'<pre class="out">'+res+'</pre>',outs:[['Result',res.startsWith('error')?'Error':'OK','']],note:'<b>Why:</b> '+why};}},
example:{title:'both kinds in one interface',
 html:`<pre class="code">interface Greeter {
    void greet(String name);                       // abstract
    default void bye() { System.out.println("Bye"); } // default
}
class Hindi implements Greeter {
    public void greet(String n) { System.out.println("Namaste " + n); }
}
public class G {
    public static void main(String[] a) {
        Greeter g = new Hindi();
        g.greet("Sangam");
        g.bye();
    }
}</pre><pre class="out">Namaste Sangam
Bye</pre>`},
compare:{title:'abstract vs default interface method',intro:'Same interface, one word and a body differ.',
 items:[{label:'Abstract',html:'<pre class="code">void area()<mark class="d">;</mark></pre>',effect:'no body; every class must implement it.'},
  {label:'Default',html:'<pre class="code"><mark class="d">default</mark> void describe() <mark class="d">{ ... }</mark></pre>',effect:'has a body; classes inherit it and may override.'}],
 rule:'Must each class decide? abstract. Sensible common behaviour? default.'},
quiz:[{q:'Before Java 8, interface methods could only be:',options:['abstract','default','static','private'],answer:0,explain:'Only signatures.',miss:{1:'Added in Java 8.',2:'Added in Java 8.',3:'Not then.'},hint:'No body.'},
 {q:'Main reason default methods were added:',options:['Backward compatibility','Faster code','Security','To replace classes'],answer:0,explain:'Add methods without breaking old classes.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Old classes.'},
 {q:'A default method:',options:['Has no body','Has a body','Cannot be overridden','Must be static'],answer:1,explain:'Default = with implementation.',miss:{0:'That is abstract.',2:'It can be.',3:'No.'},hint:'Body.'}],
exam:[{q:'Q. What types of methods can an interface have?',marks:'3 marks',a:'<p>(1) <b>Abstract methods</b>: only the signature, no body; the implementing class must write the body. Before Java 8 interfaces had only these. (2) <b>Default methods</b> (Java 8+): declared with <code>default</code> and have a body; they give a default implementation and keep backward compatibility when new methods are added. (3) <b>Static methods</b> (Java 8+): have a body and are called with the interface name.</p>'}]});

L({id:'java:4.2.2',source:'OOP Using Java, Module IV, 4.2.2',
core:`4.2.2: before Java 8, adding a method to an interface meant every implementing class had to be changed. Java 8 introduced <b>default methods</b>: interface methods with a body, written with <code>default</code>, so classes need not change. They give <b>backward compatibility</b> (old interfaces could support lambda-based features) and are also called <b>defender methods</b> or <b>virtual extension methods</b>. Example: TestInterface has abstract <code>square(int x)</code> and <code>default void show()</code>; TestClass implements square; <code>b.square(8); b.show();</code> prints <b>64</b> then <b>Checking Default Method</b> (the book prints them in the wrong order). <b>Default methods and multiple inheritance:</b> if a class implements two interfaces that both have a default method with the same signature, the class <b>must override</b> it, and can call a particular one with <code>InterfaceName.super.show()</code>. (Book's second example uses mismatched names; corrected here: output "Default Interface Method 1" then "Default Interface Method 2".)`,
terms:[['default method','interface method with a body'],['Defender method','another name for default method'],['Virtual extension method','another name for default method'],['X.super.m()','call interface X\'s default version of m()'],['Diamond conflict','two parents offering the same method']],
analogy:{title:'two family recipes',
 story:`<p>Your mother's family and your father's family each have a <b>default</b> recipe for dal. If you inherit only one, you use it. If you inherit <b>both</b>, Java will not guess; you must write your own recipe, and inside it you may say "first do Mum's way" (<code>Mum.super.dal()</code>) "then Dad's" (<code>Dad.super.dal()</code>).</p>`,
 map:[['A family recipe','default method'],['Inheriting both families','implements I1, I2'],['Writing your own recipe','overriding show()'],['"Do Mum\'s way"','I1.super.show()']],
 limit:'in cooking you could just pick one silently; Java forces you to override.'},
watch:{sim:'trace',intro:'The corrected book programs.',code:['interface TestInterface { void square(int x); default void show(){ System.out.println("Checking Default Method"); } }','class TestClass implements TestInterface { public void square(int x){ System.out.println(x*x); } }','TestClass b = new TestClass(); b.square(8); b.show();','interface I1 { default void show(){ System.out.println("Default Interface Method 1"); } }','interface I2 { default void show(){ System.out.println("Default Interface Method 2"); } }','class Both implements I1, I2 { public void show(){ I1.super.show(); I2.super.show(); } }','new Both().show();'],
 steps:[{line:0,note:'square is abstract, show is default.'},
  {line:1,note:'TestClass writes only square().'},
  {line:2,vars:{b:{ref:'B'}},heap:{B:{cls:'TestClass',f:{}}},out:'64\nChecking Default Method',note:'square(8) first, then the inherited default show(). The book lists these the other way round.'},
  {line:3,note:'Two interfaces with the same default method.'},
  {line:5,note:'Without this override: compile error "inherits unrelated defaults". The override picks both explicitly.'},
  {line:6,out:'64\nChecking Default Method\nDefault Interface Method 1\nDefault Interface Method 2',note:'X.super.show() calls a chosen interface\'s default.'}]},
tryit:{sim:'model',intro:'Class C implements I1 and I2, both with default show().',
 inputs:[{id:'o',label:'Inside class C',type:'select',options:['No show() written','show(){ I1.super.show(); }','show(){ I2.super.show(); I1.super.show(); }','show(){ System.out.println("Own"); }'],value:0}],
 compute:v=>{const r=[['error: types I1 and I2 are incompatible; class C inherits unrelated defaults for show()','Java will not choose between two equal defaults.'],
  ['Default Interface Method 1','Only I1\'s version is called.'],
  ['Default Interface Method 2\nDefault Interface Method 1','Order follows your calls.'],
  ['Own','A full override ignores both defaults.']][v.o];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('error')?'Error':'Runs','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'adding a method to an old interface safely',
 html:`<pre class="code">interface Printer {
    void print(String s);
    default void printTwice(String s) { print(s); print(s); }   // added later
}
class Console implements Printer {          // old class, unchanged
    public void print(String s) { System.out.println(s); }
}
public class P { public static void main(String[] a){ new Console().printTwice("Hi"); } }</pre>
<pre class="out">Hi
Hi</pre>`},
compare:{title:'one default vs two clashing defaults',intro:'Same method name; count the parents.',
 items:[{label:'One interface',html:'<pre class="code">class A implements <mark class="d">I1</mark> { }</pre>',effect:'inherits I1\'s show(); nothing to write.'},
  {label:'Two interfaces',html:'<pre class="code">class A implements <mark class="d">I1, I2</mark> {\n  public void show(){ I1.super.show(); }\n}</pre>',effect:'must override show(); can call one with X.super.show().'}],
 rule:'Two equal defaults → override, choose with InterfaceName.super.method().'},
quiz:[{q:'Correct output of b.square(8); b.show(); ?',options:['Checking Default Method / 64','64 / Checking Default Method','64 only','Error'],answer:1,explain:'Calls run in order; the book prints them reversed.',miss:{0:'Look at call order.',2:'show() runs too.',3:'It compiles.'},hint:'Order.'},
 {q:'Other names for default methods:',options:['Defender / virtual extension methods','Static methods','Abstract methods','Final methods'],answer:0,explain:'Book.',miss:{1:'Different.',2:'Opposite.',3:'No.'},hint:'Defender.'},
 {q:'To call I1\'s default show() from an overriding method:',options:['super.show()','I1.show()','I1.super.show()','this.I1.show()'],answer:2,explain:'Interface name, then super.',miss:{0:'That calls the superclass.',1:'Only for static.',3:'Not valid.'},hint:'X.super.'}],
exam:[{q:'Q. What are default methods in an interface? Explain with an example.',marks:'5 marks',a:`<p>Default methods were introduced in Java 8. They are interface methods with a body, declared with the keyword <b>default</b>. Before Java 8 every new interface method had to be implemented in all classes; default methods let us add methods without changing those classes (backward compatibility). They are also called defender or virtual extension methods.</p>
<pre class="code">interface TestInterface {
    void square(int x);
    default void show() { System.out.println("Checking Default Method"); }
}
class TestClass implements TestInterface {
    public void square(int x) { System.out.println(x*x); }
    public static void main(String args[]) {
        TestClass b = new TestClass();
        b.square(8);
        b.show();
    }
}</pre><p><b>Output:</b> 64 / Checking Default Method</p>
<p><b>Multiple inheritance:</b> if two interfaces have the same default method, the class must override it and may call one using <code>InterfaceName.super.show()</code>.</p>`}]});

L({id:'java:4.2.3',source:'OOP Using Java, Module IV, 4.2.3',
core:`4.2.3: <b>static methods in an interface</b> are declared with <code>static</code> and have a <b>complete body</b>. Because they are static, they <b>cannot be overridden</b> in implementing classes. They belong to the interface only, so they are called with the <b>interface name</b>: <code>NewInterface.hello()</code>. Example: NewInterface has <code>static void hello()</code> printing "Welcome to Java" and abstract <code>overrideMethod(String)</code>; InterfaceDemo implements it. Output: <b>Welcome to Java</b> / <b>Override Method</b>. (Book corrections: the call must be <code>interfaceDemo.overrideMethod(...)</code> on the object, not on the class name, because it is an instance method; the book's string also misspells "Mathod".)`,
terms:[['static interface method','has a body; called as InterfaceName.method()'],['Cannot be overridden','implementing classes do not inherit it'],['@Override','annotation: compiler checks you really override'],['Instance method','needs an object to call']],
analogy:{title:'the help desk of a building',
 story:`<p>A building (interface) has a <b>help desk</b> in the lobby (static method). Tenants (classes) do not get a copy in their flats; anyone who needs help goes to "Building A help desk" by name. Each tenant still decorates their own flat (abstract methods they implement).</p>`,
 map:[['Help desk in lobby','static method in interface'],['"Go to Building A help desk"','NewInterface.hello()'],['Tenant cannot replace it','cannot be overridden'],['Own flat decoration','overrideMethod() in the class']],
 limit:'a tenant could set up a desk with the same name in their flat; in Java that is just a separate method, not an override.'},
watch:{sim:'trace',intro:'The corrected book program.',code:['interface NewInterface {','    static void hello() { System.out.println("Welcome to Java"); }','    void overrideMethod(String str);','}','public class InterfaceDemo implements NewInterface {','    public static void main(String[] args) {','        InterfaceDemo interfaceDemo = new InterfaceDemo();','        NewInterface.hello();','        interfaceDemo.overrideMethod("Override Method");','    }','    @Override public void overrideMethod(String str) { System.out.println(str); }','}'],
 steps:[{line:1,note:'Static: full body, belongs to the interface.'},
  {line:2,note:'Abstract: class must write it.'},
  {line:6,vars:{interfaceDemo:{ref:'D'}},heap:{D:{cls:'InterfaceDemo',f:{}}},note:'Create an object.'},
  {line:7,vars:{interfaceDemo:{ref:'D'}},heap:{D:{cls:'InterfaceDemo',f:{}}},out:'Welcome to Java',note:'Called with the interface name.'},
  {line:8,vars:{interfaceDemo:{ref:'D'}},heap:{D:{cls:'InterfaceDemo',f:{}}},out:'Welcome to Java\nOverride Method',note:'Instance method: called on the object (book wrote the class name, which does not compile).'}]},
tryit:{sim:'model',intro:'Try different ways to call the static method hello().',
 inputs:[{id:'c',label:'Call',type:'select',options:['NewInterface.hello();','hello();  (inside InterfaceDemo)','interfaceDemo.hello();','InterfaceDemo.hello();'],value:0}],
 compute:v=>{const r=[['Welcome to Java','Correct: interface name.'],
  ['error: cannot find symbol hello()','Static interface methods are not inherited by the class.'],
  ['error: illegal static interface method call','Not through an object.'],
  ['error: cannot find symbol','Not through the implementing class name either.']][v.c];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('error')?'Error':'Runs','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'a static helper in an interface',
 html:`<pre class="code">interface MathUtil {
    static int square(int x) { return x * x; }
}
public class M {
    public static void main(String[] a) {
        System.out.println(MathUtil.square(7));
    }
}</pre><pre class="out">49</pre>`},
compare:{title:'default vs static interface method',intro:'Both have bodies (Java 8+).',
 items:[{label:'default',html:'<pre class="code"><mark class="d">default</mark> void show(){...}\nobj.show();</pre>',effect:'inherited by classes; can be overridden; called on an object.'},
  {label:'static',html:'<pre class="code"><mark class="d">static</mark> void hello(){...}\n<mark class="d">NewInterface</mark>.hello();</pre>',effect:'not inherited; cannot be overridden; called with interface name.'}],
 rule:'Per-object behaviour → default. Utility for the interface → static.'},
quiz:[{q:'How do you call a static method hello() of interface NewInterface?',options:['NewInterface.hello()','obj.hello()','super.hello()','hello() from any class'],answer:0,explain:'Interface name.',miss:{1:'Not through objects.',2:'No.',3:'Not inherited.'},hint:'Name.'},
 {q:'Can a class override a static interface method?',options:['Yes','No','Only if abstract','Only with @Override'],answer:1,explain:'It belongs to the interface only.',miss:{0:'No.',2:'No.',3:'@Override would cause an error.'},hint:'Static.'},
 {q:'Output of the corrected program?',options:['Welcome to Java / Override Method','Override Method / Welcome to Java','Welcome to Java only','Error'],answer:0,explain:'hello() first.',miss:{1:'Order.',2:'Both print.',3:'Corrected version compiles.'},hint:'Order of calls.'}],
exam:[{q:'Q. Explain static methods in interfaces with an example.',marks:'4 marks',a:`<p>Static methods in an interface are declared with the keyword <b>static</b> and contain a complete body. They belong only to the interface, so they cannot be overridden in implementing classes and are called using the interface name.</p>
<pre class="code">interface NewInterface {
    static void hello() { System.out.println("Welcome to Java"); }
    void overrideMethod(String str);
}
public class InterfaceDemo implements NewInterface {
    public static void main(String[] args) {
        InterfaceDemo d = new InterfaceDemo();
        NewInterface.hello();
        d.overrideMethod("Override Method");
    }
    public void overrideMethod(String str) { System.out.println(str); }
}</pre><p><b>Output:</b> Welcome to Java / Override Method</p>`}]});

L({id:'java:4.2.4',source:'OOP Using Java, Module IV, 4.2.4',
core:`4.2.4: an interface can be used to share <b>constants</b> among many classes. Declare an interface containing only initialised variables; any class that <b>implements</b> it can use those names directly as <b>final</b> constants (similar to a header file of #define constants in C/C++). If the interface has no methods, the class does not really implement anything; it just brings the constants into scope. Book program: interface SharedConstants (NO=0, YES=1, MAYBE=2, LATER=3, SOON=4, NEVER=5); class Question uses <code>Random</code> and <code>nextDouble()</code> (0.0 to 1.0) to return NO 30%, YES 30%, LATER 15%, SOON 13%, NEVER 2%; class AskMe prints the word with a <code>switch</code>. Output is random, e.g. Later / Soon / No / Yes. (Book corrections: <code>new Random()</code> not <code>new R()</code>; class and interface names must match: Question/SharedConstants.)`,
terms:[['Shared constant','interface field, public static final'],['Random','java.util class for pseudorandom numbers'],['nextDouble()','returns a double from 0.0 up to (not including) 1.0'],['Pseudorandom','looks random but comes from a formula']],
analogy:{title:'a school code sheet',
 story:`<p>A school prints one <b>code sheet</b>: 0 = Absent, 1 = Present, 2 = Late. Every teacher (class) who "signs up" to the sheet can write P or A codes without redefining them. The sheet has no tasks, only meanings: an interface with only constants.</p>`,
 map:[['Code sheet','interface SharedConstants'],['0 = NO, 1 = YES ...','int NO = 0; int YES = 1;'],['Teacher using the sheet','class implements SharedConstants'],['Cannot change the codes','constants are final']],
 limit:'a real sheet can be reprinted; constants are fixed at compile time.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Sharing constants through an interface: the book\'s AskMe program.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Shared constants'},
  {id:'sc',kind:'box',x:480,y:130,w:620,h:66,text:'interface SharedConstants',sub:'NO=0 · YES=1 · MAYBE=2 · LATER=3 · SOON=4 · NEVER=5',s:.9,fill:'#e6eef6'},
  {id:'q',kind:'box',x:250,y:290,w:240,h:60,text:'class Question',size:16,o:0,s:.6,fill:'#eaf2e6'},
  {id:'a',kind:'box',x:710,y:290,w:240,h:60,text:'class AskMe',size:16,o:0,s:.6,fill:'#fff6dc'},
  {id:'k1',kind:'flow',from:'q',to:'sc',art:'dot',n:1,period:1.3,o:0},
  {id:'k2',kind:'flow',from:'a',to:'sc',art:'dot',n:1,period:1.3,o:0},
  {id:'nm',kind:'text',x:480,y:390,size:15,text:'implements → use YES, NO … directly (like #define in C)',o:0},
  {id:'rn',kind:'meter',x:480,y:230,w:600,v:0,label:'a = (int)(100 * R.nextDouble())',text:'',color:'#2f6fb0',o:0},
  {id:'b1',kind:'box',x:150,y:340,w:150,h:58,text:'NO',sub:'0–29: 30%',o:0,s:.6,fill:'#f8e3dc'},
  {id:'b2',kind:'box',x:320,y:340,w:150,h:58,text:'YES',sub:'30–59: 30%',o:0,s:.6,fill:'#eaf2e6'},
  {id:'b3',kind:'box',x:490,y:340,w:150,h:58,text:'LATER',sub:'60–74: 15%',o:0,s:.6,fill:'#fff6dc'},
  {id:'b4',kind:'box',x:660,y:340,w:150,h:58,text:'SOON',sub:'75–97: 23%',o:0,s:.6,fill:'#e6eef6'},
  {id:'b5',kind:'box',x:830,y:340,w:150,h:58,text:'NEVER',sub:'98–99: 2%',o:0,s:.6,fill:'#f8e3dc'},
  {id:'nt',kind:'text',x:480,y:470,size:13,text:'MAYBE is never returned · book says SOON 13%, but 75–97 is 23 numbers',o:0},
  {id:'out',kind:'text',x:480,y:420,size:16,text:'prints: Later',o:0}
 ],
 steps:[
  {cap:'An interface holding only <b>initialised variables</b> shares constants. Any class that implements it can use the names directly, like a C header of #define constants.',
   to:{q:{o:1,s:1,d:.3},a:{o:1,s:1,d:.6},k1:{o:1,d:.9},k2:{o:1,d:1},nm:{o:1,d:1.5}}},
  {cap:'In the book program, <b>Question</b> picks a random number a from 0 to 99 using <b>Random.nextDouble()</b>.',
   to:{title:{text:'How Question.ask() works'},q:{o:0},a:{o:0},k1:{o:0},k2:{o:0},nm:{o:0},rn:{o:1,d:.2,v:.66,m:2,text:'a = 66'}}},
  {cap:'An if-else ladder maps a to a constant: NO 30%, YES 30%, LATER 15%, SOON 23%, NEVER 2%. Here a = 66, so the answer is <b>LATER</b>, and AskMe prints it.',
   to:{b1:{o:1,s:1,d:.2},b2:{o:1,s:1,d:.4},b3:{o:1,s:1,d:.6,hl:1},b4:{o:1,s:1,d:.8},b5:{o:1,s:1,d:1},out:{o:1,d:1.6},nt:{o:1,d:2}}}
 ]},
tryit:{sim:'model',intro:'Change how the constant is used.',
 inputs:[{id:'c',label:'Inside AskMe (implements SharedConstants)',type:'select',options:['case YES: ...','case SharedConstants.YES: ...','YES = 7;','case YES: ... in a class that does NOT implement it'],value:0}],
 compute:v=>{const r=[['Compiles','Implementing brings the names into scope.'],['Compiles','The interface name also works (constants are static).'],['error: cannot assign a value to final variable YES','Interface fields are final.'],['error: cannot find symbol YES','Without implements, write SharedConstants.YES.']][v.c];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('error')?'Error':'Compiles','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'corrected book program',
 html:`<pre class="code">import java.util.Random;
interface SharedConstants { int NO=0, YES=1, MAYBE=2, LATER=3, SOON=4, NEVER=5; }
class Question implements SharedConstants {
    Random R = new Random();
    int ask() {
        int a = (int) (100 * R.nextDouble());
        if (a < 30) return NO;
        else if (a < 60) return YES;
        else if (a < 75) return LATER;
        else if (a < 98) return SOON;
        else return NEVER;
    }
}
class AskMe implements SharedConstants {
    static void answer(int result) {
        switch (result) {
            case NO: System.out.println("No"); break;
            case YES: System.out.println("Yes"); break;
            case MAYBE: System.out.println("Maybe"); break;
            case LATER: System.out.println("Later"); break;
            case SOON: System.out.println("Soon"); break;
            case NEVER: System.out.println("Never"); break;
        }
    }
    public static void main(String args[]) {
        Question q = new Question();
        answer(q.ask()); answer(q.ask()); answer(q.ask()); answer(q.ask());
    }
}</pre><pre class="out">Later
Soon
No
Yes        (different every run)</pre>`},
compare:{title:'constant through implements vs through the name',intro:'Two ways to reach YES.',
 items:[{label:'implements',html:'<pre class="code">class AskMe <mark class="d">implements SharedConstants</mark> {\n  ... case <mark class="d">YES</mark>: ...\n}</pre>',effect:'short names; class "is" a SharedConstants.'},
  {label:'Qualified name',html:'<pre class="code">class AskMe {\n  ... case <mark class="d">SharedConstants.YES</mark>: ...\n}</pre>',effect:'no implements needed; longer names.'}],
 rule:'Constants are public static final, so both work.'},
quiz:[{q:'Variables in an interface are:',options:['public static final constants','instance variables','private','changeable by implementing classes'],answer:0,explain:'Shared constants.',miss:{1:'No.',2:'No.',3:'They are final.'},hint:'Constants.'},
 {q:'R.nextDouble() returns:',options:['an int 0-100','a double from 0.0 to below 1.0','a boolean','a long'],answer:1,explain:'Then the program multiplies by 100.',miss:{0:'The program converts it.',2:'No.',3:'No.'},hint:'Double.'},
 {q:'Why is the output different each run?',options:['Random numbers','Compile error','Constants change','Threads'],answer:0,explain:'Pseudorandom values.',miss:{1:'No.',2:'They are final.',3:'No.'},hint:'Random class.'}],
exam:[{q:'Q. How are constants shared using interfaces?',marks:'3-4 marks',a:'<p>We can declare an interface that only contains variables initialised to values, for example <code>interface SharedConstants { int NO = 0; int YES = 1; }</code>. These are automatically public, static and final. Any class that implements this interface can use NO and YES directly as constants, like #define constants in C. If the interface has no methods, the class does not implement anything; it only imports the constants. Example: classes Question and AskMe both implement SharedConstants and use the constants in if-else and switch statements.</p>'}]});
L({id:'java:4.3.1',source:'OOP Using Java, Module IV, 4.3 and 4.3.1',
core:`4.3: <b>multithreading</b> lets one process run several <b>threads</b> at the same time. Threads run independently but <b>share the same memory</b>, so the CPU is used well; e.g. one thread handles user input while another works in the background (web servers, games, operating systems). 4.3.1: each part of a program that runs concurrently is a <b>thread</b>; threads are <b>light-weight processes</b> inside a process. We prefer multithreading to multiprocessing because threads share a common memory area (saves memory) and <b>context switching</b> between threads is cheaper. Two kinds of multitasking: <b>process-based</b> (two or more programs run together, e.g. the Java compiler and a text editor; the program is the smallest unit the scheduler dispatches; handles the "big picture") and <b>thread-based</b> (one program does two or more tasks at once, e.g. a text editor formatting text while printing; the thread is the smallest unit; handles the details). Processes are <b>heavyweight</b>: separate address spaces, costly inter-process communication and context switching. Threads are <b>lightweight</b>: same address space, cheap communication and switching. Java programs use process-based multitasking environments, but process-based multitasking is <b>not under Java's control</b>; multithreading is.`,
terms:[['Thread','smallest unit of dispatchable code; light-weight process'],['Process','a program in execution with its own address space'],['Context switch','CPU moving from one task to another'],['Address space','memory region a process owns'],['Inter-process communication','processes exchanging data: expensive']],
analogy:{title:'a restaurant kitchen',
 story:`<p>Two separate restaurants on one street are <b>processes</b>: each has its own kitchen, fridge and staff; sending food between them is slow. Inside one restaurant, several <b>cooks</b> share one kitchen and one fridge: these are <b>threads</b>. One cook fries while another chops; passing a bowl across the counter is quick (cheap communication), and the head chef can switch attention between cooks easily (cheap context switch).</p>`,
 map:[['Separate restaurants','processes (process-based multitasking)'],['Cooks in one kitchen','threads (thread-based multitasking)'],['Shared fridge','shared memory / address space'],['Sending food across the street','inter-process communication'],['Passing a bowl','inter-thread communication']],
 limit:'cooks can bump into each other; threads can also clash over shared data, which needs synchronization (4.3.2, 4.3.7).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Threads vs processes, and the two kinds of multitasking.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Threads: light-weight processes'},
  {id:'pr',kind:'frame',x:480,y:260,w:620,h:260},
  {id:'prt',kind:'text',x:480,y:150,size:16,text:'one process (shared memory)'},
  {id:'mem',kind:'box',x:480,y:330,w:480,h:56,text:'shared memory',size:15,s:.9,fill:'#fff6dc'},
  {id:'t1',art:'person',x:320,y:230,s:.7,label:'thread: user input',ly:64},
  {id:'t2',art:'person',x:640,y:230,s:.7,o:0,label:'thread: background work',ly:64},
  {id:'m1',kind:'flow',from:'t1',to:'mem',art:'dot',n:2,period:1.4,o:0},
  {id:'m2',kind:'flow',from:'t2',to:'mem',art:'dot',n:2,period:1.4,o:0},
  {id:'pb',kind:'box',x:265,y:220,w:400,h:110,text:'Process-based',sub:'two programs: compiler + text editor',o:0,s:.6,fill:'#e6eef6'},
  {id:'tb',kind:'box',x:695,y:220,w:400,h:110,text:'Thread-based',sub:'one program: format text + print',o:0,s:.6,fill:'#eaf2e6'},
  {id:'p2',kind:'text',x:265,y:320,size:14,text:'heavyweight · own address space · costly switch',o:0},
  {id:'t3',kind:'text',x:695,y:320,size:14,text:'lightweight · same address space · cheap switch',o:0},
  {id:'jc',kind:'text',x:480,y:420,size:15,text:'Java controls multithreading, not process-based multitasking',o:0}
 ],
 steps:[
  {cap:'A <b>thread</b> is a part of a program that runs at the same time as other parts: a light-weight process inside one process.',
   to:{t1:{hl:1,d:.2},m1:{o:1,d:.5}}},
  {cap:'Threads <b>share the same memory</b>, which saves memory, and switching between threads is cheap. One thread can handle input while another works in the background.',
   to:{t1:{hl:0},t2:{o:1,d:.2},m2:{o:1,d:.5},mem:{hl:1,d:.8}}},
  {cap:'Two kinds of multitasking: <b>process-based</b> (two programs at once) and <b>thread-based</b> (one program doing two tasks). Processes are heavyweight; threads are lightweight.',
   to:{title:{text:'Two kinds of multitasking'},pr:{o:0},prt:{o:0},mem:{o:0,hl:0},t1:{o:0},t2:{o:0},m1:{o:0},m2:{o:0},pb:{o:1,s:1,d:.2},tb:{o:1,s:1,d:.6},p2:{o:1,d:1},t3:{o:1,d:1.3},jc:{o:1,d:1.9}}}
 ]},
tryit:{sim:'model',intro:'Compare the cost of running tasks as processes or threads (illustrative numbers).',
 inputs:[{id:'n',label:'Number of tasks',min:1,max:10,step:1,value:4},{id:'m',label:'Run them as',type:'select',options:['separate processes','threads in one process'],value:0}],
 compute:v=>{const proc=v.m===0;const mem=proc?v.n*50:50+v.n*1;const sw=proc?'high':'low';
  return{svg:SIMS.bars([{label:'Memory used (MB)',value:mem,text:mem+' MB',color:proc?'bad':'good'}],{max:500}),outs:[['Memory',String(mem)+' MB',''],['Context-switch cost',sw,''],['Communication',proc?'expensive (IPC)':'cheap (shared memory)','']],
   note:proc?'Each process needs its own address space (here 50 MB each).':'Threads share one address space; each extra thread only needs a small stack.'};}},
example:{title:'two threads in one program',
 html:`<pre class="code">public class TwoTasks {
    public static void main(String[] args) {
        Thread t = new Thread(() -> System.out.println("Background task"));
        t.start();                                   // second thread
        System.out.println("Main task");             // main thread
    }
}</pre><pre class="out">Main task
Background task     (order may vary)</pre>`},
compare:{title:'process-based vs thread-based multitasking',intro:'The book\'s comparison.',
 items:[{label:'Process-based',html:'<p>Unit: <mark class="d">program</mark><br>Memory: <mark class="d">separate</mark><br>Weight: heavyweight<br>Example: compiler + editor</p>',effect:'big picture; costly switching and communication; not controlled by Java.'},
  {label:'Thread-based',html:'<p>Unit: <mark class="d">thread</mark><br>Memory: <mark class="d">shared</mark><br>Weight: lightweight<br>Example: editor formats while printing</p>',effect:'details; cheap switching and communication; controlled by Java.'}],
 rule:'Many programs → processes. Many tasks in one program → threads.'},
quiz:[{q:'Threads are called:',options:['heavyweight processes','light-weight processes','programs','packages'],answer:1,explain:'They share memory.',miss:{0:'That describes processes.',2:'No.',3:'No.'},hint:'Light.'},
 {q:'In process-based multitasking the smallest unit is:',options:['a thread','a program','a method','an object'],answer:1,explain:'Book.',miss:{0:'That is thread-based.',2:'No.',3:'No.'},hint:'Whole program.'},
 {q:'Why prefer threads to processes?',options:['Shared memory and cheaper context switching','They are safer','They need more memory','Java cannot make processes'],answer:0,explain:'Book reason.',miss:{1:'Sharing can be risky.',2:'Less.',3:'Not the reason.'},hint:'Memory.'},
 {q:'A text editor formatting text while printing is:',options:['process-based','thread-based','neither','single-tasking'],answer:1,explain:'One program, two tasks.',miss:{0:'One program only.',2:'No.',3:'No.'},hint:'Same program.'}],
exam:[{q:'Q. What is multithreading?',marks:'2 marks',a:'<p>Multithreading is a Java feature that allows two or more parts of a program (threads) to run at the same time for maximum use of the CPU. Threads are light-weight processes inside a process; they share the same memory, so they save memory and context switching is faster.</p>'},
 {q:'Q. Differentiate process-based and thread-based multitasking.',marks:'5 marks',a:`<table><tr><th>Process-based</th><th>Thread-based</th></tr><tr><td>Runs two or more programs at the same time</td><td>One program does two or more tasks at the same time</td></tr><tr><td>Smallest unit is a program</td><td>Smallest unit is a thread</td></tr><tr><td>Heavyweight, separate address space</td><td>Lightweight, shared address space</td></tr><tr><td>Inter-process communication and context switching are expensive</td><td>Inter-thread communication and switching are cheap</td></tr><tr><td>Example: compiler and text editor together</td><td>Example: editor formatting text while printing</td></tr><tr><td>Not under Java's control</td><td>Controlled by Java</td></tr></table>`}]});

L({id:'java:4.3.2',source:'OOP Using Java, Module IV, 4.3.2',
core:`4.3.2: a <b>thread</b> is a "thread of control/execution": statements executed one after another. Every Java program has at least one thread, the <b>main thread</b>, created by the JVM to run <code>main()</code>; GUI programs also have a GUI thread. Java provides the <b>Thread class</b> (extends Object, implements <b>Runnable</b>). <b>Single-threaded</b> systems use an <b>event loop with polling</b>: one thread loops checking an event queue; while a handler runs the rest waits, and if it blocks the <b>whole program stops</b>. In Java, when one thread blocks, <b>only that thread pauses</b>. Thread <b>states</b>: running, ready, suspended, resumed, blocked, terminated (cannot restart). <b>Messaging</b>: threads communicate through predefined methods every object has. <b>Priorities</b>: integers deciding <b>context switches</b>: a thread gives up control voluntarily (yield, sleep, blocking I/O) or is <b>preempted</b> by a higher-priority thread (<b>preemptive multitasking</b>); equal priorities are time-sliced round-robin on Windows. <b>Synchronization</b> uses a <b>monitor</b> (C.A.R. Hoare): a box holding one thread at a time; every object has an implicit monitor entered by calling a <b>synchronized</b> method. <b>Main thread</b>: parent of child threads, often finishes last; get it with <code>Thread.currentThread()</code>; <code>setName()</code>, <code>sleep(ms)</code> (may throw InterruptedException). Printing it shows [name, priority, group]: <b>Thread[main,5,main]</b>. (Book corrections: the method is <code>currentThread()</code>, and the default priority is <b>5</b>, not 7.)`,
terms:[['Main thread','thread the JVM starts to run main()'],['Event loop with polling','one thread repeatedly checking a queue'],['Preemptive multitasking','higher-priority thread takes the CPU'],['Monitor','lock that lets one thread at a time into synchronized code'],['currentThread()','static method returning the running thread'],['sleep(ms)','pause the current thread']],
analogy:{title:'one cashier vs several cashiers',
 story:`<p>A shop with <b>one cashier</b> who keeps asking "next?" (event loop with polling): if one customer's card fails and they wait for the bank, the whole queue stops. A shop with <b>several cashiers</b> (threads): one waits for the bank, the others keep serving. The <b>manager</b> (priority) can pull a cashier to a VIP customer (preemption). The <b>single trial room</b> with a lock (monitor) lets only one person in at a time.</p>`,
 map:[['Single cashier asking "next?"','event loop with polling'],['Card waiting for bank','thread blocked on I/O'],['Other cashiers keep working','other threads continue'],['Manager reassigning','priority / preemption'],['Trial room lock','monitor / synchronized']],
 limit:'cashiers have separate tills; threads share memory, which is why the lock matters.'},
watch:{sim:'trace',intro:'The corrected main-thread program.',code:['Thread td = Thread.currentThread();','System.out.println("Current thread: " + td);','td.setName("My Thread");','System.out.println("After name change: " + td);','for (int n = 7; n > 0; n--) {','    System.out.println(n);','    Thread.sleep(1000);   // inside try / catch InterruptedException','}'],
 steps:[{line:0,vars:{td:{ref:'M'}},heap:{M:{cls:'Thread',f:{name:'"main"',priority:5,group:'"main"'}}},note:'Reference to the running (main) thread.'},
  {line:1,vars:{td:{ref:'M'}},heap:{M:{cls:'Thread',f:{name:'"main"',priority:5,group:'"main"'}}},out:'Current thread: Thread[main,5,main]',note:'[name, priority, group]. Default priority is 5. (Java 21+ prints Thread[#1,main,5,main].)'},
  {line:2,vars:{td:{ref:'M'}},heap:{M:{cls:'Thread',f:{name:'"My Thread"',priority:5,group:'"main"'}}},note:'Rename the thread.'},
  {line:3,vars:{td:{ref:'M'}},heap:{M:{cls:'Thread',f:{name:'"My Thread"',priority:5,group:'"main"'}}},out:'Current thread: Thread[main,5,main]\nAfter name change: Thread[My Thread,5,main]'},
  {line:5,vars:{td:{ref:'M'},n:7},heap:{M:{cls:'Thread',f:{name:'"My Thread"',priority:5,group:'"main"'}}},out:'Current thread: Thread[main,5,main]\nAfter name change: Thread[My Thread,5,main]\n7'},
  {line:6,vars:{td:{ref:'M'},n:7},heap:{M:{cls:'Thread',f:{name:'"My Thread"',priority:5,group:'"main"'}}},note:'Pause 1000 ms. Another thread could interrupt: InterruptedException.'},
  {line:5,vars:{td:{ref:'M'},n:1},heap:{M:{cls:'Thread',f:{name:'"My Thread"',priority:5,group:'"main"'}}},out:'Current thread: Thread[main,5,main]\nAfter name change: Thread[My Thread,5,main]\n7\n6\n5\n4\n3\n2\n1',note:'Counts down one per second.'}]},
tryit:{sim:'model',intro:'Two threads want the CPU. Who runs?',
 inputs:[{id:'a',label:'Priority of thread A (running)',min:1,max:10,step:1,value:5},{id:'b',label:'Priority of thread B (becomes ready)',min:1,max:10,step:1,value:8},{id:'y',label:'Thread A',type:'select',options:['keeps computing','calls sleep() / yield() / waits for I/O'],value:0}],
 compute:v=>{let who,why;if(v.y===1){who=v.b>=1?'B':'A';why='A gives up control voluntarily; the highest-priority ready thread (B) gets the CPU.';}
  else if(v.b>v.a){who='B';why='B has higher priority, so it preempts A: preemptive multitasking.';}
  else if(v.b===v.a){who='A and B take turns';why='Equal priority: time-sliced round-robin on Windows; on some systems they must yield voluntarily.';}
  else{who='A';why='B has lower priority and A does not give up the CPU.';}
  return{svg:SIMS.bars([{label:'Thread A',value:v.a,text:'priority '+v.a,color:who.startsWith('A')?'good':'#ccc'},{label:'Thread B',value:v.b,text:'priority '+v.b,color:who==='B'||who.includes('B')?'good':'#ccc'}],{max:10}),outs:[['Runs next',who,'']],note:'<b>Why:</b> '+why+' Priority does not make a thread faster; it only decides context switches.'};}},
example:{title:'a synchronized method uses the object\'s monitor',
 html:`<pre class="code">class Counter {
    int c = 0;
    synchronized void inc() { c++; }   // one thread at a time
}
public class Mon {
    public static void main(String[] a) throws Exception {
        Counter k = new Counter();
        Thread t1 = new Thread(() -> { for (int i=0;i<1000;i++) k.inc(); });
        Thread t2 = new Thread(() -> { for (int i=0;i<1000;i++) k.inc(); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println(k.c);
    }
}</pre><pre class="out">2000</pre>`},
compare:{title:'single-threaded event loop vs Java multithreading',intro:'What happens when one task blocks.',
 items:[{label:'Event loop',html:'<p>One thread polls a queue.<br>A handler waits for network data:<br><mark class="d">whole program stops</mark></p>',effect:'CPU time wasted; one part can hog the system.'},
  {label:'Multithreaded',html:'<p>Each task has a thread.<br>One thread waits for network data:<br><mark class="d">only that thread pauses</mark></p>',effect:'idle time used by other threads; no polling loop.'}],
 rule:'Blocking in Java pauses one thread, not the program.'},
quiz:[{q:'Which method gives a reference to the running thread?',options:['Thread.currentThread()','Thread.main()','Thread.CurrentThreadDemo()','this.thread()'],answer:0,explain:'Static method of Thread (the book misprints it).',miss:{1:'No.',2:'Book misprint.',3:'No.'},hint:'current.'},
 {q:'Default priority of the main thread:',options:['1','5','7','10'],answer:1,explain:'NORM_PRIORITY = 5 (the book\'s 7 is wrong).',miss:{0:'MIN.',2:'Book misprint.',3:'MAX.'},hint:'Middle.'},
 {q:'A monitor lets:',options:['only one thread at a time inside','all threads in','threads skip sleep','threads restart after termination'],answer:0,explain:'Hoare\'s monitor.',miss:{1:'Opposite.',2:'No.',3:'Never.'},hint:'Small box.'},
 {q:'When a higher-priority thread takes the CPU from a running one, it is:',options:['preemptive multitasking','polling','round-robin','synchronization'],answer:0,explain:'Preemption.',miss:{1:'No.',2:'That is for equal priorities.',3:'No.'},hint:'Pre-empt.'},
 {q:'Can a terminated thread be started again?',options:['Yes','No','Only main','Only with resume()'],answer:1,explain:'Book: once terminated, cannot restart.',miss:{0:'No.',2:'No.',3:'No.'},hint:'Ended.'}],
exam:[{q:'Q. What is the main thread? Why is it important?',marks:'3 marks',a:'<p>When a Java program starts, the JVM creates one thread immediately to run main(); this is the main thread. It is important because (1) other child threads are created from it, and (2) it is often the last thread to finish because it does shutdown work. We get a reference to it with <code>Thread.currentThread()</code>; printing it shows Thread[main,5,main] (name, priority, group).</p>'},
 {q:'Q. Explain thread priorities, messaging and synchronization in Java.',marks:'6 marks',a:'<p><b>Priorities:</b> each thread has an integer priority that decides when a context switch happens. A thread may give up control by yielding, sleeping or blocking on I/O; then the highest-priority ready thread runs. A higher-priority thread can preempt a lower one (preemptive multitasking). Equal priorities are time-sliced round-robin on Windows.</p><p><b>Messaging:</b> Java threads communicate through predefined methods that all objects have; a thread can enter a synchronized method and wait until another thread notifies it.</p><p><b>Synchronization:</b> to stop two threads using shared data at the same time, Java uses a monitor (C.A.R. Hoare): only one thread can be inside it. Every object has an implicit monitor, entered when a synchronized method is called; other threads must wait until it exits.</p>'}]});
L({id:'java:4.3.3',source:'OOP Using Java, Module IV, 4.3.3',
core:`4.3.3: a thread is always in one of these states: (1) <b>New</b>: just created, code not yet run. (2) <b>Active / Runnable</b>: after <code>start()</code>; it may be running or ready to run; the <b>thread scheduler</b> gives each thread a time slice, then it gives up the CPU to another. (3) <b>Blocked / Waiting</b>: temporarily inactive, uses no CPU cycles. Blocked example: thread X wants the printer while thread Y is using it. Waiting example: main calls <code>join()</code> and waits for child threads to finish; when they finish it becomes active again. (4) <b>Timed Waiting</b>: waiting for a fixed time only, to avoid <b>starvation</b> (waiting forever); e.g. <code>sleep()</code>; after the time it continues where it left off. (5) <b>Terminated</b>: finished normally, or ended by an abnormal event like an unhandled exception; uses no CPU. <code>getState()</code> returns NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING or TERMINATED. Book program output: thread1 NEW, RUNNABLE; thread02 NEW, RUNNABLE, TIMED_WAITING; thread1 WAITING (while it calls join on thread02); thread02 TERMINATED. (The book's code mixes the names thread01/thread1; one name is used here.)`,
terms:[['NEW','created, start() not called'],['RUNNABLE','running or ready to run'],['BLOCKED','waiting to get a lock held by another thread'],['WAITING','waiting with no time limit, e.g. join()'],['TIMED_WAITING','waiting for a set time, e.g. sleep(ms)'],['TERMINATED','run() finished or an exception ended it'],['Starvation','a thread waiting forever']],
analogy:{title:'a patient in a hospital',
 story:`<p>A patient is <b>registered</b> (New), then <b>in the queue or with the doctor</b> (Runnable). If the X-ray room is busy, they wait outside (<b>Blocked</b>). If the doctor says "wait until your reports come" they wait with no fixed time (<b>Waiting</b>, like join). If told "come back in 30 minutes", that is <b>Timed Waiting</b> (sleep). Once <b>discharged</b>, they cannot be re-admitted with the same slip (Terminated).</p>`,
 map:[['Registered','NEW'],['In queue / with doctor','RUNNABLE'],['X-ray room busy','BLOCKED'],['Waiting for reports','WAITING (join)'],['Come back in 30 min','TIMED_WAITING (sleep)'],['Discharged','TERMINATED']],
 limit:'a patient can be re-admitted; a terminated thread can never be started again.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The five states of a thread and how it moves between them.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Thread life cycle'},
  {id:'n',kind:'box',x:130,y:200,w:170,h:60,text:'New',sub:'created',s:.9,fill:'#e6eef6'},
  {id:'r',kind:'box',x:420,y:200,w:200,h:60,text:'Runnable',sub:'running / ready',s:.9,fill:'#eaf2e6'},
  {id:'b',kind:'box',x:300,y:380,w:200,h:60,text:'Blocked / Waiting',sub:'no CPU',s:.9,fill:'#fff6dc'},
  {id:'tw',kind:'box',x:560,y:380,w:200,h:60,text:'Timed Waiting',sub:'sleep(ms)',s:.9,fill:'#f8e3dc'},
  {id:'t',kind:'box',x:800,y:200,w:190,h:60,text:'Terminated',sub:'done / exception',s:.9,fill:'#efe6d4'},
  {id:'tk',art:'dot',x:130,y:150,s:1.4},
  {id:'st',kind:'text',x:270,y:170,size:14,text:'start()',o:0},
  {id:'ex',kind:'text',x:480,y:470,size:14,text:'X waits for the printer Y is using · main calls join() and waits',o:0},
  {id:'gs',kind:'text',x:480,y:300,size:15,text:'getState() → NEW · RUNNABLE · BLOCKED · WAITING · TIMED_WAITING · TERMINATED',o:0}
 ],
 steps:[
  {cap:'<b>New</b>: the thread object is created, but its code has not run yet.',
   to:{n:{hl:1,d:.2}}},
  {cap:'<b>Runnable</b>: after <b>start()</b>, it is running or ready. The scheduler gives each thread a time slice, then hands the CPU to another.',
   to:{n:{hl:0},st:{o:1,d:.2},tk:{x:420,y:150,m:1.2,d:.3},r:{hl:1,d:1.4}}},
  {cap:'<b>Blocked / Waiting</b>: temporarily inactive, using no CPU, e.g. waiting for a printer, or main waiting in <b>join()</b> for children to finish.',
   to:{r:{hl:0},tk:{x:300,y:330,m:1.2,d:.2},b:{hl:1,d:1.3},ex:{o:1,d:1.5}}},
  {cap:'<b>Timed Waiting</b>: waits for a fixed time only, like <b>sleep()</b>, to avoid waiting forever. Then it continues where it left off.',
   to:{b:{hl:0},ex:{o:0},tk:{x:560,y:330,m:1.2,d:.2},tw:{hl:1,d:1.3}}},
  {cap:'<b>Terminated</b>: finished normally or ended by an unhandled exception. <b>getState()</b> reports the current state.',
   to:{tw:{hl:0},tk:{x:800,y:150,m:1.4,d:.2},t:{hl:1,d:1.5},gs:{o:1,d:1.8}}}
 ]},
tryit:{sim:'model',intro:'Pick what happens to a thread and read getState().',
 inputs:[{id:'e',label:'Event',type:'select',options:['Thread t = new Thread(task);','t.start();','t calls Thread.sleep(2000)','t calls other.join()','t wants a synchronized method another thread is inside','run() returns','t.start() called again after it ended'],value:0}],
 compute:v=>{const r=[['NEW','Created only.'],['RUNNABLE','Ready or running; scheduler decides.'],['TIMED_WAITING','Waits for a fixed time.'],['WAITING','Waits until other finishes, no time limit.'],['BLOCKED','Waits for the lock (monitor).'],['TERMINATED','Done; uses no CPU.'],['IllegalThreadStateException','A terminated thread cannot be started again.']][v.e];
  return{svg:'<pre class="out">t.getState() → '+r[0]+'</pre>',outs:[['State',r[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'printing states (simplified from the book)',
 html:`<pre class="code">public class States {
    public static void main(String[] a) throws Exception {
        Thread t = new Thread(() -> {
            try { Thread.sleep(500); } catch (InterruptedException e) {}
        });
        System.out.println(t.getState());   // NEW
        t.start();
        System.out.println(t.getState());   // RUNNABLE
        Thread.sleep(100);
        System.out.println(t.getState());   // TIMED_WAITING (sleeping)
        t.join();                           // main WAITS here
        System.out.println(t.getState());   // TERMINATED
    }
}</pre><pre class="out">NEW
RUNNABLE
TIMED_WAITING
TERMINATED</pre>`},
compare:{title:'Waiting vs Timed Waiting',intro:'Both pause the thread; one has a clock.',
 items:[{label:'Waiting',html:'<pre class="code">other.<mark class="d">join()</mark>;</pre>',effect:'waits until the other thread finishes; no time limit.'},
  {label:'Timed Waiting',html:'<pre class="code">Thread.<mark class="d">sleep(1500)</mark>;</pre>',effect:'waits a fixed time then continues; avoids starvation.'}],
 rule:'No clock → WAITING. With a time → TIMED_WAITING.'},
quiz:[{q:'State right after new Thread(r):',options:['NEW','RUNNABLE','WAITING','TERMINATED'],answer:0,explain:'start() not yet called.',miss:{1:'Needs start().',2:'No.',3:'No.'},hint:'Just created.'},
 {q:'sleep(1000) puts a thread in:',options:['BLOCKED','WAITING','TIMED_WAITING','NEW'],answer:2,explain:'Fixed time.',miss:{0:'That is for locks.',1:'No time limit there.',3:'No.'},hint:'Time.'},
 {q:'Main calls child.join(). Main is:',options:['WAITING','TIMED_WAITING','TERMINATED','NEW'],answer:0,explain:'Waits for the child with no limit.',miss:{1:'join() without time is WAITING.',2:'No.',3:'No.'},hint:'Book example.'},
 {q:'Why does timed waiting exist?',options:['To avoid starvation','To speed up threads','To restart threads','To change priority'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Forever.'}],
exam:[{q:'Q. Explain the life cycle of a thread.',marks:'6 marks',a:`<p>A thread is always in one of five states:</p><p><b>1. New:</b> the thread object is created but start() is not called; its code has not run.</p><p><b>2. Runnable (Active):</b> after start(), the thread is ready to run or running. The thread scheduler gives each thread a time slice.</p><p><b>3. Blocked / Waiting:</b> the thread is temporarily inactive and uses no CPU, e.g. waiting for a printer used by another thread (blocked), or main waiting for children after join() (waiting).</p><p><b>4. Timed Waiting:</b> the thread waits only for a fixed time, e.g. sleep(), to avoid starvation; after the time it continues.</p><p><b>5. Terminated:</b> the thread finishes its code or ends due to an error such as an unhandled exception. It uses no CPU and cannot be restarted.</p><p>(Draw: New → Runnable ⇄ Blocked/Waiting, Runnable ⇄ Timed Waiting, Runnable → Terminated.)</p>`}]});

L({id:'java:4.3.4',source:'OOP Using Java, Module IV, 4.3.4',
core:`4.3.4: a thread is created by making an object of type <b>Thread</b>. Two ways: (1) <b>implement the Runnable interface</b>; (2) <b>extend the Thread class</b>. <b>Runnable</b> needs only one method, <code>public void run()</code>, which holds the thread's code; run() can call methods, use classes and declare variables like main; the thread ends when run() returns. Then create a Thread with <code>Thread(Runnable threadObj, String name)</code>: threadObj is the object whose run() will execute, name is the thread's name. The thread does not start until <b>start()</b> is called; start() calls run() in the new thread. Book program: NewThread's constructor does <code>td = new Thread(this, "Demo Thread"); td.start();</code> (passing <code>this</code> means run this object's run()). Child prints 5..1 sleeping 700 ms; main prints 5..1 sleeping 1500 ms; both share the CPU, so lines interleave. (Book corrections: <code>new Thread(...)</code> not <code>new Threaddemo(...)</code>; the exact order depends on the sleep times, see the timeline.)`,
terms:[['Runnable','interface with one method run()'],['run()','entry point of the new thread'],['start()','creates the new thread and calls run() in it'],['Thread(Runnable, String)','constructor: task object + thread name'],['this','the current object, passed as the task']],
analogy:{title:'hiring a helper with a task card',
 story:`<p>You write a <b>task card</b> (a class with run()). You hire a <b>helper</b> (new Thread) and hand them the card plus a name badge ("Demo Thread"). Nothing happens until you say <b>"Go!"</b> (start()). Then the helper follows the card while you carry on with your own work. If you read the card aloud yourself (calling run() directly), no helper is used.</p>`,
 map:[['Task card','class implementing Runnable, its run()'],['Helper','Thread object'],['Name badge','"Demo Thread"'],['"Go!"','start()'],['Reading the card yourself','calling run() directly: same thread']],
 limit:'a helper might ask you questions; threads just run their code.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Creating a thread by implementing Runnable, and how two threads share the CPU.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Two ways to create a thread'},
  {id:'w1',kind:'box',x:265,y:180,w:380,h:80,text:'1 implement Runnable',sub:'write public void run()',o:0,s:.6,fill:'#e6eef6'},
  {id:'w2',kind:'box',x:695,y:180,w:380,h:80,text:'2 extend Thread',sub:'override run()',o:0,s:.6,fill:'#eaf2e6'},
  {id:'c1',kind:'text',x:480,y:300,size:18,text:'td = new Thread(this, "Demo Thread");',o:0},
  {id:'c2',kind:'text',x:480,y:350,size:18,text:'td.start();   // calls run() in a new thread',o:0},
  {id:'ne',kind:'text',x:480,y:410,size:14,text:'this = run this object\'s run() · thread ends when run() returns',o:0},
  {id:'la',kind:'text',x:120,y:200,size:15,text:'child',o:0},
  {id:'lb',kind:'text',x:120,y:330,size:15,text:'main',o:0},
  {id:'ax',kind:'line',pts:[[170,420],[900,420]],v:0,color:'#b8ae9c',width:3,o:0},
  {id:'axt',kind:'text',x:840,y:445,size:13,text:'time (ms)',o:0},
  {id:'a5',kind:'box',x:200,y:200,w:50,h:40,text:'5',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'a4',kind:'box',x:298,y:200,w:50,h:40,text:'4',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'a3',kind:'box',x:396,y:200,w:50,h:40,text:'3',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'a2',kind:'box',x:494,y:200,w:50,h:40,text:'2',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'a1',kind:'box',x:592,y:200,w:50,h:40,text:'1',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'m5',kind:'box',x:200,y:330,w:50,h:40,text:'5',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'m4',kind:'box',x:410,y:330,w:50,h:40,text:'4',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'m3',kind:'box',x:620,y:330,w:50,h:40,text:'3',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'m2',kind:'box',x:830,y:330,w:50,h:40,text:'2',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'tn',kind:'text',x:480,y:120,size:14,text:'child sleeps 700 ms · main sleeps 1500 ms → output lines interleave',o:0}
 ],
 steps:[
  {cap:'A thread is a <b>Thread</b> object. Two ways to make one: <b>implement Runnable</b> (write run()) or <b>extend Thread</b>.',
   to:{w1:{o:1,s:1,d:.2,hl:1},w2:{o:1,s:1,d:.7}}},
  {cap:'With Runnable, pass the object to <b>new Thread(this, "Demo Thread")</b>. Nothing runs until <b>start()</b>, which calls run() in the new thread.',
   to:{w1:{hl:0},c1:{o:1,d:.2},c2:{o:1,d:.8},ne:{o:1,d:1.4}}},
  {cap:'The child counts 5 to 1 sleeping 700 ms; main counts 5 to 1 sleeping 1500 ms. They <b>share the CPU</b>, so their lines interleave.',
   to:{title:{text:'Two threads share the CPU'},w1:{o:0},w2:{o:0},c1:{o:0},c2:{o:0},ne:{o:0},la:{o:1},lb:{o:1},ax:{o:1,v:1,m:1},axt:{o:1},tn:{o:1,d:.2},a5:{o:1,s:1,d:.4},m5:{o:1,s:1,d:.5},a4:{o:1,s:1,d:1},a3:{o:1,s:1,d:1.6},m4:{o:1,s:1,d:1.9},a2:{o:1,s:1,d:2.2},a1:{o:1,s:1,d:2.8},m3:{o:1,s:1,d:3.1},m2:{o:1,s:1,d:4.1}}}
 ]},
tryit:{sim:'model',intro:'Change how the thread is launched.',
 inputs:[{id:'k',label:'In the constructor',type:'select',options:['td = new Thread(this, "Demo Thread"); td.start();','td = new Thread(this, "Demo Thread"); td.run();','td = new Thread(this, "Demo Thread");  (no start)','td.start(); td.start();'],value:0}],
 compute:v=>{const r=[['Two threads','Child and main run at the same time; lines interleave.'],
  ['One thread','run() is called like a normal method in the main thread: all child lines print first, then main\'s.'],
  ['Child never runs','A thread does nothing until start() is called.'],
  ['IllegalThreadStateException','A thread can be started only once.']][v.k];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'corrected book program',
 html:`<pre class="code">class NewThread implements Runnable {
    Thread td;
    NewThread() {
        td = new Thread(this, "Demo Thread");
        System.out.println("Child thread: " + td);
        td.start();                               // begin the thread
    }
    public void run() {
        try {
            for (int x = 5; x > 0; x--) {
                System.out.println("This is Child Thread: " + x);
                Thread.sleep(700);
            }
        } catch (InterruptedException e) { System.out.println("Child interrupted."); }
        System.out.println("Exiting the child thread.");
    }
}
class ThreadDemo {
    public static void main(String args[]) {
        new NewThread();
        try {
            for (int x = 5; x > 0; x--) {
                System.out.println("First Thread: " + x);
                Thread.sleep(1500);
            }
        } catch (InterruptedException e) { System.out.println("Main interrupted."); }
        System.out.println("Main thread exiting.");
    }
}</pre><p>Second way, extending Thread:</p><pre class="code">class MyThread extends Thread {
    public void run() { System.out.println("Running"); }
}
new MyThread().start();</pre>`},
compare:{title:'start() vs run()',intro:'One word changes how many threads exist.',
 items:[{label:'start()',html:'<pre class="code">td.<mark class="d">start()</mark>;</pre>',effect:'new thread is created; run() executes in it, alongside main.'},
  {label:'run()',html:'<pre class="code">td.<mark class="d">run()</mark>;</pre>',effect:'ordinary method call in the current thread; no new thread.'}],
 rule:'Always call start() to get a new thread.'},
quiz:[{q:'Two ways to create a thread:',options:['Implement Runnable or extend Thread','Implement Thread or extend Runnable','Use main or static','Only extend Object'],answer:0,explain:'Book.',miss:{1:'Reversed.',2:'No.',3:'No.'},hint:'Interface or class.'},
 {q:'Runnable has which single method?',options:['start()','run()','main()','sleep()'],answer:1,explain:'public void run().',miss:{0:'start() is in Thread.',2:'No.',3:'No.'},hint:'run.'},
 {q:'What does passing <code>this</code> in new Thread(this, "Demo Thread") mean?',options:['Run this object\'s run()','Use this as the name','Copy the thread','Nothing'],answer:0,explain:'The object is the task.',miss:{1:'Name is the second argument.',2:'No.',3:'No.'},hint:'First argument.'},
 {q:'Calling run() directly instead of start():',options:['Creates a new thread','Runs in the current thread','Throws an error','Starts two threads'],answer:1,explain:'Just a method call.',miss:{0:'Only start() does.',2:'No.',3:'No.'},hint:'Normal call.'}],
exam:[{q:'Q. How do you create a thread by implementing Runnable? Write a program.',marks:'6 marks',a:`<p>Java gives two ways to create a thread: implement the Runnable interface, or extend the Thread class. To use Runnable: (1) create a class that implements Runnable; (2) write the thread's code in <code>public void run()</code>; (3) create a Thread object with <code>new Thread(obj, "name")</code>; (4) call <code>start()</code>, which calls run() in a new thread.</p>
<pre class="code">class NewThread implements Runnable {
    Thread td;
    NewThread() {
        td = new Thread(this, "Demo Thread");
        System.out.println("Child thread: " + td);
        td.start();
    }
    public void run() {
        try {
            for (int x = 5; x > 0; x--) {
                System.out.println("Child Thread: " + x);
                Thread.sleep(700);
            }
        } catch (InterruptedException e) { }
        System.out.println("Exiting child thread.");
    }
}
class ThreadDemo {
    public static void main(String args[]) {
        new NewThread();
        try {
            for (int x = 5; x > 0; x--) {
                System.out.println("Main Thread: " + x);
                Thread.sleep(1500);
            }
        } catch (InterruptedException e) { }
        System.out.println("Main thread exiting.");
    }
}</pre><p>Both threads run together, so their output lines are mixed.</p>`}]});

L({id:'java:4.3.5',source:'OOP Using Java, Module IV, 4.3.5',
core:`4.3.5 compares the two ways of creating a thread. <b>Basic:</b> extending Thread, each thread creates its own unique object; with Runnable, <b>multiple threads can share the same object</b>. <b>Memory:</b> Thread way needs more memory (one object per thread); Runnable uses less (shared object). <b>Extending:</b> Java has no multiple inheritance, so a class that extends Thread <b>cannot extend any other class</b>; a class implementing Runnable can still extend another class. <b>Use:</b> extend Thread if you want to override other Thread methods; if you only need to define run(), implementing Runnable is better. <b>Coupling:</b> extending Thread gives <b>tight coupling</b> (thread behaviour and task logic mixed); Runnable gives <b>loose coupling</b> (task separate from thread).`,
terms:[['Tight coupling','two parts depend strongly on each other'],['Loose coupling','parts are separate and replaceable'],['Shared object','one Runnable passed to several Threads']],
analogy:{title:'a recipe vs a cook who is the recipe',
 story:`<p><b>Runnable</b> is a recipe card: you can give the same card to three cooks (threads), and each cook can also have another job title (extend another class). <b>Extending Thread</b> is like a cook who <i>is</i> the recipe: each cook carries their own copy, and since a person can have only one "is-a" parent job, they cannot be anything else.</p>`,
 map:[['Recipe card','Runnable object'],['Three cooks with one card','three Threads sharing one Runnable'],['Cook who is the recipe','class extends Thread'],['Only one parent job','single class inheritance']],
 limit:'sharing one card also means sharing its data, which may need synchronization.'},
watch:{sim:'trace',intro:'One Runnable shared by two threads vs two Thread subclasses.',code:['class Task implements Runnable { int count; public void run(){ count++; } }','Task job = new Task();','new Thread(job).start();  new Thread(job).start();','class MyT extends Thread { int count; public void run(){ count++; } }','new MyT().start();  new MyT().start();'],
 steps:[{line:1,vars:{job:{ref:'J'}},heap:{J:{cls:'Task',f:{count:0}}},note:'One task object.'},
  {line:2,vars:{job:{ref:'J'}},heap:{J:{cls:'Task',f:{count:2}},T1:{cls:'Thread',f:{target:'job'}},T2:{cls:'Thread',f:{target:'job'}}},note:'Two threads share the SAME object: count becomes 2. Less memory.'},
  {line:4,vars:{job:{ref:'J'}},heap:{J:{cls:'Task',f:{count:2}},M1:{cls:'MyT',f:{count:1}},M2:{cls:'MyT',f:{count:1}}},note:'Each MyT is its own object with its own count. More memory, and MyT cannot extend anything else.'}]},
tryit:{sim:'model',intro:'Your class must already extend another class. Which way works?',
 inputs:[{id:'w',label:'Declaration',type:'select',options:['class Downloader extends Base implements Runnable','class Downloader extends Base, Thread','class Downloader extends Thread (and drop Base)'],value:0}],
 compute:v=>{const r=[['Compiles','Runnable leaves the single extends free for Base.'],['error: \'{\' expected','A class cannot extend two classes.'],['Compiles, but loses Base\'s features','Extending Thread uses up the only parent slot.']][v.w];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('error')?'Error':'Compiles','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'one Runnable, three threads',
 html:`<pre class="code">class Hello implements Runnable {
    public void run() {
        System.out.println("Hi from " + Thread.currentThread().getName());
    }
}
public class Share {
    public static void main(String[] a) {
        Hello h = new Hello();                 // one object
        new Thread(h, "A").start();
        new Thread(h, "B").start();
        new Thread(h, "C").start();
    }
}</pre><pre class="out">Hi from A
Hi from B
Hi from C     (order may vary)</pre>`},
compare:{title:'Thread vs Runnable (book table)',intro:'Five bases of comparison.',
 items:[{label:'Extend Thread',html:'<p>Basic: <mark class="d">unique object per thread</mark><br>Memory: more<br>Extending: cannot extend another class<br>Use: to override other Thread methods<br>Coupling: <mark class="d">tight</mark></p>',effect:'thread and task mixed together.'},
  {label:'Implement Runnable',html:'<p>Basic: <mark class="d">threads share one object</mark><br>Memory: less<br>Extending: can still extend a class<br>Use: when only run() is needed<br>Coupling: <mark class="d">loose</mark></p>',effect:'task separate from thread; usually preferred.'}],
 rule:'Only need run()? Implement Runnable.'},
quiz:[{q:'Which uses less memory?',options:['Extending Thread','Implementing Runnable','Same','Neither'],answer:1,explain:'Threads share one object.',miss:{0:'One object per thread.',2:'No.',3:'No.'},hint:'Sharing.'},
 {q:'A class that extends Thread can also extend:',options:['any one class','no other class','two classes','Object only explicitly'],answer:1,explain:'Single inheritance.',miss:{0:'Slot used.',2:'Never.',3:'Not written.'},hint:'One parent.'},
 {q:'Runnable gives which coupling?',options:['Tight','Loose','None','Double'],answer:1,explain:'Task separate from thread.',miss:{0:'That is Thread.',2:'No.',3:'No.'},hint:'Separate.'}],
exam:[{q:'Q. Differentiate between Thread class and Runnable interface.',marks:'5 marks',a:`<table><tr><th>Basis</th><th>Thread</th><th>Runnable</th></tr><tr><td>Basic</td><td>Each thread creates a unique object</td><td>Multiple threads share the same object</td></tr><tr><td>Memory</td><td>More memory</td><td>Less memory</td></tr><tr><td>Extending</td><td>Cannot extend any other class</td><td>Can still extend another class</td></tr><tr><td>Use</td><td>When other Thread methods must be overridden</td><td>When only run() is needed</td></tr><tr><td>Coupling</td><td>Tight coupling</td><td>Loose coupling</td></tr></table>`}]});
L({id:'java:4.3.6',source:'OOP Using Java, Module IV, 4.3.6',
core:`4.3.6: the <b>Thread class</b> provides constructors and methods to manage threads. Key methods from the book's table: <code>currentThread()</code> (static, the running thread); <code>yield()</code> (static hint to let others run); <code>sleep(ms)</code> / <code>sleep(ms, nanos)</code> (static, pause <b>without losing monitor ownership</b>); <code>start()</code> (JVM calls run()); <code>run()</code> (runs the Runnable's run() or does nothing); <code>stop()</code>, <code>suspend()</code>, <code>resume()</code> (<b>deprecated</b>); <code>interrupt()</code>; <code>interrupted()</code> (static; checks and <b>clears</b> status); <code>isInterrupted()</code> (checks without clearing); <code>isAlive()</code> (true if started and not terminated); <code>setPriority()</code> / <code>getPriority()</code>; <code>setName()</code> / <code>getName()</code>; <code>getThreadGroup()</code>; <code>activeCount()</code>; <code>enumerate()</code>; <code>join(ms)</code> (wait for the thread to die; 0 = forever); <code>setDaemon()</code> / <code>isDaemon()</code> (JVM exits when only daemon threads remain); <code>checkAccess()</code>; <code>toString()</code> (name, priority, group); <code>clone()</code> throws CloneNotSupportedException. <b>isAlive() and join():</b> using sleep() in main to wait for children is a poor solution. <code>isAlive()</code> tells if a thread is still running; <code>join()</code> makes the calling thread <b>wait until that thread ends</b>. Book program DemoJoin: three threads One, Two, Three count 3..1; main prints alive = true, waits with join(), then prints alive = false and "Main thread exiting." (The order of the "exiting" lines can vary between runs.)`,
terms:[['isAlive()','true while the thread has started and not ended'],['join()','calling thread waits until this thread dies'],['yield()','hint to give others a turn'],['Daemon thread','background thread; JVM does not wait for it'],['Deprecated','old method, should not be used'],['interrupt()','ask a thread to stop what it is waiting on']],
analogy:{title:'a teacher waiting for group projects',
 story:`<p>A teacher (main thread) gives three groups (threads) a task. She can <b>peek</b> at each group: "still working?" (<code>isAlive()</code>). Or she can <b>sit at the door</b> and wait until group One finishes, then Two, then Three (<code>join()</code>), and only then announce "class over". Guessing "they will surely finish in 10 minutes" (sleep in main) is risky.</p>`,
 map:[['Teacher','main thread'],['Groups','child threads'],['"Still working?"','isAlive()'],['Waiting at the door','join()'],['Guessing a time','sleep() in main: unreliable'],['Class over','"Main thread exiting."']],
 limit:'the teacher can check groups in any order; join() order does not change when the threads themselves finish.'},
watch:{sim:'trace',intro:'The DemoJoin program, main thread\'s view.',code:['NewThreadDemo ob1 = new NewThreadDemo("One");   // starts thread One','NewThreadDemo ob2 = new NewThreadDemo("Two");','NewThreadDemo ob3 = new NewThreadDemo("Three");','System.out.println("Thread One is alive: " + ob1.a.isAlive());','ob1.a.join(); ob2.a.join(); ob3.a.join();','System.out.println("Thread One is alive: " + ob1.a.isAlive());','System.out.println("Main thread exiting.");'],
 steps:[{line:0,vars:{ob1:{ref:'A'}},heap:{A:{cls:'Thread One',f:{state:'RUNNABLE'}}},out:'New thread: Thread[One,5,main]'},
  {line:2,vars:{ob1:{ref:'A'},ob2:{ref:'B'},ob3:{ref:'C'}},heap:{A:{cls:'Thread One',f:{state:'RUNNABLE'}},B:{cls:'Thread Two',f:{state:'RUNNABLE'}},C:{cls:'Thread Three',f:{state:'RUNNABLE'}}},out:'New thread: Thread[One,5,main]\nNew thread: Thread[Two,5,main]\nNew thread: Thread[Three,5,main]'},
  {line:3,vars:{ob1:{ref:'A'},ob2:{ref:'B'},ob3:{ref:'C'}},heap:{A:{cls:'Thread One',f:{state:'TIMED_WAITING'}},B:{cls:'Thread Two',f:{state:'TIMED_WAITING'}},C:{cls:'Thread Three',f:{state:'TIMED_WAITING'}}},out:'...\nThread One is alive: true',note:'Started and not finished, so true.'},
  {line:4,vars:{ob1:{ref:'A'},ob2:{ref:'B'},ob3:{ref:'C'}},heap:{A:{cls:'Thread One',f:{state:'TERMINATED'}},B:{cls:'Thread Two',f:{state:'TERMINATED'}},C:{cls:'Thread Three',f:{state:'TERMINATED'}}},out:'...\nThread One is alive: true\nWaiting for threads to complete.\nOne: 3\nTwo: 3\nThree: 3\nOne: 2 ...\nOne exiting. Two exiting. Three exiting.',note:'Main WAITS on each join() until that thread dies.'},
  {line:5,vars:{ob1:{ref:'A'},ob2:{ref:'B'},ob3:{ref:'C'}},heap:{A:{cls:'Thread One',f:{state:'TERMINATED'}},B:{cls:'Thread Two',f:{state:'TERMINATED'}},C:{cls:'Thread Three',f:{state:'TERMINATED'}}},out:'...\nThread One is alive: false',note:'Now false.'},
  {line:6,out:'...\nThread One is alive: false\nMain thread exiting.',note:'Main is guaranteed to finish last.'}]},
tryit:{sim:'model',intro:'Remove join() and see when main finishes.',
 inputs:[{id:'j',label:'Main thread waits with',type:'select',options:['join() on all three','nothing','sleep(1000)','sleep(5000)'],value:0}],
 compute:v=>{const childEnd=3600;const mainEnd=[childEnd,0,1000,5000][v.j];const ok=mainEnd>=childEnd;
  return{svg:SIMS.bars([{label:'Children finish',value:childEnd,text:childEnd+' ms'},{label:'Main finishes',value:mainEnd||50,text:mainEnd+' ms',color:ok?'good':'bad'}],{max:5200}),outs:[['Main last?',ok?'Yes':'No','']],
   note:['join() waits exactly as long as needed.','Main exits immediately; "Main thread exiting." prints before the children finish.','1000 ms is too short (children need 3 x 1200 ms).','Works, but wastes 1.4 s and is a guess. join() is the reliable way.'][v.j]};}},
example:{title:'isAlive() before and after join()',
 html:`<pre class="code">public class AliveDemo {
    public static void main(String[] a) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("working"));
        System.out.println(t.isAlive());   // false: not started
        t.start();
        t.join();                          // wait for t to die
        System.out.println(t.isAlive());   // false: finished
        System.out.println(t.getName() + " " + t.getPriority() + " " + t.isDaemon());
    }
}</pre><pre class="out">false
working
false
Thread-0 5 false</pre>`},
compare:{title:'interrupted() vs isInterrupted()',intro:'Both check the interrupt flag.',
 items:[{label:'interrupted()',html:'<pre class="code">Thread.<mark class="d">interrupted()</mark></pre>',effect:'static; checks the CURRENT thread and clears the flag.'},
  {label:'isInterrupted()',html:'<pre class="code">t.<mark class="d">isInterrupted()</mark></pre>',effect:'instance method; checks thread t and leaves the flag as is.'}],
 rule:'Static one clears; instance one only reads.'},
quiz:[{q:'join() makes the calling thread:',options:['wait until the other thread ends','end the other thread','start the other thread','sleep 1 s'],answer:0,explain:'Name: waiting for it to join.',miss:{1:'No.',2:'That is start().',3:'No.'},hint:'Wait.'},
 {q:'isAlive() returns true when:',options:['the thread has started and not terminated','it is NEW','it is TERMINATED','always'],answer:0,explain:'Book.',miss:{1:'Not started.',2:'Ended.',3:'No.'},hint:'Started, not finished.'},
 {q:'Which methods are deprecated?',options:['stop, suspend, resume','start, run','join, sleep','getName, setName'],answer:0,explain:'Book table.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Three.'},
 {q:'Does sleep() release the monitor (lock)?',options:['Yes','No','Only for daemon threads','Only with nanos'],answer:1,explain:'"without losing monitor ownership".',miss:{0:'It keeps it.',2:'No.',3:'No.'},hint:'Keeps lock.'},
 {q:'The JVM exits when only ___ threads remain:',options:['daemon','main','user','NEW'],answer:0,explain:'setDaemon(true).',miss:{1:'No.',2:'It waits for user threads.',3:'No.'},hint:'Background.'}],
exam:[{q:'Q. List any six methods of the Thread class.',marks:'3 marks',a:'<p>(1) <b>start()</b>: starts the thread; JVM calls run(). (2) <b>run()</b>: code of the thread. (3) <b>sleep(ms)</b>: pauses the current thread. (4) <b>join()</b>: waits for the thread to die. (5) <b>isAlive()</b>: true if started and not ended. (6) <b>setPriority()/getPriority()</b>: set or get priority. Others: currentThread(), yield(), setName()/getName(), interrupt(), setDaemon().</p>'},
 {q:'Q. Explain isAlive() and join() with a program.',marks:'6 marks',a:`<p>To make sure the main thread finishes last, using sleep() in main is not reliable. <b>isAlive()</b> (<code>final boolean isAlive()</code>) returns true if the thread is still running. <b>join()</b> (<code>final void join() throws InterruptedException</code>) makes the calling thread wait until the thread on which it is called ends.</p>
<pre class="code">class NewThreadDemo implements Runnable {
    String name; Thread a;
    NewThreadDemo(String n) { name = n; a = new Thread(this, name); a.start(); }
    public void run() {
        try { for (int x = 3; x > 0; x--) { System.out.println(name + ": " + x); Thread.sleep(1200); } }
        catch (InterruptedException e) { }
        System.out.println(name + " exiting.");
    }
}
class DemoJoin {
    public static void main(String args[]) throws InterruptedException {
        NewThreadDemo ob1 = new NewThreadDemo("One");
        NewThreadDemo ob2 = new NewThreadDemo("Two");
        System.out.println("One alive: " + ob1.a.isAlive());   // true
        ob1.a.join(); ob2.a.join();
        System.out.println("One alive: " + ob1.a.isAlive());   // false
        System.out.println("Main thread exiting.");
    }
}</pre>`}]});

L({id:'java:4.3.7',source:'OOP Using Java, Module IV, 4.3.7',
core:`4.3.7: <b>thread priority</b> is a number from <b>1 to 10</b> used by the thread scheduler to choose which thread runs. In theory higher-priority threads get more CPU time; in practice it also depends on the operating system. A higher-priority thread <b>preempts</b> a lower one when it becomes runnable (e.g. wakes from sleep or I/O). <b>Default priority is 5.</b> Constants (public static final in Thread): <code>MIN_PRIORITY = 1</code>, <code>NORM_PRIORITY = 5</code>, <code>MAX_PRIORITY = 10</code>. Equal-priority threads share the processor on a <b>first-come, first-serve</b> basis. When the high-priority thread stops, yields or blocks, a lower one runs. <code>getPriority()</code> returns a thread's priority; <code>setPriority(a)</code> sets it (a from 1 to 10). Book programs: new thread "NewThreadDemo" prints Priority 5, then after <code>x.setPriority(3)</code>, Priority 3; run() prints <code>Thread[NewThreadDemo,3,main]</code>. (The book prints the name as "NewThread" in the last line; it is "NewThreadDemo".)`,
terms:[['Priority','integer 1-10 guiding the scheduler'],['MIN_PRIORITY','1'],['NORM_PRIORITY','5, the default'],['MAX_PRIORITY','10'],['Preempt','take the CPU away from a running thread'],['setPriority(int)','change priority; outside 1-10 throws IllegalArgumentException']],
analogy:{title:'hospital emergency triage',
 story:`<p>Patients get a triage number from 1 (minor) to 10 (critical). The doctor (scheduler) sees the highest number first; if a critical patient arrives, the doctor <b>leaves</b> a minor case (preemption). Patients with the same number are seen <b>first come, first served</b>. Most people get the normal 5.</p>`,
 map:[['Triage number','priority 1-10'],['Doctor','thread scheduler'],['Critical patient arrives','high-priority thread becomes runnable'],['Leaving the minor case','preemption'],['Normal 5','NORM_PRIORITY default']],
 limit:'a hospital guarantees order; Java priority is only a hint and the OS may treat it differently.'},
watch:{sim:'trace',intro:'The book\'s setPriority program.',code:['ABC a = new ABC();','Thread x = new Thread(a, "NewThreadDemo");','x.setPriority(3);','System.out.println("Priority of Thread: " + x.getPriority());','System.out.println("Name of Thread: " + x.getName());','x.start();   // run(): println(Thread.currentThread())'],
 steps:[{line:1,vars:{a:{ref:'A'},x:{ref:'X'}},heap:{A:{cls:'ABC',f:{}},X:{cls:'Thread',f:{name:'"NewThreadDemo"',priority:5}}},note:'New thread inherits priority 5.'},
  {line:2,vars:{a:{ref:'A'},x:{ref:'X'}},heap:{A:{cls:'ABC',f:{}},X:{cls:'Thread',f:{name:'"NewThreadDemo"',priority:3}}},note:'Lowered to 3.'},
  {line:3,vars:{a:{ref:'A'},x:{ref:'X'}},heap:{A:{cls:'ABC',f:{}},X:{cls:'Thread',f:{name:'"NewThreadDemo"',priority:3}}},out:'Priority of Thread: 3'},
  {line:4,vars:{a:{ref:'A'},x:{ref:'X'}},heap:{A:{cls:'ABC',f:{}},X:{cls:'Thread',f:{name:'"NewThreadDemo"',priority:3}}},out:'Priority of Thread: 3\nName of Thread: NewThreadDemo'},
  {line:5,vars:{a:{ref:'A'},x:{ref:'X'}},heap:{A:{cls:'ABC',f:{}},X:{cls:'Thread',f:{name:'"NewThreadDemo"',priority:3}}},out:'Priority of Thread: 3\nName of Thread: NewThreadDemo\nThread[NewThreadDemo,3,main]',note:'toString shows name, priority, group.'}]},
tryit:{sim:'model',intro:'Set priorities of three ready threads; see who the scheduler prefers.',
 inputs:[{id:'a',label:'Thread A priority',min:1,max:10,step:1,value:5},{id:'b',label:'Thread B priority',min:1,max:10,step:1,value:5},{id:'c',label:'Thread C priority',min:0,max:11,step:1,value:8}],
 compute:v=>{if(v.c<1||v.c>10)return{svg:'<pre class="out">Exception in thread "main" java.lang.IllegalArgumentException</pre>',outs:[['Result','Error','']],note:'setPriority accepts only 1 (MIN_PRIORITY) to 10 (MAX_PRIORITY).'};
  const ps=[['A',v.a],['B',v.b],['C',v.c]];const mx=Math.max(v.a,v.b,v.c);const top=ps.filter(p=>p[1]===mx).map(p=>p[0]);
  return{svg:SIMS.bars(ps.map(p=>({label:'Thread '+p[0],value:p[1],text:String(p[1]),color:p[1]===mx?'good':'#ccc'})),{max:10}),outs:[['Chosen first',top.join(', '),'']],
   note:top.length>1?'Equal top priority: they share the CPU first-come, first-serve.':'Thread '+top[0]+' has the highest priority and runs first; lower ones run when it sleeps, yields or blocks. (Actual CPU share also depends on the OS.)'};}},
example:{title:'using the constants',
 html:`<pre class="code">public class Prio {
    public static void main(String[] a) {
        Thread low  = new Thread(() -> {}, "low");
        Thread high = new Thread(() -> {}, "high");
        low.setPriority(Thread.MIN_PRIORITY);
        high.setPriority(Thread.MAX_PRIORITY);
        System.out.println(low.getName()  + " " + low.getPriority());
        System.out.println(high.getName() + " " + high.getPriority());
        System.out.println("main " + Thread.currentThread().getPriority());
    }
}</pre><pre class="out">low 1
high 10
main 5</pre>`},
compare:{title:'getPriority() vs setPriority()',intro:'Read vs change.',
 items:[{label:'getPriority()',html:'<pre class="code">int p = x.<mark class="d">getPriority()</mark>;</pre>',effect:'returns the current priority (default 5).'},
  {label:'setPriority()',html:'<pre class="code">x.<mark class="d">setPriority(3)</mark>;</pre>',effect:'changes it; value must be 1 to 10.'}],
 rule:'1 = MIN, 5 = NORM (default), 10 = MAX.'},
quiz:[{q:'Range of thread priorities:',options:['0-9','1-10','1-5','any int'],answer:1,explain:'MIN 1, MAX 10.',miss:{0:'No zero.',2:'No.',3:'Error outside 1-10.'},hint:'Ten levels.'},
 {q:'NORM_PRIORITY equals:',options:['1','5','7','10'],answer:1,explain:'Default.',miss:{0:'MIN.',2:'No.',3:'MAX.'},hint:'Middle.'},
 {q:'Two threads with equal priority are scheduled:',options:['first-come, first-serve','randomly never','highest name first','by memory'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Queue.'},
 {q:'After x.setPriority(3), x prints as:',options:['Thread[NewThreadDemo,3,main]','Thread[main,5,main]','Thread[3,NewThreadDemo]','Thread[NewThreadDemo,5,main]'],answer:0,explain:'name, priority, group.',miss:{1:'That is main.',2:'Wrong order.',3:'Priority was changed.'},hint:'Order: name, priority, group.'}],
exam:[{q:'Q. What are thread priorities? How are they set and read?',marks:'5 marks',a:`<p>Thread priority is a number from 1 to 10 used by the thread scheduler to decide which thread should run. Higher-priority threads are preferred and can preempt lower-priority ones. Equal-priority threads share the CPU on a first-come, first-serve basis. Default priority is 5.</p><p>Constants: <code>MIN_PRIORITY = 1</code>, <code>NORM_PRIORITY = 5</code>, <code>MAX_PRIORITY = 10</code> (public static final in Thread).</p>
<pre class="code">public class ABC implements Runnable {
    public void run() { System.out.println(Thread.currentThread()); }
    public static void main(String[] args) {
        Thread x = new Thread(new ABC(), "NewThreadDemo");
        x.setPriority(3);
        System.out.println("Priority of Thread: " + x.getPriority());
        System.out.println("Name of Thread: " + x.getName());
        x.start();
    }
}</pre><p><b>Output:</b> Priority of Thread: 3 / Name of Thread: NewThreadDemo / Thread[NewThreadDemo,3,main]</p>`}]});
L({id:'java:4.4.1',source:'OOP Using Java, Module IV, 4.4 and 4.4.1',
core:`4.4: <b>thread synchronization</b> controls how many threads access a <b>shared resource</b>, preventing <b>data inconsistency</b> and giving <b>thread safety</b>. If two threads change the same data at once, a <b>race condition</b> gives unpredictable, wrong results. 4.4.1: synchronization makes sure a shared resource is used by <b>only one thread at a time</b>; Java supports it at the language level. The key idea is the <b>monitor</b> (also called a semaphore): an object used as a <b>mutually exclusive lock (mutex)</b>. Only one thread can <b>own</b> a monitor at a time; getting the lock = <b>entering</b> the monitor; other threads trying to enter <b>wait</b> until it exits; the owner may <b>re-enter</b> the same monitor. Java has no "Monitor" class: <b>every object has an implicit monitor</b>, entered automatically when one of its <b>synchronized</b> methods is called; while a thread is inside, no other thread can call <b>any</b> synchronized method on the same object. Book example: a bank account with <code>synchronized deposit()</code> and <code>synchronized withdraw()</code>; deposit 600 and withdraw 1000 on balance 1000 run one at a time: Balance 1600, then 600. (Book correction: <code>accountNo = 0218</code> does not compile, because a leading 0 means octal and 8 is not an octal digit; use 218.)`,
terms:[['Shared resource','data or device used by several threads'],['Race condition','result depends on unlucky timing of threads'],['Monitor','lock that only one thread can own at a time'],['Mutex','mutual exclusion lock'],['synchronized','keyword: method runs only while holding the object\'s monitor'],['Thread safety','code works correctly with many threads']],
analogy:{title:'a single ATM cabin',
 story:`<p>An ATM cabin has <b>one door with a lock</b>. When you go in, the door locks (you <b>enter the monitor</b>). Others queue outside (they <b>wait</b>). You may step back in to take your card (<b>re-enter</b>). Only when you leave can the next person use the machine. Without the lock, two people pressing buttons at once could both withdraw from the same balance: a <b>race condition</b>.</p>`,
 map:[['ATM cabin','shared object (account)'],['Door lock','object\'s monitor'],['Person inside','thread in a synchronized method'],['Queue outside','waiting threads'],['Two people pressing at once','race condition']],
 limit:'an ATM queue is fair; Java does not promise which waiting thread goes next.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Race conditions, monitors, and a synchronized bank account.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Why synchronize?'},
  {id:'d',kind:'box',x:480,y:250,w:220,h:80,text:'balance',sub:'1000',s:.9,fill:'#fff6dc'},
  {id:'t1',art:'person',x:170,y:250,s:.9,label:'thread A',ly:62},
  {id:'t2',art:'user',x:790,y:250,s:.9,label:'thread B',ly:62},
  {id:'f1',kind:'flow',from:'t1',to:'d',art:'dot',n:3,period:1,arc:0,o:0},
  {id:'f2',kind:'flow',from:'t2',to:'d',art:'dot',n:3,period:1,arc:0,o:0},
  {id:'rc',kind:'text',x:480,y:380,size:16,text:'both change it at once → race condition → wrong result',o:0},
  {id:'mn',kind:'frame',x:480,y:250,w:300,h:200,o:0},
  {id:'lk',art:'lock',x:480,y:130,s:.8,o:0,label:'monitor (mutex lock)',ly:-50},
  {id:'mt',kind:'text',x:480,y:400,size:15,text:'one owner at a time · others wait · owner may re-enter',o:0},
  {id:'ob',kind:'text',x:480,y:440,size:14,text:'every object has one · entered by calling a synchronized method',o:0},
  {id:'dp',kind:'box',x:250,y:170,w:300,h:56,text:'synchronized deposit(600)',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'wd',kind:'box',x:710,y:170,w:300,h:56,text:'synchronized withdraw(1000)',size:15,o:0,s:.6,fill:'#f8e3dc'},
  {id:'b1',kind:'meter',x:480,y:300,w:360,v:.5,label:'balance',text:'1000',color:'#2f6fb0',o:0},
  {id:'oc',kind:'text',x:480,y:400,size:14,text:'book fix: accountNo 0218 is invalid octal; use 218',o:0}
 ],
 steps:[
  {cap:'Two threads changing the same data at once cause a <b>race condition</b>: unpredictable, wrong results.',
   to:{f1:{o:1,d:.2},f2:{o:1,d:.2},d:{hl:1,d:.8},rc:{o:1,d:1.2}}},
  {cap:'Java\'s fix is the <b>monitor</b>: a lock only one thread can own at a time. Others trying to enter <b>wait</b> until it leaves.',
   to:{title:{text:'The monitor'},rc:{o:0},d:{hl:0},mn:{o:1,d:.2},lk:{o:1,d:.4},f2:{o:.25,d:.6},mt:{o:1,d:1}}},
  {cap:'There is no Monitor class: <b>every object</b> has one, entered automatically when a <b>synchronized</b> method is called.',
   to:{ob:{o:1,d:.2},lk:{hl:1,d:.2}}},
  {cap:'Book example: <b>deposit(600)</b> and <b>withdraw(1000)</b> are synchronized, so they run one at a time: balance 1000 → 1600 → 600.',
   to:{title:{text:'Synchronized bank account'},t1:{o:0},t2:{o:0},f1:{o:0},f2:{o:0},d:{o:0},mn:{o:0},lk:{o:0,hl:0},mt:{o:0},ob:{o:0},wd:{o:1,s:1,d:.4},b1:{o:1,d:.6},dp:{o:1,s:1,d:.2,hl:1}}},
  {cap:'First deposit runs alone: <b>1600</b>. Then withdraw runs alone: <b>600</b>. No mixing.',
   to:{b1:{v:.8,text:'1600',m:1,d:.2},dp:{hl:0,d:1.4},wd:{hl:1,d:1.4},oc:{o:1,d:2.5}}},
  {cap:'After withdraw: balance <b>600</b>.',
   to:{b1:{v:.3,text:'600',m:1,d:.2},wd:{hl:0,d:1.4}}}
 ]},
tryit:{sim:'model',intro:'Two threads each add 1 to a shared counter many times. Does synchronized matter?',
 inputs:[{id:'n',label:'Additions per thread',min:1000,max:100000,step:1000,value:10000},{id:'s',label:'Method',type:'select',options:['void inc() { c++; }','synchronized void inc() { c++; }'],value:0}],
 compute:v=>{const exp=2*v.n;const got=v.s===1?exp:Math.round(exp*(0.55+0.4*((v.n*7919)%97)/97));
  return{svg:SIMS.bars([{label:'Expected',value:exp,text:String(exp)},{label:'Actual (typical run)',value:got,text:String(got),color:got===exp?'good':'bad'}],{max:exp}),outs:[['Lost updates',String(exp-got),'']],
   note:v.s===1?'Only one thread at a time runs inc(), so no update is lost.':'c++ is read, add, write. Two threads can read the same old value and both write c+1: one update is lost. The result changes from run to run (illustrative number).'};}},
example:{title:'corrected bank program',
 html:`<pre class="code">class Account {
    int balance, accountNo;
    void displayBalance() { System.out.println("Account No:" + accountNo + " Balance: " + balance); }
    synchronized void deposit(int amount) {
        balance = balance + amount;
        System.out.println(amount + " is deposited");
        displayBalance();
    }
    synchronized void withdraw(int amount) {
        balance = balance - amount;
        System.out.println(amount + " is withdrawn");
        displayBalance();
    }
}
class TransactionDeposit implements Runnable {
    int amount; Account acc;
    TransactionDeposit(Account x, int amount) { acc = x; this.amount = amount; new Thread(this).start(); }
    public void run() { acc.deposit(amount); }
}
class TransactionWithdraw implements Runnable {
    int amount; Account acc;
    TransactionWithdraw(Account y, int amount) { acc = y; this.amount = amount; new Thread(this).start(); }
    public void run() { acc.withdraw(amount); }
}
class Demo {
    public static void main(String args[]) {
        Account ABC = new Account();
        ABC.balance = 1000;
        ABC.accountNo = 218;            // book's 0218 is an invalid octal literal
        new TransactionDeposit(ABC, 600);
        new TransactionWithdraw(ABC, 1000);
    }
}</pre><pre class="out">600 is deposited
Account No:218 Balance: 1600
1000 is withdrawn
Account No:218 Balance: 600</pre><p>(If the withdraw thread happens to start first, the two blocks swap, but they never mix.)</p>`},
compare:{title:'without vs with synchronized',intro:'Same deposit method, one keyword.',
 items:[{label:'Not synchronized',html:'<pre class="code">void deposit(int a) { balance += a; }</pre>',effect:'two threads can interleave; updates can be lost.'},
  {label:'Synchronized',html:'<pre class="code"><mark class="d">synchronized</mark> void deposit(int a) { balance += a; }</pre>',effect:'thread must own the object\'s monitor; one at a time.'}],
 rule:'Shared data changed by many threads → synchronized.'},
quiz:[{q:'A monitor is:',options:['a mutually exclusive lock','a screen','a thread','a priority'],answer:0,explain:'Mutex.',miss:{1:'Not here.',2:'No.',3:'No.'},hint:'Lock.'},
 {q:'Which object has a monitor in Java?',options:['Every object','Only Thread objects','Only Monitor class','None'],answer:0,explain:'Implicit monitor per object.',miss:{1:'All objects.',2:'There is no Monitor class.',3:'No.'},hint:'Every.'},
 {q:'While T1 is in a synchronized method of obj, T2 can:',options:['not call any synchronized method of obj','call any synchronized method of obj','call the same one','delete obj'],answer:0,explain:'One monitor per object.',miss:{1:'Same monitor.',2:'Same monitor.',3:'No.'},hint:'Any.'},
 {q:'Why does <code>accountNo = 0218;</code> fail?',options:['Leading 0 means octal and 8 is not an octal digit','Too long','Must be a String','int cannot start with 0'],answer:0,explain:'Octal literal.',miss:{1:'No.',2:'Not required.',3:'It can, if valid octal.'},hint:'Octal.'}],
exam:[{q:'Q. What is synchronization? Explain the monitor.',marks:'5 marks',a:`<p>When two or more threads need a shared resource, synchronization makes sure only one thread uses it at a time. This prevents race conditions and data inconsistency.</p><p>Synchronization is based on the <b>monitor</b> (semaphore): an object used as a mutually exclusive lock (mutex). Only one thread can own a monitor at a time. When a thread gets the lock it has entered the monitor; other threads trying to enter wait until it exits. The owner can re-enter.</p><p>In Java there is no Monitor class: every object has an implicit monitor, which a thread enters when it calls a <b>synchronized</b> method. While one thread is inside, no other thread can call any synchronized method on the same object.</p><p><b>Example:</b> bank account with synchronized deposit() and withdraw(), so two transactions on the same account never run together.</p>`}]});

L({id:'java:4.4.2',source:'OOP Using Java, Module IV, 4.4.2',
core:`4.4.2: <b>synchronized methods</b>. Every object has an implicit monitor; to enter it, call a method marked <code>synchronized</code>. Other threads calling it (or any other synchronized method) on the <b>same instance</b> must wait; returning from the method releases the monitor. Book example <b>without</b> synchronization: class Callme has <code>call(String m)</code> that prints "[" + m, sleeps 1200 ms, then prints "]". Three Caller threads share one Callme object with messages Hello, Synchronized, World. Because sleep lets other threads run, output is mixed: <code>[Hello[Synchronized[World]</code> then <code>]</code> <code>]</code>. This is a <b>race condition</b>: threads race to finish the same method on the same object; in real programs it is subtle and may work once and fail the next time. Fix: <b>serialize</b> access by writing <code>synchronized void call(String m)</code>; output becomes <code>[Hello]</code> <code>[Synchronized]</code> <code>[World]</code> (order of the three lines may vary). Rule: any method that changes an object's internal state in a multithreaded program should be synchronized. (The book prints the mixed output starting "Hello[", missing the first "[".)`,
terms:[['Serialize access','let threads in one after another'],['Race condition','threads racing to use the same method/data'],['Context switch','CPU moves to another thread (sleep invites it)'],['Same instance','the lock is per object, not per class']],
analogy:{title:'three people writing on one whiteboard',
 story:`<p>Three students must each write "[their word]" on <b>one whiteboard</b>. Each writes "[" and the word, then pauses to think (sleep). While one pauses, the next starts writing. The board ends up as <b>[Hello[Synchronized[World]]]</b>. Giving out <b>one marker</b> (the monitor) fixes it: only the student holding the marker writes, and passes it on after writing "]".</p>`,
 map:[['Whiteboard','shared Callme object / console'],['Pausing to think','Thread.sleep(1200)'],['Writing over each other','race condition'],['Single marker','object\'s monitor'],['Passing the marker','returning from the synchronized method']],
 limit:'students might agree an order; Java does not guarantee which waiting thread is next.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The book\'s Callme program: mixed output without synchronized, clean output with it.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Without synchronized'},
  {id:'cm',kind:'box',x:480,y:150,w:340,h:66,text:'one Callme object',sub:'call(m): print "[" + m · sleep · print "]"',s:.9,fill:'#e6eef6'},
  {id:'c1',kind:'box',x:200,y:290,w:180,h:50,text:'Hello',size:16,s:.9,fill:'#eaf2e6'},
  {id:'c2',kind:'box',x:480,y:290,w:180,h:50,text:'Synchronized',size:16,s:.9,fill:'#fff6dc'},
  {id:'c3',kind:'box',x:760,y:290,w:180,h:50,text:'World',size:16,s:.9,fill:'#f8e3dc'},
  {id:'k1',kind:'flow',from:'c1',to:'cm',art:'dot',n:2,period:1,o:0},
  {id:'k2',kind:'flow',from:'c2',to:'cm',art:'dot',n:2,period:1,arc:0,o:0},
  {id:'k3',kind:'flow',from:'c3',to:'cm',art:'dot',n:2,period:1,o:0},
  {id:'o1',kind:'text',x:480,y:390,size:22,text:'[Hello[Synchronized[World]',o:0},
  {id:'o2',kind:'text',x:480,y:430,size:22,text:']',o:0},
  {id:'o3',kind:'text',x:480,y:470,size:22,text:']',o:0},
  {id:'lk',art:'lock',x:690,y:150,s:.7,o:0},
  {id:'p1',kind:'text',x:480,y:390,size:22,text:'[Hello]',o:0},
  {id:'p2',kind:'text',x:480,y:430,size:22,text:'[Synchronized]',o:0},
  {id:'p3',kind:'text',x:480,y:470,size:22,text:'[World]',o:0}
 ],
 steps:[
  {cap:'Three <b>Caller</b> threads share <b>one Callme</b> object. call() prints "[" + message, sleeps 1200 ms, then prints "]".',
   to:{k1:{o:1,d:.3},k2:{o:1,d:.4},k3:{o:1,d:.5}}},
  {cap:'Without synchronization, sleep lets the other threads in. The output is <b>mixed up</b>. This is a <b>race condition</b>.',
   to:{o1:{o:1,d:.3},o2:{o:1,d:1.3},o3:{o:1,d:1.6},cm:{hl:1,d:.3}}},
  {cap:'Fix: write <b>synchronized void call(String m)</b>. Now only one thread at a time can be inside call(), so each line is complete. (The order of lines may vary.)',
   to:{title:{text:'With synchronized'},o1:{o:0},o2:{o:0},o3:{o:0},cm:{hl:0},lk:{o:1,d:.2},k2:{o:.2,d:.4},k3:{o:.2,d:.4},p1:{o:1,d:.6},p2:{o:1,d:1.6},p3:{o:1,d:2.6}}},
  {cap:'Rule: any method that changes an object\'s state in a multithreaded program should be <b>synchronized</b>.',
   to:{lk:{hl:1,d:.2}}}
 ]},
tryit:{sim:'model',intro:'Where is the lock? Change the setup.',
 inputs:[{id:'c',label:'Setup',type:'select',options:['synchronized call(), one shared Callme','synchronized call(), each Caller has its OWN Callme','no synchronized, one shared Callme','synchronized(target){ target.call(m); } in run(), call() not synchronized'],value:0}],
 compute:v=>{const r=[['[Hello]\n[Synchronized]\n[World]','One object, one monitor: one thread at a time.'],['[Hello[Synchronized[World]\n]\n]','Three objects = three different monitors, so they do not block each other.'],['[Hello[Synchronized[World]\n]\n]','No lock at all: race condition.'],['[Hello]\n[Synchronized]\n[World]','A synchronized block on the shared object gives the same protection (covered in 4.4.5).']][v.c];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Output',r[0].startsWith('[Hello]')?'Clean':'Mixed','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'corrected book program with the fix',
 html:`<pre class="code">class Callme {
    synchronized void call(String m) {          // remove synchronized to see the race
        System.out.print("[" + m);
        try { Thread.sleep(1200); } catch (InterruptedException e) { System.out.println("Interrupted"); }
        System.out.println("]");
    }
}
class Caller implements Runnable {
    String m; Callme target; Thread t;
    public Caller(Callme targ, String s) { target = targ; m = s; t = new Thread(this); t.start(); }
    public void run() { target.call(m); }
}
class Synch {
    public static void main(String args[]) throws InterruptedException {
        Callme target = new Callme();
        Caller ob1 = new Caller(target, "Hello");
        Caller ob2 = new Caller(target, "Synchronized");
        Caller ob3 = new Caller(target, "World");
        ob1.t.join(); ob2.t.join(); ob3.t.join();
    }
}</pre><pre class="out">[Hello]
[Synchronized]
[World]</pre>`},
compare:{title:'race vs serialized',intro:'Same three threads.',
 items:[{label:'void call()',html:'<pre class="out">[Hello[Synchronized[World]\n]\n]</pre>',effect:'all three inside call() at once.'},
  {label:'<mark class="d">synchronized</mark> void call()',html:'<pre class="out">[Hello]\n[Synchronized]\n[World]</pre>',effect:'one at a time; each finishes before the next starts.'}],
 rule:'Methods that change shared state → synchronized.'},
quiz:[{q:'Why does the unsynchronized output get mixed?',options:['sleep() lets other threads enter call() on the same object','println is broken','Threads have different priorities','join() is missing'],answer:0,explain:'Context switch during sleep.',miss:{1:'No.',2:'All are 5.',3:'join is there.'},hint:'Sleep.'},
 {q:'The situation is called:',options:['race condition','deadlock','starvation','polling'],answer:0,explain:'Threads race.',miss:{1:'Nobody is stuck.',2:'No.',3:'No.'},hint:'Race.'},
 {q:'If each Caller had its own Callme object, synchronized call() would:',options:['not stop the mixing','still give clean output','cause deadlock','not compile'],answer:0,explain:'Different monitors.',miss:{1:'Lock is per object.',2:'No.',3:'It compiles.'},hint:'Per object.'}],
exam:[{q:'Q. What is a race condition? How do synchronized methods prevent it?',marks:'6 marks',a:`<p>A race condition happens when two or more threads use the same method or data on the same object at the same time and the result depends on timing. Example: three threads call <code>call(m)</code> on one Callme object; call() prints "[" + m, sleeps, then prints "]". Output gets mixed: [Hello[Synchronized[World] ] ].</p><p><b>Fix:</b> declare the method <code>synchronized void call(String m)</code>. Every object has a monitor; a thread must enter it to run a synchronized method. Other threads calling any synchronized method on the same object wait until the first returns. Output becomes [Hello] [Synchronized] [World].</p><p>Rule: whenever a method changes the internal state of a shared object in a multithreaded program, make it synchronized.</p>`}]});

L({id:'java:4.4.3',source:'OOP Using Java, Module IV, 4.4.3',
core:`4.4.3: <b>Benefits of synchronization</b>: (1) <b>Thread safety</b>: one thread at a time in a critical section, so no race conditions or data corruption. (2) <b>Data consistency</b> of shared data. (3) <b>Avoids deadlock</b> when implemented correctly with proper locking strategies. (4) <b>Thread coordination</b>: controls execution order, more predictable behaviour. <b>Loopholes</b>: (1) <b>Performance overhead</b>: acquiring and releasing locks takes time. (2) <b>Deadlock</b>: wrong use makes threads wait for each other's locks forever; the program freezes. (3) <b>Thread contention</b>: many threads wanting the same lock wait, CPU under-used. (4) <b>Reduced scalability</b>: too many locks stop the program scaling with more threads. (5) <b>Complexity and maintenance</b>: nested locks are error-prone (deadlock, priority inversion, race conditions). (6) <b>Starvation</b>: a thread that never gets the lock never runs.`,
terms:[['Critical section','code that touches shared data'],['Deadlock','threads wait for each other forever'],['Contention','many threads competing for one lock'],['Scalability','performance growing with more threads'],['Starvation','a thread never gets its turn'],['Priority inversion','low-priority thread holding a lock blocks a high-priority one']],
analogy:{title:'a single-lane bridge with a signal',
 story:`<p>A one-lane bridge with a traffic signal lets only one direction cross at a time: <b>no crashes</b> (thread safety, consistency) and an orderly flow (coordination). But cars <b>queue</b> (contention), the signal itself <b>slows</b> everyone (overhead), adding more cars does not help (scalability). If two signals each wait for the other to turn green, nobody moves (<b>deadlock</b>); a car that is always skipped never crosses (<b>starvation</b>).</p>`,
 map:[['No crashes on the bridge','thread safety / data consistency'],['Signal order','thread coordination'],['Queue of cars','thread contention'],['Signal delay','performance overhead'],['Two signals waiting on each other','deadlock'],['Car always skipped','starvation']],
 limit:'roads can add a lane; in code, removing locks brings back race conditions.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Benefits and loopholes of synchronization.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Benefits of synchronization'},
  {id:'b1',kind:'box',x:250,y:150,w:380,h:60,text:'Thread safety',sub:'one thread in the critical section',o:0,s:.6,fill:'#eaf2e6'},
  {id:'b2',kind:'box',x:710,y:150,w:380,h:60,text:'Data consistency',sub:'shared data stays correct',o:0,s:.6,fill:'#eaf2e6'},
  {id:'b3',kind:'box',x:250,y:250,w:380,h:60,text:'Avoids deadlock',sub:'if locking is done right',o:0,s:.6,fill:'#eaf2e6'},
  {id:'b4',kind:'box',x:710,y:250,w:380,h:60,text:'Coordination',sub:'predictable order',o:0,s:.6,fill:'#eaf2e6'},
  {id:'l1',kind:'box',x:250,y:120,w:380,h:56,text:'Performance overhead',sub:'locking takes time',o:0,s:.6,fill:'#f8e3dc'},
  {id:'l2',kind:'box',x:710,y:120,w:380,h:56,text:'Deadlock',sub:'threads wait for each other forever',o:0,s:.6,fill:'#f8e3dc'},
  {id:'l3',kind:'box',x:250,y:200,w:380,h:56,text:'Contention',sub:'many threads, one lock',o:0,s:.6,fill:'#f8e3dc'},
  {id:'l4',kind:'box',x:710,y:200,w:380,h:56,text:'Reduced scalability',sub:'too many locks',o:0,s:.6,fill:'#f8e3dc'},
  {id:'l5',kind:'box',x:250,y:280,w:380,h:56,text:'Complexity',sub:'nested locks are error-prone',o:0,s:.6,fill:'#f8e3dc'},
  {id:'l6',kind:'box',x:710,y:280,w:380,h:56,text:'Starvation',sub:'a thread never gets the lock',o:0,s:.6,fill:'#f8e3dc'},
  {id:'ta',art:'person',x:380,y:400,s:.7,o:0,label:'A holds lock 1, wants 2',ly:64},
  {id:'tb',art:'user',x:580,y:400,s:.7,o:0,label:'B holds lock 2, wants 1',ly:64},
  {id:'dl',kind:'flow',from:'ta',to:'tb',art:'lock',n:2,period:2,arc:-40,o:0}
 ],
 steps:[
  {cap:'Benefits: <b>thread safety</b>, <b>data consistency</b>, <b>no deadlock</b> when locking is done right, and <b>coordination</b> of execution order.',
   to:{b1:{o:1,s:1,d:.2},b2:{o:1,s:1,d:.5},b3:{o:1,s:1,d:.8},b4:{o:1,s:1,d:1.1}}},
  {cap:'Loopholes: <b>overhead</b> from locking, <b>deadlock</b> when used wrongly, <b>contention</b> for one lock, and <b>reduced scalability</b>.',
   to:{title:{text:'Loopholes'},b1:{o:0},b2:{o:0},b3:{o:0},b4:{o:0},l1:{o:1,s:1,d:.2},l2:{o:1,s:1,d:.5,hl:1},l3:{o:1,s:1,d:.8},l4:{o:1,s:1,d:1.1}}},
  {cap:'Also <b>complexity</b> (nested locks are error-prone) and <b>starvation</b>. Deadlock picture: A holds lock 1 and wants 2, while B holds 2 and wants 1.',
   to:{l2:{hl:0},l5:{o:1,s:1,d:.2},l6:{o:1,s:1,d:.5},ta:{o:1,d:1},tb:{o:1,d:1.2},dl:{o:1,d:1.5}}}
 ]},
tryit:{sim:'model',intro:'More threads, one lock: watch contention grow (illustrative model).',
 inputs:[{id:'n',label:'Threads',min:1,max:16,step:1,value:4},{id:'f',label:'% of each task inside synchronized code',min:0,max:100,step:5,value:20}],
 compute:v=>{const p=v.f/100;const speed=1/(p+(1-p)/v.n);
  return{svg:SIMS.bars([{label:'Ideal speed-up',value:v.n,text:v.n+'x'},{label:'With the lock',value:speed,text:speed.toFixed(1)+'x',color:speed>v.n*0.7?'good':'bad'}],{max:16}),outs:[['Speed-up',speed.toFixed(2)+'x',''],['Wasted',(100-100*speed/v.n).toFixed(0)+'%','']],
   note:'Code inside the lock runs one thread at a time, so it limits how much extra threads help (reduced scalability, contention). Keep synchronized sections small.'};}},
example:{title:'a classic deadlock',
 html:`<pre class="code">Object A = new Object(), B = new Object();
Thread t1 = new Thread(() -> {
    synchronized (A) { sleep(100); synchronized (B) { System.out.println("t1 done"); } }
});
Thread t2 = new Thread(() -> {
    synchronized (B) { sleep(100); synchronized (A) { System.out.println("t2 done"); } }
});
t1.start(); t2.start();
// t1 holds A, waits for B; t2 holds B, waits for A: nothing is ever printed.</pre>
<p>Fix: make both threads take the locks in the same order (A then B).</p>`},
compare:{title:'race condition vs deadlock',intro:'Too little locking vs badly ordered locking.',
 items:[{label:'Race condition',html:'<p><mark class="d">No lock</mark> on shared data</p>',effect:'program runs but gives wrong, changing results.'},
  {label:'Deadlock',html:'<p>Locks taken in <mark class="d">opposite order</mark></p>',effect:'program freezes; threads wait forever.'}],
 rule:'Lock shared data, and always take several locks in one fixed order.'},
quiz:[{q:'Which is a benefit of synchronization?',options:['Data consistency','Performance overhead','Starvation','Contention'],answer:0,explain:'The others are loopholes.',miss:{1:'Loophole.',2:'Loophole.',3:'Loophole.'},hint:'Good thing.'},
 {q:'Two threads each wait for a lock the other holds:',options:['deadlock','race condition','starvation','preemption'],answer:0,explain:'Book definition.',miss:{1:'That is no lock.',2:'One thread skipped.',3:'No.'},hint:'Frozen.'},
 {q:'Many threads frequently waiting for the same lock is:',options:['thread contention','thread safety','coordination','polling'],answer:0,explain:'Book.',miss:{1:'Benefit.',2:'Benefit.',3:'No.'},hint:'Competing.'}],
exam:[{q:'Q. Write the benefits and loopholes of synchronization.',marks:'6 marks',a:`<p><b>Benefits:</b></p><p>1. Thread safety: only one thread runs a critical section at a time, preventing race conditions and data corruption.<br>2. Data consistency: shared data is not changed by two threads at once.<br>3. Avoids deadlock when locks are used correctly.<br>4. Thread coordination: execution order can be controlled, so behaviour is predictable.</p><p><b>Loopholes:</b></p><p>1. Performance overhead of acquiring and releasing locks.<br>2. Deadlock if used wrongly: threads wait for each other forever.<br>3. Thread contention: many threads wait for the same lock; CPU is under-used.<br>4. Reduced scalability with many threads.<br>5. Complexity and maintenance: nested locks are error-prone (deadlock, priority inversion).<br>6. Starvation: some threads may never get the lock.</p>`}]});

L({id:'java:4.4.4',source:'OOP Using Java, Module IV, 4.4.4',
core:`4.4.4: before Java 2, programs used <code>final void suspend()</code> and <code>final void resume()</code> of Thread to pause and restart a thread (and <code>stop()</code> to end it). Book program: threads One and Two count 15..1 every 200 ms; main suspends One for 1 s, resumes it, then suspends Two for 1 s and resumes it; join() waits for both. These methods were <b>deprecated in Java 2</b>: <code>suspend()</code> can cause <b>serious system failures</b> (a suspended thread keeps its locks, so others can deadlock); <code>resume()</code> is useless without suspend; <code>stop()</code> is also deprecated. (In current Java versions they no longer work at all.) The correct way: <code>run()</code> <b>checks a flag</b> regularly. The book adds <code>boolean suspendFlag</code> (false in the constructor); in run(), inside <code>synchronized(this)</code>, <code>while(suspendFlag) wait();</code>. <code>mysuspend()</code> sets the flag true; <code>synchronized myresume()</code> sets it false and calls <code>notify()</code> to wake the thread. wait() and notify() come from <b>Object</b>. The output is the same as with suspend/resume. (Book correction: the first program declares <code>Thread t</code> but uses <code>x</code>; one name is used here.)`,
terms:[['suspend() / resume()','old, deprecated pause and restart methods'],['stop()','deprecated forced stop'],['Flag variable','boolean that run() checks to decide what to do'],['wait()','release the monitor and sleep until notified'],['notify()','wake one thread waiting on this object'],['synchronized block','synchronized(obj) { ... } locks obj for that block']],
analogy:{title:'a worker and a "pause" card',
 story:`<p>The old way was like a manager <b>freezing</b> a worker mid-step, even while the worker held the only key to the store room: everyone else is stuck (suspend keeps locks). The new way: the manager puts a <b>"PAUSE" card</b> on the desk. The worker checks the desk after each task, sees the card, hands back the key and waits (<code>wait()</code>). When the manager removes the card and <b>taps the worker</b> (<code>notify()</code>), work continues.</p>`,
 map:[['Freezing a worker','suspend()'],['Unfreezing','resume()'],['PAUSE card','suspendFlag = true'],['Checking the desk','while(suspendFlag) in run()'],['Handing back the key and waiting','wait()'],['Tap on the shoulder','notify()']],
 limit:'a worker can be told "stop forever" by a card too; Java uses a similar stop flag rather than stop().'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Why suspend() and resume() were deprecated, and the flag-based way to pause a thread.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Old way: suspend() / resume()'},
  {id:'one',art:'person',x:250,y:240,s:.9,label:'thread One',ly:62},
  {id:'lk',art:'lock',x:300,y:190,s:.6,o:0},
  {id:'two',art:'user',x:690,y:240,s:.9,label:'thread Two: waits for the lock',ly:62},
  {id:'zz',kind:'text',x:250,y:150,size:18,text:'suspend()',o:0},
  {id:'dl',kind:'text',x:480,y:380,size:15,text:'a suspended thread keeps its locks → others can deadlock',o:0},
  {id:'dp',kind:'text',x:480,y:420,size:15,text:'deprecated in Java 2: suspend(), resume(), stop()',o:0},
  {id:'fl',kind:'box',x:250,y:200,w:300,h:66,text:'boolean suspendFlag',sub:'false at start',o:0,s:.6,fill:'#fff6dc'},
  {id:'rn',kind:'box',x:680,y:200,w:380,h:80,text:'run(): synchronized(this)',sub:'while (suspendFlag) wait();',o:0,s:.6,fill:'#e6eef6'},
  {id:'ms',kind:'box',x:250,y:330,w:300,h:60,text:'mysuspend()',sub:'flag = true',o:0,s:.6,fill:'#f8e3dc'},
  {id:'mr',kind:'box',x:680,y:330,w:380,h:60,text:'synchronized myresume()',sub:'flag = false; notify();',o:0,s:.6,fill:'#eaf2e6'},
  {id:'wn',kind:'text',x:480,y:430,size:14,text:'wait() and notify() come from Object · same output as before',o:0}
 ],
 steps:[
  {cap:'Before Java 2, <b>suspend()</b> paused a thread and <b>resume()</b> restarted it. The book counts down two threads and pauses each for one second.',
   to:{zz:{o:1,d:.2},one:{hl:1,d:.2}}},
  {cap:'Problem: a suspended thread <b>keeps its locks</b>, so other threads can <b>deadlock</b>. These methods (and stop()) were deprecated.',
   to:{one:{hl:0},lk:{o:1,d:.2},two:{hl:1,d:.8},dl:{o:1,d:1.2},dp:{o:1,d:1.8}}},
  {cap:'The right way: run() checks a <b>flag</b>. Inside synchronized(this), <b>while (suspendFlag) wait();</b>.',
   to:{title:{text:'Right way: a flag'},one:{o:0},two:{o:0,hl:0},lk:{o:0},zz:{o:0},dl:{o:0},dp:{o:0},fl:{o:1,s:1,d:.2},rn:{o:1,s:1,d:.7}}},
  {cap:'<b>mysuspend()</b> sets the flag true. <b>myresume()</b> sets it false and calls <b>notify()</b> to wake the thread.',
   to:{ms:{o:1,s:1,d:.2},mr:{o:1,s:1,d:.7},wn:{o:1,d:1.3}}}
 ]},
tryit:{sim:'model',intro:'Choose how to pause a thread.',
 inputs:[{id:'m',label:'Method',type:'select',options:['t.suspend() / t.resume()','flag + wait() / notify() inside synchronized','flag + wait() WITHOUT synchronized','t.stop()'],value:1}],
 compute:v=>{const r=[['Deprecated (removed from use in current Java)','A suspended thread keeps its locks; others needing them hang. Can cause serious failures.'],['Recommended','The thread pauses itself at a safe point and releases the monitor while waiting.'],['IllegalMonitorStateException','wait() and notify() must be called while holding the object\'s monitor.'],['Deprecated','Stopping a thread suddenly can leave shared data half-updated. Use a stop flag that run() checks.']][v.m];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Verdict',r[0].split(' ')[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'the book\'s flag version (core parts)',
 html:`<pre class="code">class NewThreadDemo implements Runnable {
    String name; Thread t; boolean suspendFlag;
    NewThreadDemo(String n) {
        name = n; t = new Thread(this, name);
        System.out.println("New thread: " + t);
        suspendFlag = false;
        t.start();
    }
    public void run() {
        try {
            for (int i = 15; i > 0; i--) {
                System.out.println(name + ": " + i);
                Thread.sleep(200);
                synchronized (this) {
                    while (suspendFlag) wait();     // pause here safely
                }
            }
        } catch (InterruptedException e) { System.out.println(name + " interrupted."); }
        System.out.println(name + " exiting.");
    }
    void mysuspend() { suspendFlag = true; }
    synchronized void myresume() { suspendFlag = false; notify(); }
}
// main: ob1.mysuspend(); ... ob1.myresume(); ob2.mysuspend(); ... ob2.myresume(); then join()</pre>`},
compare:{title:'suspend()/resume() vs flag with wait()/notify()',intro:'Same goal, very different safety.',
 items:[{label:'Old way',html:'<pre class="code">ob1.t.<mark class="d">suspend()</mark>;\n...\nob1.t.<mark class="d">resume()</mark>;</pre>',effect:'thread frozen anywhere, still holding locks; deprecated.'},
  {label:'New way',html:'<pre class="code">ob1.<mark class="d">mysuspend()</mark>;   // flag = true\n...\nob1.<mark class="d">myresume()</mark>;    // flag = false; notify()</pre>',effect:'thread checks the flag and wait()s at a safe point, releasing its lock.'}],
 rule:'Never suspend/resume/stop; let run() check a flag.'},
quiz:[{q:'Why was suspend() deprecated?',options:['It can cause serious system failures (it keeps locks)','It is slow','It needs a flag','It only works on main'],answer:0,explain:'Book.',miss:{1:'Not the reason.',2:'No.',3:'No.'},hint:'Failures.'},
 {q:'Which methods does the replacement use?',options:['wait() and notify()','sleep() and yield()','start() and run()','stop() and resume()'],answer:0,explain:'From Object.',miss:{1:'No.',2:'No.',3:'Deprecated.'},hint:'Object class.'},
 {q:'myresume() is synchronized because:',options:['notify() must be called while holding the monitor','it is faster','resume() requires it','it is static'],answer:0,explain:'Otherwise IllegalMonitorStateException.',miss:{1:'No.',2:'Not used.',3:'No.'},hint:'Monitor.'},
 {q:'wait() and notify() are defined in:',options:['Object','Thread','Runnable','System'],answer:0,explain:'Book: "incorporated from Object".',miss:{1:'Inherited from Object.',2:'Only run().',3:'No.'},hint:'Root class.'}],
exam:[{q:'Q. Why are suspend(), resume() and stop() deprecated? What is used instead?',marks:'5 marks',a:`<p>Before Java 2, threads were paused and restarted with <code>suspend()</code> and <code>resume()</code>, and ended with <code>stop()</code>. suspend() was deprecated because it can cause serious system failures: a suspended thread keeps its locks, so other threads can wait forever. resume() is deprecated because it is useless without suspend(). stop() is also deprecated.</p><p><b>Instead</b>, run() regularly checks a flag variable. Example: <code>boolean suspendFlag</code>. Inside run(): <code>synchronized(this) { while(suspendFlag) wait(); }</code>. <code>mysuspend()</code> sets the flag to true; <code>synchronized myresume()</code> sets it to false and calls <code>notify()</code>. wait() and notify() are methods of Object and must be called inside synchronized code.</p>`}]});

L({id:'java:4.4.5',source:'OOP Using Java, Module IV, 4.4.5',
core:`4.4.5 compares a program <b>without</b> and <b>with</b> synchronization. PrintDemo has <code>printCount()</code> that prints "Counter --- 5" down to 1. ThreadDemo <b>extends Thread</b> (and overrides start() to print "Starting ..." and create the thread). Two threads T1 and T2 share one PrintDemo object; main joins both. <b>Without</b> synchronization, the counter lines of the two threads can <b>interleave</b> (book output: 5,4,3,5,2,1,4,...). <b>With</b> synchronization, run() uses a <b>synchronized block</b>: <code>synchronized(PD) { PD.printCount(); }</code>, which locks the shared PrintDemo object, so Thread 1 prints 5..1 and exits, then Thread 2 prints 5..1 and exits. A synchronized <b>block</b> locks a chosen object for just those statements, useful when you cannot or do not want to change the method itself.`,
terms:[['synchronized block','synchronized(obj) { statements } locks obj'],['Interleaving','lines from two threads mixed together'],['Shared object','PD passed to both threads'],['Override start()','the book\'s ThreadDemo redefines start() to create the real thread']],
analogy:{title:'one microphone on stage',
 story:`<p>Two singers (threads) share one microphone (the PrintDemo object). Without rules, they grab it in turns mid-song and the audience hears a mix of two songs. With the rule "<b>hold the mic until your song ends</b>" (synchronized(PD)), one full song plays, then the next.</p>`,
 map:[['Microphone','shared PD object'],['Song','printCount() 5..1'],['Grabbing mid-song','interleaving without sync'],['Hold mic till the end','synchronized(PD) { ... }']],
 limit:'singers can see each other; threads cannot, so the lock must be in the code.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Two threads printing a counter, without and with a synchronized block.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Without synchronization'},
  {id:'pd',kind:'box',x:480,y:130,w:360,h:60,text:'one PrintDemo object',sub:'printCount(): Counter 5 … 1',s:.9,fill:'#e6eef6'},
  {id:'la',kind:'text',x:110,y:250,size:15,text:'T1'},
  {id:'lb',kind:'text',x:110,y:350,size:15,text:'T2'},
  {id:'a5',kind:'box',x:190,y:250,w:46,h:40,text:'5',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'a4',kind:'box',x:250,y:250,w:46,h:40,text:'4',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'a3',kind:'box',x:310,y:250,w:46,h:40,text:'3',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'a2',kind:'box',x:430,y:250,w:46,h:40,text:'2',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'a1',kind:'box',x:490,y:250,w:46,h:40,text:'1',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'b5',kind:'box',x:370,y:350,w:46,h:40,text:'5',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'b4',kind:'box',x:550,y:350,w:46,h:40,text:'4',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'b3',kind:'box',x:610,y:350,w:46,h:40,text:'3',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'b2',kind:'box',x:670,y:350,w:46,h:40,text:'2',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'b1',kind:'box',x:730,y:350,w:46,h:40,text:'1',size:15,o:0,s:.6,fill:'#fff6dc'},
  {id:'mx',kind:'text',x:480,y:440,size:16,text:'lines interleave: 5, 4, 3, 5, 2, 1, 4 …',o:0},
  {id:'sb',kind:'text',x:480,y:440,size:17,text:'synchronized(PD) { PD.printCount(); }',o:0},
  {id:'lk',art:'lock',x:690,y:130,s:.6,o:0}
 ],
 steps:[
  {cap:'Two threads <b>T1</b> and <b>T2</b> share one PrintDemo object, and each prints Counter 5 down to 1.',
   to:{pd:{hl:1,d:.2}}},
  {cap:'Without synchronization, their lines <b>interleave</b>: T2 starts while T1 is still counting.',
   to:{pd:{hl:0},a5:{o:1,s:1,d:.2},a4:{o:1,s:1,d:.5},a3:{o:1,s:1,d:.8},b5:{o:1,s:1,d:1.1},a2:{o:1,s:1,d:1.4},a1:{o:1,s:1,d:1.7},b4:{o:1,s:1,d:2},b3:{o:1,s:1,d:2.3},b2:{o:1,s:1,d:2.6},b1:{o:1,s:1,d:2.9},mx:{o:1,d:3.2}}},
  {cap:'With a <b>synchronized block</b> that locks the shared object, T1 prints 5 to 1 and exits, then T2 prints 5 to 1. Useful when you cannot change the method itself.',
   to:{title:{text:'With a synchronized block'},mx:{o:0},lk:{o:1,d:.2},sb:{o:1,d:.3},b5:{x:550,m:1,d:.5},b4:{x:610,m:1,d:.5},b3:{x:670,m:1,d:.5},b2:{x:730,m:1,d:.5},b1:{x:790,m:1,d:.5},a2:{x:370,m:1,d:.5},a1:{x:430,m:1,d:.5}}}
 ]},
tryit:{sim:'model',intro:'Choose what is locked.',
 inputs:[{id:'l',label:'In run()',type:'select',options:['synchronized(PD) { PD.printCount(); }','synchronized(this) { PD.printCount(); }','PD.printCount();  with printCount() declared synchronized','PD.printCount();  no lock'],value:0}],
 compute:v=>{const r=[['In order','Both threads lock the same shared PD object.'],['May mix','this is each ThreadDemo object: two different locks, so no protection.'],['In order','A synchronized method locks PD too: same effect as the block.'],['May mix','No lock.']][v.l];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Counters',r[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'corrected "with synchronization" program',
 html:`<pre class="code">class PrintDemo {
    public void printCount() {
        for (int i = 5; i > 0; i--) System.out.println("Counter --- " + i);
    }
}
class ThreadDemo extends Thread {
    private Thread t; private String threadName; PrintDemo PD;
    ThreadDemo(String name, PrintDemo pd) { threadName = name; PD = pd; }
    public void run() {
        synchronized (PD) { PD.printCount(); }
        System.out.println("Thread " + threadName + " exiting.");
    }
    public void start() {
        System.out.println("Starting " + threadName);
        if (t == null) { t = new Thread(this, threadName); t.start(); }
    }
}
public class TestThread {
    public static void main(String args[]) throws InterruptedException {
        PrintDemo PD = new PrintDemo();
        ThreadDemo T1 = new ThreadDemo("Thread - 1", PD);
        ThreadDemo T2 = new ThreadDemo("Thread - 2", PD);
        T1.start(); T2.start();
        T1.t.join(); T2.t.join();   // book joins T1/T2 themselves, which were never started as threads
    }
}</pre><p>Note: because the book overrides start(), the real threads are the inner <code>t</code> objects; calling <code>T1.join()</code> as the book does returns at once. Joining <code>T1.t</code> waits correctly.</p>`},
compare:{title:'synchronized method vs synchronized block',intro:'Two ways to take the same lock.',
 items:[{label:'Method',html:'<pre class="code"><mark class="d">synchronized</mark> void printCount() { ... }</pre>',effect:'locks this object for the whole method; you must own the class.'},
  {label:'Block',html:'<pre class="code"><mark class="d">synchronized(PD)</mark> { PD.printCount(); }</pre>',effect:'locks any chosen object, only for these statements; works even if you cannot edit PrintDemo.'}],
 rule:'Lock the shared object; a block lets you choose it and keep the locked part small.'},
quiz:[{q:'In the synchronized version, which object is locked?',options:['the shared PrintDemo PD','each ThreadDemo','main','System.out'],answer:0,explain:'synchronized(PD).',miss:{1:'That would be this.',2:'No.',3:'No.'},hint:'In brackets.'},
 {q:'Without synchronization the output:',options:['may interleave','is always in order','does not compile','prints nothing'],answer:0,explain:'Both threads run printCount() together.',miss:{1:'Not guaranteed.',2:'It compiles.',3:'No.'},hint:'Mixed.'},
 {q:'synchronized(this) inside each ThreadDemo\'s run() would:',options:['not prevent mixing','prevent mixing','deadlock','not compile'],answer:0,explain:'Two different objects, two locks.',miss:{1:'Different locks.',2:'No.',3:'It compiles.'},hint:'Which this?'}],
exam:[{q:'Q. Write a program to show threads with and without synchronization.',marks:'6 marks',a:`<pre class="code">class PrintDemo {
    public void printCount() {
        for (int i = 5; i > 0; i--) System.out.println("Counter --- " + i);
    }
}
class ThreadDemo extends Thread {
    String threadName; PrintDemo PD;
    ThreadDemo(String name, PrintDemo pd) { threadName = name; PD = pd; }
    public void run() {
        synchronized (PD) {          // remove this block for "without synchronization"
            PD.printCount();
        }
        System.out.println("Thread " + threadName + " exiting.");
    }
}
public class TestThread {
    public static void main(String args[]) throws InterruptedException {
        PrintDemo PD = new PrintDemo();
        ThreadDemo T1 = new ThreadDemo("Thread - 1", PD);
        ThreadDemo T2 = new ThreadDemo("Thread - 2", PD);
        T1.start(); T2.start();
        T1.join(); T2.join();
    }
}</pre><p><b>Without synchronization</b> the counters of both threads can mix (5 4 3 5 2 1 4 ...). <b>With</b> the synchronized block on the shared PD object, Thread 1 prints 5 to 1 and exits, then Thread 2 prints 5 to 1 and exits.</p>`}]});
function jApWin(w,h,inner,o){o=o||{};return '<svg viewBox="0 0 '+(w+20)+' '+(h+56)+'" style="max-width:100%;font-family:sans-serif"><rect x="1" y="1" width="'+(w+18)+'" height="'+(h+54)+'" rx="6" fill="#f4efe4" stroke="#333"/><text x="12" y="18" font-size="12">Applet Viewer'+(o.title?': '+o.title:'')+'</text><rect x="10" y="26" width="'+w+'" height="'+h+'" fill="'+(o.bg||'#fff')+'" stroke="#333"/><g transform="translate(10,26)" fill="'+(o.fg||'#222')+'" stroke="'+(o.fg||'#222')+'" font-size="12">'+inner+'</g><text x="12" y="'+(h+46)+'" font-size="11" fill="#555">'+(o.status||'Applet started.')+'</text></svg>';}
function jTxt(s,x,y){return '<text x="'+x+'" y="'+y+'" stroke="none">'+s+'</text>';}

L({id:'java:5.1.1',source:'OOP Using Java, Module V introduction, 5.1 and 5.1.1',
core:`Module V intro: Java 1.0 (23 Jan 1996) supported only CUI (character) programs. To compete with Visual Basic for GUI work, Java quickly added <b>AWT (Abstract Window Toolkit)</b>, which uses the operating system's own components, so they look different on each platform and lack advanced features. Sun later worked with Netscape to create <b>Swing</b>, whose components are drawn by Java itself: platform-independent and more advanced than AWT. 5.1: an <b>applet</b> is a small Java program embedded in a web page and run inside a browser; it extends <code>java.applet.Applet</code> and can do graphics, animation and user interaction. 5.1.1: two types: <b>AWT-based</b> applets (extend <b>Applet</b>) and <b>Swing-based</b> applets (extend <b>JApplet</b>, which is a subclass of Applet). Applets are downloaded from an Internet server, run automatically as part of a web document, and have <b>restricted access</b> to resources (no virus risk). Simple applet: imports <code>java.awt.*</code> and <code>java.applet.*</code>; <code>public class SimpleApplet extends Applet</code>; overrides <code>paint(Graphics g)</code> and calls <code>g.drawString("A Simple Java Applet", 10, 10)</code>; (0,0) is the top-left corner. An applet has <b>no main()</b>; it starts when its class name is given to a browser or applet viewer. Run it (1) in a Java-compatible browser via an HTML file with <code>&lt;applet code="SimpleApplet" width=300 height=80&gt;</code>, or (2) with <code>appletviewer RunApp.html</code>; tip: put the APPLET tag in a comment at the top of the source file and run <code>appletviewer SimpleApplet.java</code>. <i>Today:</i> applets were deprecated in Java 9, appletviewer was removed in Java 11, and browsers no longer run them, but they are in your syllabus.`,
terms:[['Applet','small Java program run inside a web page'],['AWT','Abstract Window Toolkit: GUI classes using OS components'],['Swing','GUI classes drawn by Java; JApplet'],['paint(Graphics g)','called whenever the applet must redraw'],['drawString(msg, x, y)','draw text with its baseline at x, y'],['appletviewer','JDK tool to run applets in a window']],
analogy:{title:'a poster with a TV screen built in',
 story:`<p>A normal Java program is a <b>DVD player</b>: you switch it on yourself (main). An applet is a <b>small screen built into a poster</b> (web page): it switches on when someone looks at the poster, it draws on its own area (width x height), and it is not allowed to open your cupboards (restricted access to your files).</p>`,
 map:[['Poster','HTML web page'],['Built-in screen','applet area (width, height)'],['Turns on when viewed','browser or appletviewer starts the applet'],['No power button','no main()'],['Cannot open cupboards','security restrictions']],
 limit:'today browsers no longer show these screens; Java GUIs now run as normal desktop programs.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. From CUI to AWT and Swing, and what an applet is.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'From text screens to GUIs'},
  {id:'j1',kind:'box',x:170,y:200,w:240,h:70,text:'Java 1.0 (1996)',sub:'CUI only: text',o:0,s:.6,fill:'#efe6d4'},
  {id:'aw',kind:'box',x:480,y:200,w:240,h:70,text:'AWT',sub:'uses the OS\'s components',o:0,s:.6,fill:'#e6eef6'},
  {id:'sw',kind:'box',x:790,y:200,w:240,h:70,text:'Swing',sub:'drawn by Java itself',o:0,s:.6,fill:'#eaf2e6'},
  {id:'k1',kind:'flow',from:'j1',to:'aw',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'k2',kind:'flow',from:'aw',to:'sw',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'at',kind:'text',x:480,y:300,size:13,text:'looks different per platform',o:0},
  {id:'st',kind:'text',x:790,y:300,size:13,text:'platform-independent, more advanced',o:0},
  {id:'sv',art:'server',x:160,y:240,s:.9,o:0,label:'web server',ly:66},
  {id:'br',art:'laptop',x:520,y:240,s:1.2,o:0,label:'browser runs the applet',ly:54},
  {id:'dl',kind:'flow',from:'sv',to:'br',art:'doc',n:1,period:1.8,arc:-40,o:0},
  {id:'sh',art:'shield',x:800,y:240,s:.9,o:0,label:'restricted access: safe',ly:62},
  {id:'ty',kind:'text',x:480,y:380,size:15,text:'AWT applets extend Applet · Swing applets extend JApplet',o:0},
  {id:'cd',kind:'frame',x:300,y:250,w:420,h:180,o:0},
  {id:'c1',kind:'text',x:300,y:190,size:15,text:'public class SimpleApplet extends Applet {',o:0},
  {id:'c2',kind:'text',x:300,y:240,size:15,text:'  public void paint(Graphics g) {',o:0},
  {id:'c3',kind:'text',x:300,y:290,size:15,text:'    g.drawString("A Simple Java Applet", 10, 10);',o:0},
  {id:'win',kind:'frame',x:760,y:250,w:280,h:160,o:0},
  {id:'wt',kind:'text',x:700,y:190,size:14,text:'A Simple Java Applet',o:0},
  {id:'or',kind:'text',x:640,y:350,size:12,text:'(0,0) top-left',o:0},
  {id:'nm',kind:'text',x:480,y:400,size:15,text:'no main() · run in a browser or with appletviewer',o:0},
  {id:'tg',kind:'text',x:480,y:440,size:14,text:'<applet code="SimpleApplet" width=300 height=80>',o:0}
 ],
 steps:[
  {cap:'Java 1.0 supported only text (CUI) programs. <b>AWT</b> added GUIs using the OS\'s own components. Later <b>Swing</b> drew components in Java itself, the same on every platform.',
   to:{j1:{o:1,s:1,d:.2},k1:{o:1,d:.6},aw:{o:1,s:1,d:.9},at:{o:1,d:1.2},k2:{o:1,d:1.5},sw:{o:1,s:1,d:1.8},st:{o:1,d:2.1}}},
  {cap:'An <b>applet</b> is a small Java program in a web page. It is downloaded from a server, runs in the browser, and has <b>restricted access</b>, so it is safe.',
   to:{title:{text:'What is an applet?'},j1:{o:0},aw:{o:0},sw:{o:0},k1:{o:0},k2:{o:0},at:{o:0},st:{o:0},sv:{o:1,d:.2},br:{o:1,d:.4},dl:{o:1,d:.7},sh:{o:1,d:1.3},ty:{o:1,d:1.8}}},
  {cap:'A simple applet overrides <b>paint()</b> and calls <b>drawString()</b>. It has <b>no main()</b>; a browser or appletviewer starts it from an applet tag.',
   to:{title:{text:'A simple applet'},sv:{o:0},br:{o:0},dl:{o:0},sh:{o:0},ty:{o:0},cd:{o:1,d:.2},c1:{o:1,d:.3},c2:{o:1,d:.6},c3:{o:1,d:.9},win:{o:1,d:1.3},wt:{o:1,d:1.6},or:{o:1,d:1.8},nm:{o:1,d:2.2},tg:{o:1,d:2.6}}}
 ]},
tryit:{sim:'model',intro:'How will this applet run?',
 inputs:[{id:'k',label:'You try',type:'select',options:['java SimpleApplet','appletviewer RunApp.html (APPLET tag inside)','appletviewer SimpleApplet.java (tag in a comment at top)','Open RunApp.html in a Java-enabled browser'],value:0}],
 compute:v=>{const r=[['Error: Main method not found in class SimpleApplet','Applets have no main(); the java launcher needs one.'],['Applet window opens','The viewer reads the APPLET tag and runs the class.'],['Applet window opens','The viewer finds the tag in the comment: quick testing.'],['Applet shows in the page','The browser loads the class named in CODE. (Old browsers only.)']][v.k];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Result',r[0].startsWith('Error')?'Error':'Runs','']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'the book\'s applet with the test comment',
 html:`<pre class="code">import java.awt.*;
import java.applet.*;
/*
&lt;applet code="SimpleApplet" width=300 height=80&gt;
&lt;/applet&gt;
*/
public class SimpleApplet extends Applet {
    public void paint(Graphics g) {
        g.drawString("A Simple Java Applet", 10, 10);
    }
}</pre><pre class="out">C:\\&gt; javac SimpleApplet.java
C:\\&gt; appletviewer SimpleApplet.java
(window 300 x 80 showing: A Simple Java Applet)</pre><p>The book names the class SimpleAppletdemo but the tag says SimpleApplet; the names must match.</p>`},
compare:{title:'AWT applet vs Swing applet',intro:'Two kinds named in 5.1.1.',
 items:[{label:'AWT',html:'<pre class="code">import java.applet.*;\nclass A extends <mark class="d">Applet</mark></pre>',effect:'uses OS components; simple; available since Java 1.0.'},
  {label:'Swing',html:'<pre class="code">import javax.swing.*;\nclass A extends <mark class="d">JApplet</mark></pre>',effect:'components drawn by Java; richer and easier UI; JApplet inherits everything from Applet.'}],
 rule:'Simple UI → AWT applet. Richer UI → Swing JApplet.'},
quiz:[{q:'Every applet must be a subclass of:',options:['Applet','Thread','Frame','Object only'],answer:0,explain:'java.applet.Applet (JApplet also extends it).',miss:{1:'No.',2:'That is for windows.',3:'Must be Applet.'},hint:'Its own name.'},
 {q:'Where does an applet start?',options:['main()','When its class is loaded by a browser or applet viewer','static block','constructor only'],answer:1,explain:'No main().',miss:{0:'Applets have no main.',2:'No.',3:'Not the entry point.'},hint:'No main.'},
 {q:'In drawString(msg, 10, 10), (0,0) is:',options:['top-left corner','centre','bottom-left','bottom-right'],answer:0,explain:'Java window coordinates.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Top-left.'},
 {q:'Swing applets extend:',options:['JApplet','Applet directly','Frame','Panel'],answer:0,explain:'JApplet.',miss:{1:'That is AWT.',2:'No.',3:'No.'},hint:'J.'}],
exam:[{q:'Q. What is an applet? How is it different from AWT and Swing applets?',marks:'4 marks',a:'<p>An applet is a small Java program that is downloaded from a server and runs inside a web page in a browser or in an applet viewer. It extends the Applet class, has no main() method, and has restricted access to the local system for security.</p><p>Two types: (1) <b>AWT-based applets</b> extend Applet and use AWT components (platform-dependent). (2) <b>Swing-based applets</b> extend JApplet and use Swing components, which are drawn by Java, more advanced and easier to use. JApplet is a subclass of Applet.</p>'},
 {q:'Q. Write a simple applet and explain how to run it.',marks:'5 marks',a:`<pre class="code">import java.awt.*;
import java.applet.*;
/* &lt;applet code="SimpleApplet" width=300 height=80&gt; &lt;/applet&gt; */
public class SimpleApplet extends Applet {
    public void paint(Graphics g) {
        g.drawString("A Simple Java Applet", 10, 10);
    }
}</pre><p>java.awt gives the Graphics class; java.applet gives Applet. paint() is overridden and called whenever the applet must redraw. drawString() prints text at x = 10, y = 10 (top-left is 0,0). There is no main().</p><p><b>To run:</b> compile with javac, then (1) open an HTML file containing the APPLET tag in a Java-enabled browser, or (2) run <code>appletviewer RunApp.html</code> or <code>appletviewer SimpleApplet.java</code> (tag in comment).</p>`}]});

L({id:'java:5.1.2',source:'OOP Using Java, Module V, 5.1.2',
core:`5.1.2: the applet <b>life cycle</b> methods: (1) <b>init()</b>: called first and <b>only once</b>; initialise variables. (2) <b>start()</b>: called after init(), and again each time the applet's page is shown, so if the user leaves the page and comes back, the applet resumes from start(). (3) <b>paint(Graphics g)</b>: called whenever the output must be redrawn (window minimised and restored, uncovered by another window) and when the applet starts. (4) <b>stop()</b>: called when the browser leaves the page; use it to suspend threads not needed while the applet is not visible. (5) <b>destroy()</b>: called when the applet is removed from memory; free resources. <b>stop() is always called before destroy().</b> Book program Triangledemo (extends JApplet) computes three triangle corners in init(), prints each method name as it is called ("init", "start", "paint 1", "paint 2" ...) and draws the triangle with three drawLine() calls.`,
terms:[['init()','one-time setup'],['start()','begin or resume; called many times'],['paint(Graphics)','redraw the output'],['stop()','page left; pause work'],['destroy()','final clean-up before removal']],
analogy:{title:'a shop\'s day',
 story:`<p>The shop is <b>built and stocked once</b> (init). Each morning the shutter <b>opens</b> (start). Whenever the display is disturbed, staff <b>rearrange it</b> (paint). In the evening the shutter <b>closes</b> (stop) but the stock stays. When the shop is <b>closed down for good</b>, everything is cleared out (destroy); the shutter is always closed before that.</p>`,
 map:[['Built and stocked once','init()'],['Shutter opens each morning','start()'],['Rearranging the display','paint()'],['Shutter closes','stop()'],['Shop closed for good','destroy()']],
 limit:'a shop decides its own hours; an applet\'s methods are called by the browser, never by your code.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The five applet life-cycle methods and when each is called.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Applet life cycle'},
  {id:'i',kind:'box',x:130,y:200,w:170,h:66,text:'init()',sub:'once: set up',s:.9,fill:'#e6eef6'},
  {id:'s',kind:'box',x:350,y:200,w:170,h:66,text:'start()',sub:'page shown',s:.9,fill:'#eaf2e6'},
  {id:'p',kind:'box',x:570,y:200,w:170,h:66,text:'paint(g)',sub:'redraw',s:.9,fill:'#fff6dc'},
  {id:'st',kind:'box',x:570,y:360,w:170,h:66,text:'stop()',sub:'page left',s:.9,fill:'#f8e3dc'},
  {id:'d',kind:'box',x:830,y:360,w:170,h:66,text:'destroy()',sub:'free memory',s:.9,fill:'#efe6d4'},
  {id:'tk',art:'dot',x:130,y:150,s:1.4},
  {id:'ret',kind:'text',x:350,y:410,size:14,text:'user comes back → start() again',o:0},
  {id:'rp',kind:'text',x:570,y:120,size:14,text:'minimised + restored, uncovered → paint again',o:0},
  {id:'sb',kind:'text',x:700,y:460,size:14,text:'stop() always runs before destroy()',o:0},
  {id:'tri',kind:'text',x:480,y:470,size:14,text:'book Triangledemo prints: init · start · paint 1 · paint 2 …',o:0}
 ],
 steps:[
  {cap:'<b>init()</b> is called first and <b>only once</b>, to set up variables.',
   to:{i:{hl:1,d:.2}}},
  {cap:'<b>start()</b> runs after init(), and again <b>each time the page is shown</b>. <b>paint(g)</b> draws the output, and runs again whenever it must be redrawn.',
   to:{i:{hl:0},tk:{x:350,m:1,d:.2},s:{hl:1,d:1.2},p:{hl:1,d:2.4},rp:{o:1,d:2.6}}},
  {cap:'<b>stop()</b> runs when the user leaves the page; suspend threads here. If the user returns, <b>start()</b> runs again.',
   to:{s:{hl:0},p:{hl:0},tk:{x:570,y:310,m:1,d:.2},st:{hl:1,d:1.2},ret:{o:1,d:1.6}}},
  {cap:'<b>destroy()</b> runs when the applet is removed from memory. <b>stop()</b> is always called before it.',
   to:{st:{hl:0},tk:{x:830,y:310,m:1,d:.2},d:{hl:1,d:1.2},sb:{o:1,d:1.5},tri:{o:1,d:2}}}
 ]},
tryit:{sim:'model',intro:'Choose what the user does. Triangledemo prints a line for every life-cycle call.',
 inputs:[{id:'a',label:'User actions after opening the page',type:'select',options:['Just looks','Minimises and restores the window','Goes to another page and comes back','Closes the browser','Minimise/restore, then leave and return, then close'],value:0}],
 compute:v=>{const seq=[['init','start','paint 1'],['init','start','paint 1','paint 2'],['init','start','paint 1','stop','start','paint 2'],['init','start','paint 1','stop','destroy'],['init','start','paint 1','paint 2','stop','start','paint 3','stop','destroy']][v.a];
  const pts='100,19 170,140 30,140';
  return{svg:'<div style="display:flex;gap:12px;flex-wrap:wrap"><pre class="out">'+seq.join('\n')+'</pre>'+jApWin(200,170,'<polygon points="'+pts+'" fill="none" stroke-width="1.5"/>',{title:'Triangledemo'})+'</div>',outs:[['init() calls','1',''],['paint() calls',String(seq.filter(s=>s.startsWith('paint')).length),'']],note:'init() is always once; start() and paint() repeat; stop() comes before destroy().'};}},
example:{title:'a life-cycle logger applet',
 html:`<pre class="code">import java.awt.*;
import java.applet.*;
public class Life extends Applet {
    String log = "";
    public void init()    { log += "init "; }
    public void start()   { log += "start "; }
    public void stop()    { log += "stop "; }
    public void destroy() { System.out.println("destroy"); }
    public void paint(Graphics g) {
        log += "paint ";
        g.drawString(log, 10, 20);
    }
}</pre><pre class="out">(applet shows) init start paint
(after leaving and returning) init start paint stop start paint</pre>`},
compare:{title:'init() vs start()',intro:'Both run at the beginning; only one repeats.',
 items:[{label:'init()',html:'<p>Called <mark class="d">once</mark> when loaded</p>',effect:'set up variables, colours, read parameters.'},
  {label:'start()',html:'<p>Called <mark class="d">every time</mark> the page is shown</p>',effect:'start or resume threads and animation.'}],
 rule:'Once → init(). Every visit → start(). Leaving → stop().'},
quiz:[{q:'Which life-cycle method is called only once at the beginning?',options:['init()','start()','paint()','stop()'],answer:0,explain:'One-time setup.',miss:{1:'Repeats.',2:'Repeats.',3:'No.'},hint:'Initialise.'},
 {q:'User minimises and restores the window. Which runs?',options:['paint()','init()','destroy()','main()'],answer:0,explain:'Output must be redrawn.',miss:{1:'Only once.',2:'No.',3:'No main.'},hint:'Redraw.'},
 {q:'Which is always called before destroy()?',options:['stop()','start()','paint()','init()'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Stop first.'},
 {q:'User leaves the page and returns. Order?',options:['stop, start, paint','destroy, init','start, stop','init, start'],answer:0,explain:'start() is called again, then paint().',miss:{1:'Not destroyed.',2:'Reversed.',3:'init is once.'},hint:'Resume.'}],
exam:[{q:'Q. Explain the life cycle of an applet.',marks:'6 marks',a:`<p>An applet goes through these methods, which are called by the browser or applet viewer:</p><p><b>1. init():</b> first method; called only once; used to initialise variables. <code>public void init() { }</code></p><p><b>2. start():</b> called after init() and every time the applet's page is displayed; restarts a stopped applet.</p><p><b>3. paint(Graphics g):</b> called whenever the applet's output must be redrawn, e.g. window minimised and restored or uncovered, and when the applet starts.</p><p><b>4. stop():</b> called when the browser leaves the page; used to suspend threads.</p><p><b>5. destroy():</b> called when the applet is removed from memory; frees resources. stop() is always called before destroy().</p><p>(Diagram: init → start → paint; start ⇄ stop; stop → destroy.)</p>`}]});

L({id:'java:5.1.3',source:'OOP Using Java, Module V, 5.1.3',
core:`5.1.3 covers other Applet methods. <b>getDocumentBase()</b> returns the URL of the folder holding the HTML page; <b>getCodeBase()</b> returns the URL of the folder the applet's .class came from. <b>AppletContext</b> (from <code>getAppletContext()</code>) describes the applet's running environment; its <b>showDocument(URL)</b> shows another page and <b>showDocument(URL, where)</b> shows it in a named frame/window (it returns nothing and throws nothing on failure). AppletContext table: getApplet(name), getApplets(), getAudioClip(url), getImage(url), getStream(key), getStreamKeys(), setStream(key, strm), showDocument, showStatus(str). <b>getParameter(name)</b> reads a PARAM from the APPLET tag as a String (convert numbers yourself). <b>showStatus(str)</b> writes to the browser's status bar (good for hints and debugging). <b>setBackground(Color)</b> / <b>setForeground(Color)</b> (from Component; best in init()) and <b>getBackground()</b> / <b>getForeground()</b>; Color constants: black, blue, cyan, darkGray, gray, green, lightGray, magenta, orange, pink, red, white, yellow. Sample applet prints "Inside init( ) -- Inside start( ) -- Inside paint( )." <b>repaint()</b> asks for paint() to be called again; the banner applet uses a thread that rotates a string every 250 ms and calls repaint(). <b>AudioClip</b>: play(), stop(), loop(); load with getAudioClip(). (Book correction: in Bases, <code>drawString(msg, ...)</code> should be <code>drawString(i, ...)</code>.)`,
terms:[['getDocumentBase()','URL of the HTML page\'s folder'],['getCodeBase()','URL of the .class file\'s folder'],['AppletContext','interface for the browser environment'],['showStatus()','text in the status bar'],['getParameter()','read a PARAM value as String'],['repaint()','request a fresh paint()'],['AudioClip','play(), stop(), loop()']],
analogy:{title:'a stall at a fair',
 story:`<p>Your stall (applet) knows the <b>fair's address</b> (document base) and the <b>warehouse address</b> your stock came from (code base). The fair organiser (<b>AppletContext</b>) can send visitors to another stall (showDocument) or announce a message on the loudspeaker (showStatus). Your banner can be repainted in new colours (setBackground, setForeground, repaint).</p>`,
 map:[['Fair address','getDocumentBase()'],['Warehouse address','getCodeBase()'],['Organiser','AppletContext'],['Send visitors elsewhere','showDocument(url)'],['Loudspeaker','showStatus()'],['Repainting the banner','repaint() → paint()']],
 limit:'a loudspeaker always works; some applet viewers ignore showDocument.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Other useful Applet methods: URLs, AppletContext, parameters, status bar, colours, repaint and audio.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Where am I?'},
  {id:'hp',art:'doc',x:250,y:230,s:1,label:'page.html',ly:62},
  {id:'cl',art:'doc',x:700,y:230,s:1,label:'MyApplet.class',ly:62},
  {id:'db',kind:'text',x:250,y:320,size:15,text:'getDocumentBase(): folder of the HTML page',o:0},
  {id:'cb',kind:'text',x:700,y:320,size:15,text:'getCodeBase(): folder of the .class',o:0},
  {id:'ap',art:'laptop',x:230,y:240,s:1.1,o:0,label:'browser = AppletContext',ly:56},
  {id:'sd',kind:'text',x:640,y:180,size:15,text:'showDocument(url) → another page',o:0},
  {id:'ss',kind:'text',x:640,y:230,size:15,text:'showStatus("hint") → status bar',o:0},
  {id:'gp',kind:'text',x:640,y:280,size:15,text:'getParameter("name") → String from PARAM',o:0},
  {id:'gi',kind:'text',x:640,y:330,size:15,text:'getImage · getAudioClip · getApplet',o:0},
  {id:'win',kind:'box',x:300,y:250,w:300,h:160,text:'',o:0,s:.6,fill:'#d6f0f2'},
  {id:'bgt',kind:'text',x:300,y:360,size:14,text:'setBackground(Color.cyan) · setForeground(Color.red)',o:0},
  {id:'bn',kind:'text',x:300,y:250,size:18,text:'A Simple Moving Banner',o:0},
  {id:'rp',kind:'text',x:720,y:220,size:15,text:'a thread rotates the text every 250 ms',o:0},
  {id:'rp2',kind:'text',x:720,y:260,size:15,text:'then calls repaint() → paint() again',o:0},
  {id:'au',kind:'text',x:720,y:330,size:15,text:'AudioClip: play() · stop() · loop()',o:0}
 ],
 steps:[
  {cap:'<b>getDocumentBase()</b> gives the folder of the HTML page; <b>getCodeBase()</b> gives the folder the applet\'s class came from.',
   to:{db:{o:1,d:.3},cb:{o:1,d:.9}}},
  {cap:'<b>AppletContext</b> is the browser environment. Use it to <b>showDocument()</b>, <b>showStatus()</b>, and read <b>PARAM</b> values with getParameter() (always a String).',
   to:{title:{text:'AppletContext and parameters'},hp:{o:0},cl:{o:0},db:{o:0},cb:{o:0},ap:{o:1,d:.2},sd:{o:1,d:.5},ss:{o:1,d:.9},gp:{o:1,d:1.3},gi:{o:1,d:1.7}}},
  {cap:'<b>setBackground</b> and <b>setForeground</b> set colours (best in init()). <b>repaint()</b> asks for paint() again; a banner thread rotates text every 250 ms. <b>AudioClip</b> plays sound.',
   to:{title:{text:'Colours, repaint, sound'},ap:{o:0},sd:{o:0},ss:{o:0},gp:{o:0},gi:{o:0},win:{o:1,s:1,d:.2},bn:{o:1,d:.5},bgt:{o:1,d:.8},rp:{o:1,d:1.2},rp2:{o:1,d:1.6},au:{o:1,d:2.1}}}
 ]},
tryit:{sim:'model',intro:'Set colours in init() like the Sample applet.',
 inputs:[{id:'b',label:'setBackground',type:'select',options:['Color.cyan','Color.white','Color.yellow','Color.blue','Color.lightGray'],value:0},{id:'f',label:'setForeground',type:'select',options:['Color.red','Color.black','Color.blue','Color.magenta','Color.white'],value:0},{id:'r',label:'Times paint() has run',min:1,max:3,step:1,value:1}],
 compute:v=>{const B=['#00ffff','#ffffff','#ffff00','#0000ff','#c0c0c0'],F=['#ff0000','#000000','#0000ff','#ff00ff','#ffffff'];let a='Inside init( ) -- Inside start( ) --';for(let i=0;i<v.r;i++)a+=' Inside paint( ).';
  return{svg:jApWin(430,50,jTxt(a,10,30),{bg:B[v.b],fg:F[v.f],title:'Sample'}),outs:[['Contrast',(v.b===3&&v.f===2)||(v.b===1&&v.f===4)?'unreadable':'readable','']],note:'paint() adds to the string each time it runs, so the text grows if the window is redrawn. Colours are best set in init().'};}},
example:{title:'parameters and status bar',
 html:`<pre class="code">import java.awt.*;
import java.applet.*;
/*
&lt;applet code="Greet" width=300 height=60&gt;
&lt;param name="who" value="Sangam"&gt;
&lt;param name="times" value="3"&gt;
&lt;/applet&gt;
*/
public class Greet extends Applet {
    String who; int times;
    public void init() {
        who = getParameter("who");
        times = Integer.parseInt(getParameter("times"));   // String to int
        setBackground(Color.yellow);
    }
    public void paint(Graphics g) {
        g.drawString("Hello " + who + " x" + times, 20, 30);
        showStatus("Code base: " + getCodeBase());
    }
}</pre>`},
compare:{title:'getDocumentBase() vs getCodeBase()',intro:'Two folders that may differ.',
 items:[{label:'Document base',html:'<pre class="code">get<mark class="d">Document</mark>Base()</pre>',effect:'folder of the HTML page that started the applet.'},
  {label:'Code base',html:'<pre class="code">get<mark class="d">Code</mark>Base()</pre>',effect:'folder the applet\'s .class file was loaded from (set by CODEBASE).'}],
 rule:'Page folder → document base. Class folder → code base.'},
quiz:[{q:'Which method writes a message to the browser\'s status bar?',options:['showStatus()','drawString()','showDocument()','getParameter()'],answer:0,explain:'Status window.',miss:{1:'Draws in the applet.',2:'Opens a page.',3:'Reads a param.'},hint:'Status.'},
 {q:'getParameter() returns:',options:['a String','an int','a boolean','a URL'],answer:0,explain:'Convert numbers yourself.',miss:{1:'Must convert.',2:'Must convert.',3:'No.'},hint:'Text.'},
 {q:'Which interface has showDocument()?',options:['AppletContext','Runnable','AudioClip','Graphics'],answer:0,explain:'Get it with getAppletContext().',miss:{1:'No.',2:'play/stop/loop.',3:'Drawing.'},hint:'Context.'},
 {q:'AudioClip methods:',options:['play, stop, loop','start, run','init, destroy','open, close'],answer:0,explain:'Book.',miss:{1:'Thread.',2:'Life cycle.',3:'No.'},hint:'Music.'}],
exam:[{q:'Q. Explain getDocumentBase(), getCodeBase(), showStatus() and getParameter().',marks:'4 marks',a:'<p><b>getDocumentBase()</b>: returns the URL of the directory containing the HTML file that started the applet. <b>getCodeBase()</b>: returns the URL of the directory from which the applet\'s class file was loaded. <b>showStatus(String)</b>: displays a message in the status window of the browser or applet viewer; useful for hints and debugging. <b>getParameter(String name)</b>: returns the value of a PARAM given in the APPLET tag, as a String; numbers must be converted (e.g. Integer.parseInt).</p>'},
 {q:'Q. How do you set colours in an applet?',marks:'3 marks',a:'<p>Use <code>void setBackground(Color c)</code> and <code>void setForeground(Color c)</code> (defined in Component), usually in init(). Read them with getBackground() and getForeground(). Colours come from Color constants: Color.black, blue, cyan, darkGray, gray, green, lightGray, magenta, orange, pink, red, white, yellow. Example: <code>setBackground(Color.cyan); setForeground(Color.red);</code></p>'}]});

L({id:'java:5.1.4',source:'OOP Using Java, Module V, 5.1.4',
core:`5.1.4: a <b>Java application</b> is a program that runs on the operating system with the help of the JVM; it does not need a GUI. A <b>Java applet</b> is a program embedded in a web page with the APPLET or OBJECT tag, hosted on a web server, and run in the browser on the user's side; it makes websites lively. Differences (book table): <b>Meaning</b>: application runs independently; applet needs another program (browser/viewer). <b>main()</b>: application starts at main() (mandatory); applet starts with init(), no main(). <b>Execution</b>: application needs the JRE; applet needs browser APIs, cannot run alone. <b>Installation</b>: application must be installed; applet needs no prior installation. <b>Communication with servers</b>: application can talk to other servers; applet cannot effectively. <b>Read/write</b>: application can read and write local files; applet cannot. <b>Restrictions</b>: application can access local data; applet cannot. <b>Security</b>: application is more trusted; applet less trusted, strict restrictions.`,
terms:[['Application','stand-alone Java program with main()'],['Applet','Java program inside a web page'],['Sandbox','restricted area an applet runs in'],['JRE','Java Runtime Environment']],
analogy:{title:'your own car vs a taxi ride',
 story:`<p>An <b>application</b> is your own car: you buy and install it (installation), start it with your key (main), and can drive anywhere, including into your garage (local files). An <b>applet</b> is a taxi ride booked from a website: no buying needed, it starts when the booking page says so (init), and the driver is <b>not allowed into your house</b> (no local files) because you trust them less.</p>`,
 map:[['Own car','application'],['Ignition key','main()'],['Taxi via a website','applet in a browser'],['Booking starts it','init()'],['Not allowed into the house','no local file access'],['Trust','security level']],
 limit:'taxis still exist; browser applets do not run any more in modern browsers.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Java application vs Java applet.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Application vs applet'},
  {id:'ap',art:'pc',x:265,y:140,s:1,label:'Application: runs on the OS + JVM',ly:56},
  {id:'al',art:'laptop',x:695,y:140,s:1,label:'Applet: inside a web page',ly:56},
  {id:'r1a',kind:'text',x:265,y:240,size:15,text:'starts at main()',o:0},
  {id:'r1b',kind:'text',x:695,y:240,size:15,text:'starts at init(), no main()',o:0},
  {id:'r2a',kind:'text',x:265,y:280,size:15,text:'needs the JRE, must be installed',o:0},
  {id:'r2b',kind:'text',x:695,y:280,size:15,text:'needs a browser, no install',o:0},
  {id:'r3a',kind:'text',x:265,y:320,size:15,text:'talks to other servers',o:0},
  {id:'r3b',kind:'text',x:695,y:320,size:15,text:'cannot, effectively',o:0},
  {id:'r4a',kind:'text',x:265,y:360,size:15,text:'reads + writes local files',o:0},
  {id:'r4b',kind:'text',x:695,y:360,size:15,text:'cannot touch local files',o:0},
  {id:'r5a',kind:'text',x:265,y:400,size:15,text:'more trusted',o:0},
  {id:'r5b',kind:'text',x:695,y:400,size:15,text:'less trusted, strict rules',o:0},
  {id:'lk',art:'lock',x:880,y:380,s:.6,o:0}
 ],
 steps:[
  {cap:'An <b>application</b> runs on the operating system with the JVM. An <b>applet</b> is embedded in a web page and runs in the user\'s browser.',
   to:{ap:{hl:1,d:.2},al:{hl:1,d:.8}}},
  {cap:'An application starts at <b>main()</b> and must be installed with the JRE. An applet starts at <b>init()</b>, has no main(), and needs no install.',
   to:{ap:{hl:0},al:{hl:0},r1a:{o:1,d:.2},r1b:{o:1,d:.5},r2a:{o:1,d:.9},r2b:{o:1,d:1.2}}},
  {cap:'An application can talk to other servers and read and write local files, and is more trusted. An applet cannot, and runs under <b>strict security rules</b>.',
   to:{r3a:{o:1,d:.2},r3b:{o:1,d:.5},r4a:{o:1,d:.9},r4b:{o:1,d:1.2},r5a:{o:1,d:1.6},r5b:{o:1,d:1.9},lk:{o:1,d:2.2}}}
 ]},
tryit:{sim:'model',intro:'Your task: which kind of program fits?',
 inputs:[{id:'t',label:'Task',type:'select',options:['A billing program that saves invoices to the shop PC','A small animated clock shown on a 1990s web page','A tool that copies files between folders','A quiz game visitors play on a website (old Java days)'],value:0}],
 compute:v=>{const r=[['Application','Needs local file write access.'],['Applet','Lives in a web page; no installation.'],['Application','Applets cannot read or write local files.'],['Applet','Runs in the browser for every visitor.']][v.t];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Choose',r[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'same message, two forms',
 html:`<pre class="code">// Application
public class HelloApp {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}

// Applet
import java.awt.*; import java.applet.*;
public class HelloApplet extends Applet {
    public void paint(Graphics g) { g.drawString("Hello", 20, 20); }
}</pre><p>Application: <code>java HelloApp</code> prints to the console. Applet: loaded by a browser/appletviewer and draws in its area.</p>`},
compare:{title:'application vs applet (book table)',intro:'Key rows.',
 items:[{label:'Application',html:'<p>Start: <mark class="d">main()</mark><br>Install: needed<br>Local files: yes<br>Security: more trusted</p>',effect:'stand-alone, needs JRE.'},
  {label:'Applet',html:'<p>Start: <mark class="d">init()</mark><br>Install: not needed<br>Local files: no<br>Security: less trusted</p>',effect:'runs in a browser/viewer.'}],
 rule:'Stand-alone with main → application. Inside a web page → applet.'},
quiz:[{q:'Which needs a main() method?',options:['Application','Applet','Both','Neither'],answer:0,explain:'Applets use init().',miss:{1:'No main.',2:'Applets do not.',3:'Applications do.'},hint:'Stand-alone.'},
 {q:'Which cannot read local files?',options:['Applet','Application','Both','Neither'],answer:0,explain:'Security restriction.',miss:{1:'It can.',2:'Applications can.',3:'Applets cannot.'},hint:'Sandbox.'},
 {q:'Which needs no prior installation?',options:['Applet','Application','Both','Neither'],answer:0,explain:'Downloaded with the page.',miss:{1:'Must be installed.',2:'No.',3:'No.'},hint:'Web page.'}],
exam:[{q:'Q. Differentiate between a Java application and a Java applet.',marks:'5 marks',a:`<table><tr><th>Parameter</th><th>Application</th><th>Applet</th></tr><tr><td>Meaning</td><td>Program executed independently on a computer</td><td>Small program that runs inside another program (browser)</td></tr><tr><td>main()</td><td>Execution starts from main(); mandatory</td><td>Starts with init(); no main()</td></tr><tr><td>Execution</td><td>Needs JRE</td><td>Needs browser APIs; cannot run alone</td></tr><tr><td>Installation</td><td>Must be installed</td><td>No installation needed</td></tr><tr><td>Servers</td><td>Can communicate with other servers</td><td>Cannot effectively</td></tr><tr><td>Files</td><td>Can read/write local files</td><td>Cannot</td></tr><tr><td>Security</td><td>More trusted</td><td>Less trusted, strict restrictions</td></tr></table>`}]});

L({id:'java:5.1.5',source:'OOP Using Java, Module V, 5.1.5',
core:`5.1.5: the <b>APPLET tag</b> starts an applet from an HTML page or an applet viewer. An applet viewer runs each APPLET tag in a separate window; a browser can show many applets on one page. Full form: <code>&lt;APPLET [CODEBASE=url] CODE=appletFile [ALT=text] [NAME=name] WIDTH=pixels HEIGHT=pixels [ALIGN=alignment] [VSPACE=pixels] [HSPACE=pixels]&gt; [&lt;PARAM NAME=... VALUE=...&gt;] ... [HTML shown if Java is absent] &lt;/APPLET&gt;</code>. Attributes: <b>CODEBASE</b> (optional) base URL/folder of the class file (default: the HTML page's folder; can be another host). <b>CODE</b> (required) name of the compiled .class file. <b>ALT</b> (optional) text shown if the browser understands APPLET but cannot run Java. <b>NAME</b> (optional) instance name so other applets can find it with getApplet(). <b>WIDTH</b> and <b>HEIGHT</b> (required) size of the display area in pixels. <b>ALIGN</b> (optional): LEFT, RIGHT, TOP, BOTTOM, MIDDLE, BASELINE, TEXTTOP, ABSMIDDLE, ABSBOTTOM. <b>VSPACE / HSPACE</b> (optional) space above/below and left/right in pixels. <b>PARAM NAME / VALUE</b>: applet-specific arguments read with getParameter(). Text between the tags is shown by browsers without Java.`,
terms:[['CODE','required: class file name'],['WIDTH / HEIGHT','required: size of applet area'],['CODEBASE','folder/URL of the class file'],['PARAM','name/value passed to getParameter()'],['ALT','text if Java cannot run'],['VSPACE / HSPACE','spacing around the applet']],
analogy:{title:'a delivery label',
 story:`<p>A parcel label must have the <b>item name</b> (CODE) and the <b>box size</b> (WIDTH, HEIGHT). Optional extras: the <b>warehouse address</b> (CODEBASE), a <b>nickname</b> for the parcel (NAME), a <b>note if it cannot be delivered</b> (ALT), and <b>special instructions</b> (PARAM) the receiver reads.</p>`,
 map:[['Item name','CODE'],['Box size','WIDTH, HEIGHT'],['Warehouse address','CODEBASE'],['Nickname','NAME'],['Note if undeliverable','ALT'],['Special instructions','PARAM']],
 limit:'a parcel can arrive without a size; an applet tag without WIDTH/HEIGHT is invalid.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The APPLET tag and its attributes.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'The APPLET tag'},
  {id:'t1',kind:'text',x:480,y:120,size:18,text:'<APPLET CODE="Banner" WIDTH=300 HEIGHT=50>'},
  {id:'t2',kind:'text',x:480,y:160,size:18,text:'<PARAM NAME="message" VALUE="Hello">'},
  {id:'t3',kind:'text',x:480,y:200,size:18,text:'Your browser has no Java'},
  {id:'t4',kind:'text',x:480,y:240,size:18,text:'</APPLET>'},
  {id:'rq',kind:'box',x:250,y:340,w:380,h:70,text:'Required',sub:'CODE · WIDTH · HEIGHT',o:0,s:.6,fill:'#f8e3dc'},
  {id:'op',kind:'box',x:710,y:340,w:380,h:70,text:'Optional',sub:'CODEBASE · ALT · NAME · ALIGN · VSPACE · HSPACE',o:0,s:.6,fill:'#e6eef6'},
  {id:'n1',kind:'text',x:480,y:430,size:14,text:'CODEBASE = folder of the class · NAME lets getApplet() find it',o:0},
  {id:'n2',kind:'text',x:480,y:465,size:14,text:'PARAM values are read with getParameter() · inner text shows without Java',o:0},
  {id:'vw',kind:'text',x:480,y:500,size:13,text:'appletviewer opens each APPLET tag in its own window',o:0}
 ],
 steps:[
  {cap:'The <b>APPLET</b> tag starts an applet from an HTML page or appletviewer. <b>CODE</b>, <b>WIDTH</b> and <b>HEIGHT</b> are required.',
   to:{t1:{hl:1,d:.2},rq:{o:1,s:1,d:.6}}},
  {cap:'Optional attributes: <b>CODEBASE</b> (folder of the class), <b>ALT</b>, <b>NAME</b> (so other applets can find it), <b>ALIGN</b>, <b>VSPACE</b> and <b>HSPACE</b>.',
   to:{op:{o:1,s:1,d:.2},n1:{o:1,d:.8}}},
  {cap:'<b>PARAM</b> passes arguments, read with getParameter(). Text between the tags shows in browsers without Java.',
   to:{t1:{hl:0},t2:{hl:1,d:.2},t3:{hl:1,d:.8},n2:{o:1,d:1.2},vw:{o:1,d:1.8}}}
 ]},
tryit:{sim:'model',intro:'Match the need to the attribute.',
 inputs:[{id:'n',label:'You need to...',type:'select',options:['load the class from another folder','let another applet on the page find this one','show text when Java cannot run','pass the font size 14 to the applet','leave 20 pixels above and below'],value:0}],
 compute:v=>{const r=[['CODEBASE="..."','Base URL of the class file.'],['NAME="clock1"','Others use getApplet("clock1").'],['ALT="..." (or text between the tags)','Shown if Java is absent.'],['&lt;PARAM NAME="size" VALUE="14"&gt;','Read with getParameter("size") then Integer.parseInt.'],['VSPACE=20','Vertical space; HSPACE is horizontal.']][v.n];
  return{svg:'<pre class="code">'+r[0]+'</pre>',outs:[['Attribute',r[0].replace(/&lt;|&gt;/g,'').split('=')[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'a complete APPLET tag',
 html:`<pre class="code">&lt;html&gt;&lt;body&gt;
&lt;applet codebase="classes/" code="Greet.class" name="greeter"
        width=300 height=60 align=middle vspace=10 hspace=10
        alt="Java applet: Greet"&gt;
  &lt;param name="who" value="Sangam"&gt;
  &lt;param name="times" value="3"&gt;
  Your browser cannot run Java applets.
&lt;/applet&gt;
&lt;/body&gt;&lt;/html&gt;</pre>`},
compare:{title:'required vs optional attributes',intro:'What the tag must have.',
 items:[{label:'Required',html:'<p><mark class="d">CODE, WIDTH, HEIGHT</mark></p>',effect:'without them the applet cannot be loaded or sized.'},
  {label:'Optional',html:'<p>CODEBASE, ALT, NAME, ALIGN, VSPACE, HSPACE, PARAM</p>',effect:'location, fallback text, naming, layout, arguments.'}],
 rule:'CODE + WIDTH + HEIGHT are compulsory.'},
quiz:[{q:'Required attributes of APPLET:',options:['CODE, WIDTH, HEIGHT','CODEBASE, NAME','ALT, ALIGN','PARAM only'],answer:0,explain:'Book table.',miss:{1:'Optional.',2:'Optional.',3:'Optional.'},hint:'Three.'},
 {q:'How does an applet read PARAM values?',options:['getParameter()','getCodeBase()','showStatus()','init(String)'],answer:0,explain:'Returns a String.',miss:{1:'URL.',2:'Status.',3:'No.'},hint:'get...'},
 {q:'If CODEBASE is not given, the class is searched in:',options:['the HTML page\'s folder','C:\\','the JDK folder','nowhere'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Same folder.'},
 {q:'NAME is used so that:',options:['other applets can find it with getApplet()','the browser shows it','it loads faster','PARAM works'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Communication.'}],
exam:[{q:'Q. Explain the APPLET tag and its attributes.',marks:'6 marks',a:`<p>The APPLET tag runs an applet from an HTML page or applet viewer.</p><pre class="code">&lt;APPLET [CODEBASE=url] CODE=file [ALT=text] [NAME=name]
  WIDTH=pixels HEIGHT=pixels [ALIGN=alignment] [VSPACE=pixels] [HSPACE=pixels]&gt;
  [&lt;PARAM NAME=name VALUE=value&gt;] ...
  [HTML shown if Java is absent]
&lt;/APPLET&gt;</pre><p><b>CODEBASE</b>: optional base URL of the class file (default: HTML page's folder). <b>CODE</b>: required class file name. <b>ALT</b>: optional text if the browser cannot run Java. <b>NAME</b>: optional instance name used by getApplet(). <b>WIDTH, HEIGHT</b>: required size in pixels. <b>ALIGN</b>: LEFT, RIGHT, TOP, BOTTOM, MIDDLE, BASELINE, TEXTTOP, ABSMIDDLE, ABSBOTTOM. <b>VSPACE, HSPACE</b>: vertical and horizontal space. <b>PARAM</b>: name/value arguments read with getParameter().</p>`}]});

L({id:'java:5.1.6',source:'OOP Using Java, Module V, 5.1.6',
core:`5.1.6: a complete applet that <b>displays an image</b>. In <code>init()</code>: get the AppletContext with <code>getAppletContext()</code>; read the image name with <code>getParameter("image")</code>, using <b>"java.jpg"</b> if no PARAM is given; build the URL with <code>new URL(getDocumentBase(), iURL)</code> (relative to the HTML page); load it with <code>context.getImage(url)</code>; if the URL is bad, catch <b>MalformedURLException</b> and show "Could not load image!" in the status bar. In <code>paint(Graphics g)</code>: <code>showStatus("Displaying image")</code>, then <code>g.drawImage(image, 0, 0, 200, 84, null)</code> draws it at (0,0) scaled to 200 x 84, and <code>g.drawString("www.demo.com", 35, 100)</code> writes text below it. Imports: java.applet.*, java.awt.*, java.net.* (for URL).`,
terms:[['getImage(url)','AppletContext method returning an Image'],['drawImage(img, x, y, w, h, observer)','draw an image scaled to w x h'],['URL(base, name)','build an address relative to base'],['MalformedURLException','thrown for an invalid URL'],['ImageObserver','object told as the image loads (null here)']],
analogy:{title:'a photo frame on a notice board',
 story:`<p>The notice board (applet) reads a note pinned to it saying <b>which photo</b> to show (PARAM image); if there is no note, it uses the default photo <b>java.jpg</b>. It fetches the photo from the <b>same office</b> as the board (document base), puts it in a <b>200 x 84 frame</b> at the top-left, and writes the website under it. If the address is nonsense, it shows "Could not load image!" on the announcement strip (status bar).</p>`,
 map:[['Note naming the photo','<param name="image" value="...">'],['Default photo','"java.jpg"'],['Same office','getDocumentBase()'],['Frame 200 x 84 at top-left','drawImage(image, 0, 0, 200, 84, null)'],['Announcement strip','showStatus()']],
 limit:'a missing photo file gives an empty frame, not an exception; only a badly formed address throws.'},
watch:{sim:'trace',intro:'init() and paint() of ImageDemo.',code:['context = this.getAppletContext();','String iURL = this.getParameter("image");','if (iURL == null) iURL = "java.jpg";','URL url = new URL(this.getDocumentBase(), iURL);','image = context.getImage(url);','context.showStatus("Displaying image");   // paint()','s.drawImage(image, 0, 0, 200, 84, null);','s.drawString("www.demo.com", 35, 100);'],
 steps:[{line:0,vars:{context:{ref:'C'}},heap:{C:{cls:'AppletContext',f:{}}},note:'The browser environment.'},
  {line:1,vars:{context:{ref:'C'},iURL:'null'},heap:{C:{cls:'AppletContext',f:{}}},note:'No PARAM named image in the HTML.'},
  {line:2,vars:{context:{ref:'C'},iURL:'"java.jpg"'},heap:{C:{cls:'AppletContext',f:{}}},note:'Fallback name.'},
  {line:3,vars:{context:{ref:'C'},iURL:'"java.jpg"',url:{ref:'U'}},heap:{C:{cls:'AppletContext',f:{}},U:{cls:'URL',f:{spec:'"http://site/page/java.jpg"'}}},note:'Relative to the page\'s folder.'},
  {line:4,vars:{context:{ref:'C'},url:{ref:'U'},image:{ref:'I'}},heap:{U:{cls:'URL',f:{spec:'"http://site/page/java.jpg"'}},I:{cls:'Image',f:{file:'"java.jpg"'}}},note:'Image object loaded through the context.'},
  {line:5,vars:{image:{ref:'I'}},heap:{I:{cls:'Image',f:{file:'"java.jpg"'}}},note:'Status bar message.'},
  {line:6,vars:{image:{ref:'I'}},heap:{I:{cls:'Image',f:{file:'"java.jpg"'}}},note:'Image drawn at (0,0), 200 wide, 84 high.'},
  {line:7,vars:{image:{ref:'I'}},heap:{I:{cls:'Image',f:{file:'"java.jpg"'}}},note:'Text baseline at y = 100, just below the image.'}]},
tryit:{sim:'model',intro:'Change the PARAM and the drawImage size.',
 inputs:[{id:'p',label:'HTML',type:'select',options:['no PARAM','<param name="image" value="logo.png">','<param name="image" value="http//bad">'],value:0},{id:'w',label:'drawImage width',min:50,max:280,step:10,value:200},{id:'h',label:'drawImage height',min:20,max:100,step:4,value:84}],
 compute:v=>{const name=['java.jpg','logo.png','http//bad'][v.p];const bad=v.p===2;
  const img=bad?'':'<rect x="0" y="0" width="'+v.w+'" height="'+v.h+'" fill="#e7d9b8" stroke="#333"/><text x="'+(v.w/2)+'" y="'+(v.h/2+4)+'" text-anchor="middle" stroke="none">'+name+'</text>';
  return{svg:jApWin(300,120,img+jTxt('www.demo.com',35,100),{status:bad?'Displaying image':'Displaying image'}),outs:[['Image file',name,''],['Drawn size',bad?'-':v.w+' x '+v.h,'']],
   note:bad?'"http//bad" is treated as a relative name, so no exception; the file is not found and nothing is drawn. MalformedURLException happens only for a malformed absolute URL like "htp:/x".':'The image is scaled to exactly '+v.w+' x '+v.h+'. If the height goes past 88, it covers the text at y = 100.'};}},
example:{title:'the book\'s program',
 html:`<pre class="code">import java.applet.*;
import java.awt.*;
import java.net.*;
public class ImageDemo extends Applet {
    private Image image;
    private AppletContext context;
    public void init() {
        context = this.getAppletContext();
        String iURL = this.getParameter("image");
        if (iURL == null) iURL = "java.jpg";
        try {
            URL url = new URL(this.getDocumentBase(), iURL);
            image = context.getImage(url);
        } catch (MalformedURLException e) {
            e.printStackTrace();
            context.showStatus("Could not load image!");
        }
    }
    public void paint(Graphics s) {
        context.showStatus("Displaying image");
        s.drawImage(image, 0, 0, 200, 84, null);
        s.drawString("www.demo.com", 35, 100);
    }
}</pre><pre class="code">&lt;applet code="ImageDemo" width=300 height=120&gt;
  &lt;param name="image" value="java.jpg"&gt;
&lt;/applet&gt;</pre>`},
compare:{title:'drawString vs drawImage',intro:'Both are Graphics methods used in paint().',
 items:[{label:'drawString',html:'<pre class="code">g.drawString(<mark class="d">"text"</mark>, x, y);</pre>',effect:'text with its baseline at (x, y).'},
  {label:'drawImage',html:'<pre class="code">g.drawImage(<mark class="d">img</mark>, x, y, w, h, null);</pre>',effect:'image with its top-left at (x, y), scaled to w x h.'}],
 rule:'Text → baseline point. Image → top-left corner.'},
quiz:[{q:'If the HTML has no "image" PARAM, the applet shows:',options:['java.jpg','nothing','an error','logo.png'],answer:0,explain:'Default name.',miss:{1:'It uses the default.',2:'No.',3:'No.'},hint:'Fallback.'},
 {q:'Which exception does new URL(...) declare?',options:['MalformedURLException','IOException only','NullPointerException','InterruptedException'],answer:0,explain:'Book catch block.',miss:{1:'Not here.',2:'No.',3:'Threads.'},hint:'Malformed.'},
 {q:'drawImage(image, 0, 0, 200, 84, null) draws the image:',options:['at top-left, 200 x 84','at centre','at 200,84','full size'],answer:0,explain:'x, y, width, height.',miss:{1:'No.',2:'Those are size.',3:'It is scaled.'},hint:'x,y,w,h.'}],
exam:[{q:'Q. Write an applet to display an image.',marks:'6 marks',a:`<pre class="code">import java.applet.*;
import java.awt.*;
import java.net.*;
public class ImageDemo extends Applet {
    Image image; AppletContext context;
    public void init() {
        context = getAppletContext();
        String iURL = getParameter("image");
        if (iURL == null) iURL = "java.jpg";
        try {
            URL url = new URL(getDocumentBase(), iURL);
            image = context.getImage(url);
        } catch (MalformedURLException e) {
            context.showStatus("Could not load image!");
        }
    }
    public void paint(Graphics g) {
        context.showStatus("Displaying image");
        g.drawImage(image, 0, 0, 200, 84, null);
        g.drawString("www.demo.com", 35, 100);
    }
}</pre><p>init() reads the image name from a PARAM (default java.jpg), builds a URL relative to the page and loads it with getImage(). paint() draws it at the top-left scaled to 200 x 84 and writes text below it.</p>`}]});
function jArc(x,y,w,h,s,e,fill,col){const cx=x+w/2,cy=y+h/2,rx=w/2,ry=h/2,R=Math.PI/180;const p=a=>[(cx+rx*Math.cos(a*R)).toFixed(1),(cy-ry*Math.sin(a*R)).toFixed(1)];
 if(Math.abs(e)>=360)return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+(fill?(col||'#222'):'none')+'"'+(col?' stroke="'+col+'"':'')+'/>';
 const a=p(s),b=p(s+e),lg=Math.abs(e)>180?1:0,sw=e>0?0:1;
 return '<path d="'+(fill?'M'+cx+','+cy+' L':'M')+a[0]+','+a[1]+' A'+rx+','+ry+' 0 '+lg+' '+sw+' '+b[0]+','+b[1]+(fill?' Z':'')+'" fill="'+(fill?(col||'#222'):'none')+'"'+(col?' stroke="'+col+'"':'')+'/>';}

L({id:'java:5.2.1',source:'OOP Using Java, Module V, 5.2 and 5.2.1',
core:`5.2: the <b>Graphics</b> class (part of AWT) gives methods to draw <b>shapes, images and text</b> in applets and other GUI programs. 5.2.1: each shape can be drawn <b>outline-only</b> (draw...) or <b>filled</b> (fill...). Drawing uses the <b>current colour</b>, which is <b>black by default</b>; change it with <code>setColor()</code>. Anything drawn beyond the window is automatically <b>clipped</b> to fit. Graphics is the abstract superclass of all graphics contexts (screen, other devices, off-screen images) and holds the state needed for drawing (colour, font, etc.): <code>public abstract class Graphics extends Object</code>. You never create it with new; Java passes it to <code>paint(Graphics g)</code>. Book example: GraphicsDemo extends <b>Frame</b> (a window, not an applet), size 400 x 400, closes on windowClosing; in paint(): <code>setColor(Color.GRAY)</code>, <code>setFont(new Font("Courier New", Font.PLAIN, 20))</code>, <code>drawString("Welcome to Java", 50, 150)</code>.`,
terms:[['Graphics','abstract class with drawing methods; a graphics context'],['Graphics context','object holding drawing state (colour, font)'],['Clipping','cutting off drawing outside the window'],['setColor(Color)','change current drawing colour'],['setFont(Font)','change current font'],['Frame','top-level AWT window']],
analogy:{title:'an artist\'s brush kit',
 story:`<p>The Graphics object is the <b>brush kit</b> Java hands you each time it asks you to paint. It remembers the <b>colour of ink loaded</b> (black at first) and the <b>lettering stencil</b> (font). You can draw outlines or colour shapes in. Paint that goes past the <b>edge of the canvas</b> simply is not seen (clipping).</p>`,
 map:[['Brush kit handed to you','Graphics g passed to paint()'],['Ink colour','current colour (default black)'],['Lettering stencil','current font'],['Outline vs colouring in','draw... vs fill...'],['Edge of canvas','clipping']],
 limit:'you cannot buy your own kit (new Graphics() is not allowed: it is abstract).'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The Graphics class: outline vs filled shapes, colour, clipping, and the book\'s Frame example.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'The Graphics class'},
  {id:'win',kind:'box',x:480,y:240,w:308,h:268,text:'',fill:'#fffdf8',s:1},
  {id:'r1',kind:'line',pts:[[350,140],[460,140],[460,220],[350,220],[350,140]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'r2',kind:'line',pts:[[490,140],[600,140],[600,220],[490,220],[490,140]],v:0,color:'#2f6fb0',width:3,fill:'#2f6fb0',o:0},
  {id:'t1',kind:'text',x:405,y:245,size:14,text:'drawRect: outline',o:0},
  {id:'t2',kind:'text',x:545,y:245,size:14,text:'fillRect: filled',o:0},
  {id:'ov',kind:'line',pts:[[670,330],[669,338],[665,346],[659,353],[651,360],[641,367],[629,372],[615,378],[600,382],[584,385],[566,388],[548,389],[530,390],[512,389],[494,388],[476,385],[460,382],[445,378],[431,372],[419,367],[409,360],[401,353],[395,346],[391,338],[390,330],[391,322],[395,314],[401,307],[409,300],[419,293],[431,288],[445,282],[460,278],[476,275],[494,272],[512,271],[530,270],[548,271],[566,272],[584,275],[600,278],[615,282],[629,288],[641,293],[651,300],[659,307],[665,314],[669,322],[670,330]],v:0,color:'#c8553d',width:3,o:0},
  {id:'cl',kind:'text',x:480,y:420,size:15,text:'parts beyond the window are clipped automatically',o:0},
  {id:'sc',kind:'text',x:480,y:460,size:15,text:'default colour black · change it with setColor()',o:0},
  {id:'g1',kind:'text',x:480,y:150,size:18,text:'public abstract class Graphics extends Object',o:0},
  {id:'g2',kind:'text',x:480,y:200,size:15,text:'holds colour, font … · never made with new',o:0},
  {id:'g3',kind:'text',x:480,y:250,size:18,text:'public void paint(Graphics g) { … }',o:0},
  {id:'g4',kind:'text',x:480,y:300,size:15,text:'Java passes g in for you',o:0},
  {id:'fw',kind:'box',x:480,y:260,w:400,h:300,text:'',o:0,s:.8,fill:'#fffdf8'},
  {id:'fb',kind:'box',x:480,y:125,w:400,h:30,text:'GraphicsDemo (Frame 400 × 400)',size:13,o:0,fill:'#efe6d4'},
  {id:'fs',kind:'text',x:380,y:280,size:20,text:'Welcome to Java',o:0,color:'#8a8478'},
  {id:'fc',kind:'text',x:480,y:450,size:14,text:'setColor(GRAY) · setFont("Courier New", PLAIN, 20) · drawString(…, 50, 150)',o:0}
 ],
 steps:[
  {cap:'Every shape can be drawn as an <b>outline</b> (draw…) or <b>filled</b> (fill…).',
   to:{r1:{o:1,v:1,m:1.2,d:.2},t1:{o:1,d:1},r2:{o:1,v:1,m:1.2,d:1.4},t2:{o:1,d:2.2}}},
  {cap:'Drawing uses the current colour, <b>black by default</b>; change it with <b>setColor()</b>. Anything beyond the window is <b>clipped</b>.',
   to:{ov:{o:1,v:1,m:1.6,d:.2},cl:{o:1,d:1.4},sc:{o:1,d:2}}},
  {cap:'<b>Graphics</b> is an abstract class holding the drawing state. You never create it: Java passes it to <b>paint(Graphics g)</b>.',
   to:{win:{o:0},r1:{o:0},r2:{o:0},t1:{o:0},t2:{o:0},ov:{o:0},cl:{o:0},sc:{o:0},g1:{o:1,d:.2},g2:{o:1,d:.7},g3:{o:1,d:1.2},g4:{o:1,d:1.7}}},
  {cap:'Book example: <b>GraphicsDemo</b> extends Frame (a window), sets grey colour and Courier New 20, and draws "Welcome to Java" at (50, 150).',
   to:{title:{text:'Book example'},g1:{o:0},g2:{o:0},g3:{o:0},g4:{o:0},fw:{o:1,s:1,d:.2},fb:{o:1,d:.4},fs:{o:1,d:1},fc:{o:1,d:1.5}}}
 ]},
tryit:{sim:'model',intro:'Outline or filled? Pick the method.',
 inputs:[{id:'m',label:'Call',type:'select',options:['g.drawRect(40,30,120,70)','g.fillRect(40,30,120,70)','g.drawOval(40,30,120,70)','g.fillOval(40,30,120,70)'],value:0},{id:'c',label:'Before it',type:'select',options:['(nothing)','g.setColor(Color.red)'],value:0}],
 compute:v=>{const col=v.c?'#ff0000':'#000000';const fill=v.m%2===1;const rect=v.m<2;
  const shape=rect?'<rect x="40" y="30" width="120" height="70" fill="'+(fill?col:'none')+'" stroke="'+col+'"/>':'<ellipse cx="100" cy="65" rx="60" ry="35" fill="'+(fill?col:'none')+'" stroke="'+col+'"/>';
  return{svg:jApWin(220,130,shape),outs:[['Kind',fill?'filled':'outline',''],['Colour',v.c?'red':'black (default)','']],note:'draw... makes an outline, fill... colours it in, both in the current colour.'};}},
example:{title:'corrected Frame program',
 html:`<pre class="code">import java.awt.*;
import java.awt.event.*;
public class GraphicsDemo extends Frame {
    public GraphicsDemo() {
        super("Java Demo");
        setSize(400, 400);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) { System.exit(0); }
        });
    }
    public static void main(String[] args) {
        GraphicsDemo d = new GraphicsDemo();
        d.setVisible(true);
    }
    public void paint(Graphics gp) {
        gp.setColor(Color.GRAY);
        gp.setFont(new Font("Courier New", Font.PLAIN, 20));
        gp.drawString("Welcome to Java", 50, 150);
    }
}</pre><p>A window 400 x 400 titled "Java Demo" shows grey text "Welcome to Java".</p>`},
compare:{title:'draw vs fill',intro:'Each shape has two versions.',
 items:[{label:'draw...',html:'<pre class="code">g.<mark class="d">draw</mark>Oval(10,10,80,50);</pre>',effect:'outline only.'},
  {label:'fill...',html:'<pre class="code">g.<mark class="d">fill</mark>Oval(10,10,80,50);</pre>',effect:'solid shape in the current colour.'}],
 rule:'Same arguments; draw = edge, fill = solid.'},
quiz:[{q:'Default drawing colour:',options:['black','white','red','blue'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Dark.'},
 {q:'Drawing beyond the window:',options:['is clipped automatically','throws an exception','resizes the window','wraps around'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Cut off.'},
 {q:'Graphics is declared as:',options:['public abstract class Graphics extends Object','an interface','a final class','a method'],answer:0,explain:'Book.',miss:{1:'It is a class.',2:'It is abstract.',3:'No.'},hint:'Abstract.'},
 {q:'How do you get a Graphics object in an applet?',options:['As the parameter of paint()','new Graphics()','Graphics.create()','From main()'],answer:0,explain:'Java passes it in.',miss:{1:'Abstract: cannot.',2:'Not the normal way.',3:'No main.'},hint:'paint(Graphics g).'}],
exam:[{q:'Q. What is the Graphics class?',marks:'3 marks',a:'<p>The Graphics class (java.awt) is the abstract superclass of all graphics contexts: <code>public abstract class Graphics extends Object</code>. It provides methods to draw text, lines, rectangles, ovals, arcs, polygons and images. Each shape can be drawn as an outline or filled. Drawing uses the current colour (black by default) and font; output outside the window is clipped. A Graphics object is passed to paint(Graphics g).</p>'}]});

L({id:'java:5.2.2',source:'OOP Using Java, Module V, 5.2.2',
core:`5.2.2 lists common Graphics methods. <code>drawString(str, x, y)</code>: text in the current colour and font; x is the left position, y the <b>baseline</b>. <code>drawLine(x1, y1, x2, y2)</code>: line between two points. <code>drawRect(x, y, w, h)</code> / <code>fillRect(...)</code>: rectangle outline / filled (w = h gives a square). <code>drawRoundRect(x, y, w, h, xdiam, ydiam)</code> / <code>fillRoundRect(...)</code>: rounded corners with given corner diameters. <code>draw3DRect(x, y, w, h, raised)</code>: 3D-looking rectangle, raised or lowered. <code>drawOval(x, y, w, h)</code>: oval inside the bounding rectangle (w = h gives a circle). <code>drawArc(x, y, w, h, startAngle, arcAngle)</code> / <code>fillArc(...)</code>: arc or pie slice inside the rectangle; angles in degrees, 0 at 3 o'clock, positive = anticlockwise. In every shape method, (x, y) is the <b>top-left corner</b> of the bounding rectangle.`,
terms:[['Bounding rectangle','box (x, y, width, height) the shape fits in'],['Baseline','line text sits on'],['startAngle','where an arc begins; 0 = 3 o\'clock'],['arcAngle','how far it sweeps; positive = anticlockwise'],['xdiam, ydiam','corner curve sizes for round rectangles']],
analogy:{title:'drawing inside boxes on graph paper',
 story:`<p>Every shape method first marks a <b>box</b> on graph paper starting at its <b>top-left corner</b> (x, y) with a width and height. A rectangle traces the box; an oval touches its four sides; an arc is a slice of that oval measured like a <b>clock turned sideways</b>: 0° at 3 o'clock, going anticlockwise. Text is different: you mark where its <b>baseline</b> starts.</p>`,
 map:[['Box on graph paper','(x, y, width, height)'],['Tracing the box','drawRect'],['Oval touching the sides','drawOval'],['Slice of the oval','drawArc / fillArc'],['Line under the letters','drawString baseline']],
 limit:'graph paper y goes up; Java\'s y goes down the screen.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Common Graphics methods, drawn one by one.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Common Graphics methods'},
  {id:'win',kind:'box',x:480,y:260,w:308,h:308,text:'',fill:'#fffdf8',s:1},
  {id:'s',kind:'text',x:380,y:140,size:16,text:'Hello',o:0},
  {id:'ln',kind:'line',pts:[[440,130],[610,170]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'rc',kind:'line',pts:[[350,180],[440,180],[440,240],[350,240],[350,180]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'fr',kind:'line',pts:[[460,180],[520,180],[520,240],[460,240],[460,180]],v:0,color:'#2f6fb0',width:3,fill:'#2f6fb0',o:0},
  {id:'rr',kind:'line',pts:[[606,180],[610,180],[613,182],[616,184],[618,187],[620,190],[620,194],[620,226],[620,230],[618,233],[616,236],[613,238],[610,240],[606,240],[554,240],[550,240],[547,238],[544,236],[542,233],[540,230],[540,226],[540,194],[540,190],[542,187],[544,184],[547,182],[550,180],[554,180],[606,180]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'ov',kind:'line',pts:[[470,305],[469,310],[468,314],[465,318],[462,322],[458,326],[452,330],[447,333],[440,335],[433,337],[426,339],[418,340],[410,340],[402,340],[394,339],[387,337],[380,335],[373,333],[368,330],[362,326],[358,322],[355,318],[352,314],[351,310],[350,305],[351,300],[352,296],[355,292],[358,288],[362,284],[368,280],[373,277],[380,275],[387,273],[394,271],[402,270],[410,270],[418,270],[426,271],[433,273],[440,275],[447,277],[452,280],[458,284],[462,288],[465,292],[468,296],[469,300],[470,305]],v:0,color:'#c8553d',width:3,o:0},
  {id:'ci',kind:'line',pts:[[560,305],[560,310],[559,314],[557,318],[555,322],[553,326],[550,330],[546,333],[542,335],[538,337],[534,339],[530,340],[525,340],[520,340],[516,339],[512,337],[508,335],[504,333],[500,330],[497,326],[495,322],[493,318],[491,314],[490,310],[490,305],[490,300],[491,296],[493,292],[495,288],[497,284],[500,280],[504,277],[508,275],[512,273],[516,271],[520,270],[525,270],[530,270],[534,271],[538,273],[542,275],[546,277],[550,280],[553,284],[555,288],[557,292],[559,296],[560,300],[560,305]],v:0,color:'#6a9a5b',width:3,o:0},
  {id:'ar',kind:'line',pts:[[470,375],[469,370],[468,366],[465,362],[462,358],[458,354],[452,350],[447,347],[440,345],[433,343],[426,341],[418,340],[410,340],[402,340],[394,341],[387,343],[380,345],[373,347],[368,350],[362,354],[358,358],[355,362],[352,366],[351,370],[350,375]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'pi',kind:'line',pts:[[555,375],[603,358],[600,355],[597,353],[594,350],[590,348],[587,346],[582,345],[578,343],[574,342],[569,341],[565,341],[560,340],[555,340],[550,340],[545,341],[541,341],[536,342],[532,343],[528,345],[523,346],[520,348],[516,350],[513,353],[510,355],[507,358],[555,375]],v:0,color:'#c8553d',width:3,fill:'#f3c3b6',o:0},
  {id:'c0',kind:'text',x:800,y:130,size:13,text:'drawString(str, x, y): y is the baseline',o:0},
  {id:'c1',kind:'text',x:800,y:180,size:13,text:'drawLine(x1, y1, x2, y2)',o:0},
  {id:'c2',kind:'text',x:800,y:230,size:13,text:'drawRect(x, y, w, h) · fillRect(…)',o:0},
  {id:'c3',kind:'text',x:800,y:280,size:13,text:'drawRoundRect(…, xdiam, ydiam)',o:0},
  {id:'c4',kind:'text',x:800,y:330,size:13,text:'drawOval(x, y, w, h): w = h gives a circle',o:0},
  {id:'c5',kind:'text',x:800,y:380,size:13,text:'drawArc / fillArc: 0° at 3 o\'clock, + = anticlockwise',o:0},
  {id:'xy',kind:'text',x:480,y:470,size:15,text:'(x, y) is always the top-left of the bounding rectangle',o:0}
 ],
 steps:[
  {cap:'<b>drawString(str, x, y)</b> writes text; y is the <b>baseline</b>. <b>drawLine(x1, y1, x2, y2)</b> joins two points.',
   to:{s:{o:1,d:.2},c0:{o:1,d:.2},ln:{o:1,v:1,m:1,d:.8},c1:{o:1,d:.8}}},
  {cap:'<b>drawRect</b> and <b>fillRect</b> draw rectangles; <b>drawRoundRect</b> rounds the corners. <b>draw3DRect</b> looks raised or lowered.',
   to:{rc:{o:1,v:1,m:1,d:.2},c2:{o:1,d:.2},fr:{o:1,v:1,m:1,d:.8},rr:{o:1,v:1,m:1,d:1.4},c3:{o:1,d:1.4}}},
  {cap:'<b>drawOval</b> draws an oval inside its bounding box; equal width and height give a <b>circle</b>.',
   to:{ov:{o:1,v:1,m:1.2,d:.2},c4:{o:1,d:.2},ci:{o:1,v:1,m:1.2,d:1}}},
  {cap:'<b>drawArc</b> and <b>fillArc</b> use angles in degrees: 0° at 3 o\'clock, positive goes <b>anticlockwise</b>. In every method, (x, y) is the top-left corner.',
   to:{ar:{o:1,v:1,m:1.2,d:.2},c5:{o:1,d:.2},pi:{o:1,v:1,m:1.2,d:1},xy:{o:1,d:1.8}}}
 ]},
tryit:{sim:'model',intro:'Write the call that draws the target shape. Choose the numbers.',
 inputs:[{id:'t',label:'Target',type:'select',options:['a circle of diameter 80 at (50,40)','the top-right quarter of that circle, filled','a 60 x 60 square at (20,20)'],value:0},{id:'a',label:'Your answer',type:'select',options:['drawOval(50,40,80,80)','drawOval(90,80,40,40)','fillArc(50,40,80,80,0,90)','fillArc(50,40,80,80,90,90)','drawRect(20,20,60,60)','drawRect(20,20,80,80)'],value:1}],
 compute:v=>{const right=[[0],[2],[4]][v.t].includes(v.a);const shapes=['<ellipse cx="90" cy="80" rx="40" ry="40" fill="none"/>','<ellipse cx="130" cy="120" rx="20" ry="20" fill="none"/>',jArc(50,40,80,80,0,90,true),jArc(50,40,80,80,90,90,true),'<rect x="20" y="20" width="60" height="60" fill="none"/>','<rect x="20" y="20" width="80" height="80" fill="none"/>'];
  const tips=['x, y is the top-left of the box, width = height = diameter.','Those numbers treat (90,80) as the centre and 40 as a diameter.','0° (3 o\'clock) to 90° (12 o\'clock) anticlockwise: top-right.','90° to 180° is the top-LEFT quarter.','Square: width = height.','Size is 80, not 60.'];
  return{svg:jApWin(220,170,shapes[v.a]),outs:[['Your answer',right?'Correct':'Not the target','']],note:tips[v.a]};}},
example:{title:'one applet using many methods',
 html:`<pre class="code">import java.awt.*;
import java.applet.*;
public class Shapes extends Applet {
    public void paint(Graphics g) {
        g.drawString("Shapes", 10, 15);
        g.drawLine(10, 20, 290, 20);
        g.drawRect(10, 30, 60, 40);
        g.fillRect(80, 30, 60, 40);
        g.drawRoundRect(150, 30, 60, 40, 20, 20);
        g.draw3DRect(220, 30, 60, 40, true);
        g.drawOval(10, 80, 60, 60);          // circle
        g.setColor(Color.red);
        g.fillArc(80, 80, 60, 60, 0, 270);   // pie with a quarter missing
        g.drawArc(150, 80, 60, 60, 0, 180);  // top half
    }
}</pre>`},
compare:{title:'drawArc vs fillArc',intro:'Same six numbers.',
 items:[{label:'drawArc',html:'<pre class="code">g.<mark class="d">drawArc</mark>(0,0,100,100,0,90);</pre>',effect:'only the curved edge.'},
  {label:'fillArc',html:'<pre class="code">g.<mark class="d">fillArc</mark>(0,0,100,100,0,90);</pre>',effect:'solid pie slice from the centre.'}],
 rule:'Edge → drawArc. Pie slice → fillArc.'},
quiz:[{q:'In drawRect(x, y, w, h), (x, y) is:',options:['top-left corner','centre','bottom-right','baseline'],answer:0,explain:'Bounding box.',miss:{1:'No.',2:'No.',3:'That is for text.'},hint:'Corner.'},
 {q:'drawOval with width = height draws a:',options:['circle','square','line','arc'],answer:0,explain:'Book.',miss:{1:'That is drawRect.',2:'No.',3:'No.'},hint:'Round.'},
 {q:'In drawArc, angle 0 is at:',options:['3 o\'clock','12 o\'clock','6 o\'clock','9 o\'clock'],answer:0,explain:'Positive goes anticlockwise.',miss:{1:'That is 90.',2:'That is 270.',3:'That is 180.'},hint:'Right side.'},
 {q:'Which draws a rectangle with rounded corners?',options:['drawRoundRect','draw3DRect','drawOval','drawArc'],answer:0,explain:'Uses xdiam, ydiam.',miss:{1:'3D edges.',2:'No.',3:'No.'},hint:'Round.'}],
exam:[{q:'Q. Explain any six methods of the Graphics class.',marks:'6 marks',a:'<p>1. <b>drawString(String s, int x, int y)</b>: draws text; x is the left position, y the baseline.<br>2. <b>drawLine(x1, y1, x2, y2)</b>: draws a line between two points.<br>3. <b>drawRect(x, y, w, h)</b> / <b>fillRect</b>: outline / filled rectangle (square if w = h).<br>4. <b>drawRoundRect(x, y, w, h, xdiam, ydiam)</b> / <b>fillRoundRect</b>: rectangle with rounded corners.<br>5. <b>draw3DRect(x, y, w, h, boolean raised)</b>: 3D raised or lowered rectangle.<br>6. <b>drawOval(x, y, w, h)</b>: oval inside the rectangle (circle if w = h).<br>7. <b>drawArc(x, y, w, h, startAngle, arcAngle)</b> / <b>fillArc</b>: arc / pie slice; angles in degrees, 0 at 3 o\'clock, positive anticlockwise.</p>'}]});

L({id:'java:5.2.3',source:'OOP Using Java, Module V, 5.2.3 (heading found inside the chapter; not on the Contents page)',
core:`5.2.3 gives three programs. (1) <b>Lines</b> applet (300 x 200): six <code>drawLine()</code> calls, e.g. <code>drawLine(0,0,80,100)</code>, <code>drawLine(75,80,400,400)</code>; parts beyond 300 x 200 are clipped. (2) <b>Ellipse with drawLine</b>: centre (150, 175), A = 75, B = 50; for i = 0..360 degrees, the point is (A sin i, B cos i); each new point is joined to the previous one with drawLine, giving an ellipse 150 wide and 100 high in red. (The book's code redeclares x and y and mixes up a/b; the corrected version is below.) (3) <b>Polygons</b>: <code>void drawPolygon(int x[], int y[], int numPoints)</code> and <code>fillPolygon(...)</code> join the points in order. HourGlass: x = {30, 200, 30, 200, 30}, y = {30, 30, 200, 200, 30}, 5 points: the crossing lines make an hourglass shape.`,
terms:[['drawPolygon(x[], y[], n)','join n points in order and close the shape'],['fillPolygon','filled polygon'],['Math.toRadians','convert degrees to radians'],['Parametric point','(A sin t, B cos t) traces an ellipse']],
analogy:{title:'dot-to-dot puzzles',
 story:`<p>A children's <b>dot-to-dot</b> page: numbered dots joined in order reveal a picture. drawPolygon is exactly that: the x[] and y[] arrays list the dots, and Java joins them in order. The ellipse program is a dot-to-dot with <b>361 dots</b> placed around an oval, so the straight joins look like a smooth curve.</p>`,
 map:[['Numbered dots','x[i], y[i] pairs'],['Joining in order','drawPolygon / drawLine'],['Many close dots','loop i = 0..360'],['Colouring the inside','fillPolygon']],
 limit:'a puzzle\'s dots are printed; Java can compute them with a formula.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Drawing lines, an ellipse from many short lines, and an hourglass polygon.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Lines (clipped at 300 × 200)'},
  {id:'win',kind:'box',x:480,y:210,w:308,h:208,text:'',fill:'#fffdf8',s:1},
  {id:'l0',kind:'line',pts:[[330,110],[410,210]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'l1',kind:'line',pts:[[330,210],[430,110]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'l2',kind:'line',pts:[[370,135],[580,290]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'l3',kind:'line',pts:[[405,200],[520,310]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'l4',kind:'line',pts:[[350,260],[630,179]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'l5',kind:'line',pts:[[360,310],[410,129]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'cn',kind:'text',x:480,y:370,size:14,text:'drawLine(75,80,400,400) runs off the window: the rest is clipped',o:0},
  {id:'el',kind:'line',pts:[[480,235],[493,234],[506,232],[518,228],[528,223],[537,217],[545,210],[550,202],[554,194],[555,185],[554,176],[550,168],[545,160],[537,153],[528,147],[518,142],[506,138],[493,136],[480,135],[467,136],[454,138],[442,142],[432,147],[423,153],[415,160],[410,168],[406,176],[405,185],[406,194],[410,202],[415,210],[423,217],[432,223],[442,228],[454,232],[467,234],[480,235]],v:0,color:'#c8553d',width:3,o:0},
  {id:'ec',kind:'text',x:480,y:370,size:14,text:'A=75, B=50: each point (A sin i, B cos i) from the centre, joined with drawLine',o:0},
  {id:'hg',kind:'line',pts:[[417,127],[570,127],[417,280],[570,280],[417,127]],v:0,color:'#2f6fb0',width:3,o:0},
  {id:'hc',kind:'text',x:480,y:370,size:14,text:'drawPolygon(x, y, 5): x={30,200,30,200,30}, y={30,30,200,200,30}',o:0}
 ],
 steps:[
  {cap:'Six <b>drawLine()</b> calls in a 300 × 200 applet. Lines that run past the window are <b>clipped</b> automatically.',
   to:{l0:{o:1,v:1,m:.6,d:0.2},l1:{o:1,v:1,m:.6,d:0.7},l2:{o:1,v:1,m:.6,d:1.2},l3:{o:1,v:1,m:.6,d:1.7},l4:{o:1,v:1,m:.6,d:2.2},l5:{o:1,v:1,m:.6,d:2.7},cn:{o:1,d:3}}},
  {cap:'An <b>ellipse</b> from lines: for i = 0 to 360°, the point (A sin i, B cos i) around the centre is joined to the previous one. Many short lines make a smooth curve.',
   to:{title:{text:'Ellipse from short lines'},l0:{o:0},l1:{o:0},l2:{o:0},l3:{o:0},l4:{o:0},l5:{o:0},cn:{o:0},el:{o:1,v:1,m:3,d:.2},ec:{o:1,d:.4}}},
  {cap:'<b>drawPolygon(x[], y[], n)</b> joins the points in order. The book\'s 5 points cross each other and make an <b>hourglass</b>.',
   to:{title:{text:'HourGlass polygon'},el:{o:0},ec:{o:0},hg:{o:1,v:1,m:2,d:.2},hc:{o:1,d:.4}}}
 ]},
tryit:{sim:'model',intro:'Edit the HourGlass point arrays.',
 inputs:[{id:'s',label:'Points',type:'select',options:['x={30,200,30,200,30}, y={30,30,200,200,30} (book)','x={30,200,200,30,30}, y={30,30,200,200,30}','x={115,200,30,115}, y={30,200,200,30}'],value:0},{id:'f',label:'Method',type:'select',options:['drawPolygon','fillPolygon'],value:0}],
 compute:v=>{const X=[[30,200,30,200,30],[30,200,200,30,30],[115,200,30,115]][v.s],Y=[[30,30,200,200,30],[30,30,200,200,30],[30,200,200,30]][v.s];
  const pts=X.map((x,i)=>x+','+Y[i]).join(' ');const dots=X.map((x,i)=>'<circle cx="'+x+'" cy="'+Y[i]+'" r="3" fill="#c8553d" stroke="none"/><text x="'+(x+5)+'" y="'+(Y[i]-5)+'" font-size="10" stroke="none" fill="#c8553d">'+i+'</text>').join('');
  return{svg:jApWin(230,210,'<polygon points="'+pts+'" fill="'+(v.f?'#333':'none')+'" fill-rule="evenodd"/>'+dots),outs:[['Shape',['hourglass','square','triangle'][v.s],''],['numPoints',String(X.length),'']],note:'Points are joined in array order (numbers show the order). Changing the order of the same corners changes the picture.'};}},
example:{title:'corrected programs',
 html:`<pre class="code">// Lines (300 x 200)
public class Lines extends Applet {
    public void paint(Graphics gp) {
        gp.drawLine(0, 0, 80, 100);
        gp.drawLine(0, 50, 100, 0);
        gp.drawLine(40, 25, 150, 180);
        gp.drawLine(75, 80, 400, 400);   // clipped at the edge
        gp.drawLine(20, 150, 400, 40);
        gp.drawLine(5, 290, 65, 19);
    }
}

// Ellipse from lines
public class Ellipse extends JApplet {
    public void init() { setSize(300, 300); }
    public void paint(Graphics g) {
        int cx = 150, cy = 175;
        double A = 75, B = 50, px = 0, py = 0;
        g.setColor(Color.red);
        for (int i = 0; i <= 360; i++) {
            double a = A * Math.sin(Math.toRadians(i));
            double b = B * Math.cos(Math.toRadians(i));
            if (i != 0)
                g.drawLine((int) px + cx, (int) py + cy, (int) a + cx, (int) b + cy);
            px = a; py = b;
        }
    }
}

// HourGlass (230 x 210)
public class HourGlass extends Applet {
    public void paint(Graphics gp) {
        int xpoints[] = {30, 200, 30, 200, 30};
        int ypoints[] = {30, 30, 200, 200, 30};
        gp.drawPolygon(xpoints, ypoints, 5);
    }
}</pre>`},
compare:{title:'drawLine loop vs drawPolygon',intro:'Two ways to join points.',
 items:[{label:'drawLine in a loop',html:'<pre class="code">for(...) g.<mark class="d">drawLine</mark>(px,py,x,y);</pre>',effect:'you join each pair yourself; good for computed curves.'},
  {label:'drawPolygon',html:'<pre class="code">g.<mark class="d">drawPolygon</mark>(xs, ys, n);</pre>',effect:'Java joins all points in order and closes the shape; can be filled.'}],
 rule:'Fixed corner list → drawPolygon. Formula-based curve → loop of drawLine.'},
quiz:[{q:'drawPolygon needs:',options:['x array, y array, number of points','centre and radius','two points','a String'],answer:0,explain:'Book syntax.',miss:{1:'No.',2:'That is drawLine.',3:'No.'},hint:'Arrays.'},
 {q:'Why does the HourGlass look like an hourglass?',options:['The point order makes the edges cross','It uses drawOval','It is filled','The applet is small'],answer:0,explain:'30,30 → 200,30 → 30,200 → 200,200.',miss:{1:'No.',2:'drawPolygon is not filled.',3:'No.'},hint:'Order.'},
 {q:'In the ellipse program, the ellipse is how wide?',options:['150','75','50','100'],answer:0,explain:'2 x A = 150.',miss:{1:'That is A, half the width.',2:'That is B.',3:'That is the height (2 x B).'},hint:'2A.'}],
exam:[{q:'Q. Write an applet to draw a polygon.',marks:'4 marks',a:`<pre class="code">import java.awt.*;
import java.applet.*;
/* &lt;applet code="HourGlass" width=230 height=210&gt; &lt;/applet&gt; */
public class HourGlass extends Applet {
    public void paint(Graphics gp) {
        int xpoints[] = {30, 200, 30, 200, 30};
        int ypoints[] = {30, 30, 200, 200, 30};
        int num = 5;
        gp.drawPolygon(xpoints, ypoints, num);
    }
}</pre><p><code>void drawPolygon(int x[], int y[], int numPoints)</code> joins the points in order; <code>fillPolygon</code> fills it. Output: an hourglass shape.</p>`}]});

L({id:'java:5.2.4',source:'OOP Using Java, Module V, 5.2.4',
core:`5.2.4: loops in paint() draw repeated shapes. (1) <b>for loop</b> (ControlLoopApplet): for a = 1 to 4, if a is even <code>fillOval(90, a*50+10, 50, 50)</code> then <code>setColor(Color.black)</code>; else <code>drawOval(...)</code> then <code>setColor(Color.red)</code>. Because the colour is changed <b>after</b> drawing, each shape uses the colour set in the previous turn: circle 1 outline black (default), circle 2 filled red, circle 3 outline black, circle 4 filled red, stacked at y = 60, 110, 160, 210. (2) <b>while loop</b> (PieAppletWhile): a pie at (50, 50) size 100 x 100 split into numSlices = 20 slices of 360/20 = 18 degrees; startAngle increases by 18 for each slice after the first; even slices yellow, odd slices red, each drawn with <code>fillArc(x, y, w, h, startAngle, degrees)</code>. (Book correction: the parameter is named gp but the code uses g; use one name.)`,
terms:[['for loop','repeat with a counter'],['while loop','repeat while a condition is true'],['a % 2 == 0','a is even'],['degrees = 360 / numSlices','size of each pie slice']],
analogy:{title:'stamping a pattern',
 story:`<p>A rubber stamp moved down a page 50 mm at a time (the loop counter changes y). Every second stamp is <b>inked solid</b>, the others are just <b>outlines</b>. The ink colour is changed <b>after</b> each stamp, so each stamp uses the ink loaded in the previous step. A pie of 20 slices is like turning a cake 18° each time and cutting.</p>`,
 map:[['Moving the stamp','y = a*50 + 10'],['Solid vs outline','fillOval vs drawOval'],['Changing ink after stamping','setColor after drawing'],['Turning the cake 18°','startAngle += degrees']],
 limit:'a person would pick the ink first; the book\'s code changes it afterwards, which is why the colours look shifted.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Loops in paint(): the for-loop circles and the while-loop pie.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'for loop: four circles'},
  {id:'win',kind:'box',x:480,y:260,w:308,h:308,text:'',fill:'#fffdf8',s:1},
  {id:'c0',kind:'line',pts:[[470,165],[470,168],[469,171],[468,175],[467,178],[465,180],[463,183],[460,185],[458,187],[455,188],[451,189],[448,190],[445,190],[442,190],[439,189],[435,188],[432,187],[430,185],[427,183],[425,180],[423,178],[422,175],[421,171],[420,168],[420,165],[420,162],[421,159],[422,155],[423,152],[425,150],[427,147],[430,145],[432,143],[435,142],[439,141],[442,140],[445,140],[448,140],[451,141],[455,142],[458,143],[460,145],[463,147],[465,150],[467,152],[468,155],[469,159],[470,162],[470,165]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'n0',kind:'text',x:560,y:170,size:13,text:'a=1: outline black',o:0},
  {id:'c1',kind:'line',pts:[[470,215],[470,218],[469,221],[468,225],[467,228],[465,230],[463,233],[460,235],[458,237],[455,238],[451,239],[448,240],[445,240],[442,240],[439,239],[435,238],[432,237],[430,235],[427,233],[425,230],[423,228],[422,225],[421,221],[420,218],[420,215],[420,212],[421,209],[422,205],[423,202],[425,200],[427,197],[430,195],[432,193],[435,192],[439,191],[442,190],[445,190],[448,190],[451,191],[455,192],[458,193],[460,195],[463,197],[465,200],[467,202],[468,205],[469,209],[470,212],[470,215]],v:0,color:'#c8553d',width:3,fill:'#c8553d',o:0},
  {id:'n1',kind:'text',x:560,y:220,size:13,text:'a=2: filled red',o:0},
  {id:'c2',kind:'line',pts:[[470,265],[470,268],[469,271],[468,275],[467,278],[465,280],[463,283],[460,285],[458,287],[455,288],[451,289],[448,290],[445,290],[442,290],[439,289],[435,288],[432,287],[430,285],[427,283],[425,280],[423,278],[422,275],[421,271],[420,268],[420,265],[420,262],[421,259],[422,255],[423,252],[425,250],[427,247],[430,245],[432,243],[435,242],[439,241],[442,240],[445,240],[448,240],[451,241],[455,242],[458,243],[460,245],[463,247],[465,250],[467,252],[468,255],[469,259],[470,262],[470,265]],v:0,color:'#2b2a33',width:3,o:0},
  {id:'n2',kind:'text',x:560,y:270,size:13,text:'a=3: outline black',o:0},
  {id:'c3',kind:'line',pts:[[470,315],[470,318],[469,321],[468,325],[467,328],[465,330],[463,333],[460,335],[458,337],[455,338],[451,339],[448,340],[445,340],[442,340],[439,339],[435,338],[432,337],[430,335],[427,333],[425,330],[423,328],[422,325],[421,321],[420,318],[420,315],[420,312],[421,309],[422,305],[423,302],[425,300],[427,297],[430,295],[432,293],[435,292],[439,291],[442,290],[445,290],[448,290],[451,291],[455,292],[458,293],[460,295],[463,297],[465,300],[467,302],[468,305],[469,309],[470,312],[470,315]],v:0,color:'#c8553d',width:3,fill:'#c8553d',o:0},
  {id:'n3',kind:'text',x:560,y:320,size:13,text:'a=4: filled red',o:0},
  {id:'rule',kind:'text',x:480,y:470,size:14,text:'colour is changed after drawing, so each shape uses the colour set in the previous turn',o:0},
  {id:'p0',kind:'line',pts:[[490,230],[570,230],[570,226],[570,222],[569,217],[568,213],[567,209],[566,205],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p1',kind:'line',pts:[[490,230],[566,205],[565,201],[563,197],[561,194],[559,190],[557,186],[555,183],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p2',kind:'line',pts:[[490,230],[555,183],[552,180],[549,176],[547,173],[544,171],[540,168],[537,165],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p3',kind:'line',pts:[[490,230],[537,165],[534,163],[530,161],[526,159],[523,157],[519,155],[515,154],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p4',kind:'line',pts:[[490,230],[515,154],[511,153],[507,152],[503,151],[498,150],[494,150],[490,150],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p5',kind:'line',pts:[[490,230],[490,150],[486,150],[482,150],[477,151],[473,152],[469,153],[465,154],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p6',kind:'line',pts:[[490,230],[465,154],[461,155],[457,157],[454,159],[450,161],[446,163],[443,165],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p7',kind:'line',pts:[[490,230],[443,165],[440,168],[436,171],[433,173],[431,176],[428,180],[425,183],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p8',kind:'line',pts:[[490,230],[425,183],[423,186],[421,190],[419,194],[417,197],[415,201],[414,205],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p9',kind:'line',pts:[[490,230],[414,205],[413,209],[412,213],[411,217],[410,222],[410,226],[410,230],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p10',kind:'line',pts:[[490,230],[410,230],[410,234],[410,238],[411,243],[412,247],[413,251],[414,255],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p11',kind:'line',pts:[[490,230],[414,255],[415,259],[417,263],[419,266],[421,270],[423,274],[425,277],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p12',kind:'line',pts:[[490,230],[425,277],[428,280],[431,284],[433,287],[436,289],[440,292],[443,295],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p13',kind:'line',pts:[[490,230],[443,295],[446,297],[450,299],[454,301],[457,303],[461,305],[465,306],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p14',kind:'line',pts:[[490,230],[465,306],[469,307],[473,308],[477,309],[482,310],[486,310],[490,310],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p15',kind:'line',pts:[[490,230],[490,310],[494,310],[498,310],[503,309],[507,308],[511,307],[515,306],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p16',kind:'line',pts:[[490,230],[515,306],[519,305],[523,303],[526,301],[530,299],[534,297],[537,295],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p17',kind:'line',pts:[[490,230],[537,295],[540,292],[544,289],[547,287],[549,284],[552,280],[555,277],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'p18',kind:'line',pts:[[490,230],[555,277],[557,274],[559,270],[561,266],[563,263],[565,259],[566,255],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#f2d16b',o:0},
  {id:'p19',kind:'line',pts:[[490,230],[566,255],[567,251],[568,247],[569,243],[570,238],[570,234],[570,230],[490,230]],v:0,color:'#2b2a33',width:1,fill:'#c8553d',o:0},
  {id:'pc',kind:'text',x:480,y:470,size:14,text:'20 slices × 18° · startAngle += 18 · even yellow, odd red · fillArc(…)',o:0}
 ],
 steps:[
  {cap:'for a = 1 to 4: if a is even, <b>fillOval</b> then set black; else <b>drawOval</b> then set red. Circles stack at y = 60, 110, 160, 210.',
   to:{c0:{o:1,v:1,m:.8,d:0.3},n0:{o:1,d:0.9},c1:{o:1,v:1,m:.8,d:1.2},n1:{o:1,d:1.8},c2:{o:1,v:1,m:.8,d:2.1},n2:{o:1,d:2.7},c3:{o:1,v:1,m:.8,d:3.0},n3:{o:1,d:3.6},rule:{o:1,d:4}}},
  {cap:'A <b>while loop</b> draws a pie of 20 slices, 18° each, with <b>fillArc</b>. startAngle grows by 18 each time; even slices yellow, odd red.',
   to:{title:{text:'while loop: pie chart'},c0:{o:0},n0:{o:0},c1:{o:0},n1:{o:0},c2:{o:0},n2:{o:0},c3:{o:0},n3:{o:0},rule:{o:0},p0:{o:1,v:1,m:.25,d:0.30},p1:{o:1,v:1,m:.25,d:0.45},p2:{o:1,v:1,m:.25,d:0.60},p3:{o:1,v:1,m:.25,d:0.75},p4:{o:1,v:1,m:.25,d:0.90},p5:{o:1,v:1,m:.25,d:1.05},p6:{o:1,v:1,m:.25,d:1.20},p7:{o:1,v:1,m:.25,d:1.35},p8:{o:1,v:1,m:.25,d:1.50},p9:{o:1,v:1,m:.25,d:1.65},p10:{o:1,v:1,m:.25,d:1.80},p11:{o:1,v:1,m:.25,d:1.95},p12:{o:1,v:1,m:.25,d:2.10},p13:{o:1,v:1,m:.25,d:2.25},p14:{o:1,v:1,m:.25,d:2.40},p15:{o:1,v:1,m:.25,d:2.55},p16:{o:1,v:1,m:.25,d:2.70},p17:{o:1,v:1,m:.25,d:2.85},p18:{o:1,v:1,m:.25,d:3.00},p19:{o:1,v:1,m:.25,d:3.15},pc:{o:1,d:.3}}}
 ]},
tryit:{sim:'model',intro:'The while-loop pie. Change the number of slices and colours.',
 inputs:[{id:'n',label:'numSlices',min:2,max:36,step:1,value:20},{id:'k',label:'Even slices colour',type:'select',options:['yellow','blue','white'],value:0}],
 compute:v=>{const deg=Math.floor(360/v.n);let st=0,s='';const ev=['#ffd500','#3060d0','#ffffff'][v.k];for(let sl=1;sl<=v.n;sl++){if(sl!==1)st+=deg;s+=jArc(50,50,100,100,st,deg,true,sl%2===0?ev:'#e00000');}
  const gap=360-deg*v.n;
  return{svg:jApWin(200,200,s,{title:'PieAppletWhile'}),outs:[['degrees',String(deg),''],['Uncovered',String(gap)+'°','']],note:'degrees = (int)(360.0 / numSlices). '+(gap?'Integer division leaves a '+gap+'° gap at the end.':'360 divides evenly, so the pie is complete.')};}},
example:{title:'corrected while-loop applet',
 html:`<pre class="code">import java.awt.*;
import java.applet.Applet;
public class PieAppletWhile extends Applet {
    public void paint(Graphics g) {
        int x = 50, y = 50, w = 100, h = 100;
        int numSlices = 20;
        int degrees = (int) (360.0 / numSlices);   // 18
        int startAngle = 0;
        int slice = 1;
        while (slice <= numSlices) {
            if (slice != 1) startAngle = startAngle + degrees;
            if (slice % 2 == 0) g.setColor(Color.yellow);
            else                g.setColor(Color.red);
            g.fillArc(x, y, w, h, startAngle, degrees);
            slice++;
        }
    }
}</pre>`},
compare:{title:'for vs while in the two applets',intro:'Same idea: repeat drawing.',
 items:[{label:'for',html:'<pre class="code"><mark class="d">for</mark>(int a=1; a&lt;=4; a++) { ... }</pre>',effect:'counter, condition and update in one line; known count.'},
  {label:'while',html:'<pre class="code">int slice = 1;\n<mark class="d">while</mark>(slice &lt;= numSlices) { ...; slice++; }</pre>',effect:'counter set before, updated inside; easy to forget slice++ (infinite loop).'}],
 rule:'Known number of repeats → for is neater; while works too.'},
quiz:[{q:'In ControlLoopApplet, what colour is circle 2?',options:['filled red','outline black','filled black','outline red'],answer:0,explain:'Colour was set to red after circle 1.',miss:{1:'It is filled (even).',2:'Red was set in turn 1.',3:'Even = fill.'},hint:'Colour set after drawing.'},
 {q:'Size of each slice when numSlices = 20:',options:['18 degrees','20 degrees','36 degrees','9 degrees'],answer:0,explain:'360/20.',miss:{1:'No.',2:'That is 10 slices.',3:'40 slices.'},hint:'360 ÷ 20.'},
 {q:'y position of circle a in the for loop:',options:['a*50 + 10','a*10 + 50','90','50'],answer:0,explain:'fillOval(90, a*50+10, 50, 50).',miss:{1:'Swapped.',2:'That is x.',3:'Size.'},hint:'Second argument.'}],
exam:[{q:'Q. Write an applet that uses a loop to draw shapes.',marks:'5 marks',a:`<pre class="code">import java.awt.*;
import java.applet.*;
/* &lt;applet code="ControlLoopApplet" width=300 height=300&gt; &lt;/applet&gt; */
public class ControlLoopApplet extends Applet {
    public void paint(Graphics gs) {
        for (int a = 1; a &lt;= 4; a++) {
            if (a % 2 == 0) {
                gs.fillOval(90, a*50 + 10, 50, 50);
                gs.setColor(Color.black);
            } else {
                gs.drawOval(90, a*50 + 10, 50, 50);
                gs.setColor(Color.red);
            }
        }
    }
}</pre><p>The loop draws four circles one below the other. Odd values of a draw outlines, even values draw filled circles. Output: outline (black), filled (red), outline (black), filled (red).</p>`}]});
function jBtn(x,y,w,h,t,k){k=k||'btn';const f=k==='btn'?'#e9e4d8':k==='lab'?'none':'#fff';return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(k==='btn'?4:0)+'" fill="'+f+'" stroke="'+(k==='lab'?'none':'#555')+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2+4)+'" text-anchor="middle" font-size="11" stroke="none" fill="#222">'+t+'</text>';}

L({id:'java:5.3.1',source:'OOP Using Java, Module V, 5.3 and 5.3.1',
core:`5.3: <b>AWT (Abstract Window Toolkit)</b> is a set of JDK libraries (classes and interfaces) for building GUIs; the same Java code runs on different operating systems. 5.3.1: AWT is an API for GUI/window-based applications. AWT components are <b>platform-dependent</b> (shown the way the OS draws them) and <b>heavyweight</b> (they use the OS's own resources). Package <b>java.awt</b> has classes such as Event, Choice, AWTEvent, Polygon, List, Robot, Panel. <b>Class hierarchy</b>: <b>Component</b> (abstract top class for every visible element; over a hundred public methods for events like mouse and keyboard, position and size; keeps foreground/background colour and font) → <b>Container</b> (can hold other components, even other containers; positions them, usually with a layout manager) → <b>Panel</b> (concrete Container, adds no new methods; a window with <b>no title bar, menu bar or border</b>; <b>superclass of Applet</b>; add components with add() and place them with setLocation(), setSize(), setPreferredSize(), setBounds()) and → <b>Window</b> (top-level window not inside anything; usually not used directly) → <b>Frame</b> (the usual "window": title bar, menu bar, borders, resizing corners; a Frame opened from an applet shows a warning like "Java Applet Window").`,
terms:[['Component','abstract base of all visible AWT elements'],['Container','component that holds components'],['Panel','borderless container; parent of Applet'],['Window','top-level window'],['Frame','window with title bar, menu bar, borders'],['Heavyweight','drawn by the OS, uses OS resources']],
analogy:{title:'a house plan',
 story:`<p><b>Component</b> is anything you can see in the house (a switch, a picture). A <b>Container</b> is something that holds things (a shelf). A <b>Panel</b> is a plain shelf with no frame, fixed into a wall: the applet lives on such a shelf inside the browser page. A <b>Window</b> is a free-standing cabinet; a <b>Frame</b> is that cabinet with a name plate (title bar), handles (menu bar) and edges (border).</p>`,
 map:[['Anything visible','Component'],['Something that holds things','Container'],['Plain shelf in a wall','Panel (Applet extends it)'],['Free-standing cabinet','Window'],['Cabinet with name plate and handles','Frame']],
 limit:'a shelf cannot hold another shelf in real life very well; Containers can be nested many levels deep.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. What AWT is, and its class hierarchy from Component down to Frame.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'AWT: Abstract Window Toolkit'},
  {id:'code',art:'doc',x:200,y:250,s:1,label:'one Java GUI program',ly:62},
  {id:'w',art:'pc',x:560,y:150,s:.8,label:'Windows look',ly:56},
  {id:'m',art:'laptop',x:560,y:270,s:.8,label:'macOS look',ly:56},
  {id:'l',art:'pc',x:560,y:390,s:.8,label:'Linux look',ly:56},
  {id:'f1',kind:'flow',from:'code',to:'w',art:'dot',n:2,period:1.3,o:0},
  {id:'f2',kind:'flow',from:'code',to:'m',art:'dot',n:2,period:1.3,arc:0,o:0},
  {id:'f3',kind:'flow',from:'code',to:'l',art:'dot',n:2,period:1.3,o:0},
  {id:'hw',kind:'text',x:800,y:270,size:14,text:'platform-dependent · heavyweight',o:0},
  {id:'co',kind:'box',x:480,y:110,w:300,h:56,text:'Component',sub:'abstract: every visible element',o:0,s:.6,fill:'#e6eef6'},
  {id:'ct',kind:'box',x:480,y:210,w:300,h:56,text:'Container',sub:'holds other components',o:0,s:.6,fill:'#eaf2e6'},
  {id:'pa',kind:'box',x:280,y:320,w:260,h:56,text:'Panel',sub:'no title bar · parent of Applet',o:0,s:.6,fill:'#fff6dc'},
  {id:'wi',kind:'box',x:680,y:320,w:260,h:56,text:'Window',sub:'top-level, rarely used directly',o:0,s:.6,fill:'#f8e3dc'},
  {id:'fr',kind:'box',x:680,y:430,w:260,h:56,text:'Frame',sub:'title bar, menu, borders',o:0,s:.6,fill:'#e6eef6'},
  {id:'ap',kind:'box',x:280,y:430,w:260,h:56,text:'Applet',size:16,o:0,s:.6,fill:'#efe6d4'},
  {id:'k1',kind:'flow',from:'ct',to:'co',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'k2',kind:'flow',from:'pa',to:'ct',art:'dot',n:1,period:1.2,o:0},
  {id:'k3',kind:'flow',from:'wi',to:'ct',art:'dot',n:1,period:1.2,o:0},
  {id:'k4',kind:'flow',from:'fr',to:'wi',art:'dot',n:1,period:1.2,arc:0,o:0},
  {id:'k5',kind:'flow',from:'ap',to:'pa',art:'dot',n:1,period:1.2,arc:0,o:0}
 ],
 steps:[
  {cap:'<b>AWT</b> is a set of JDK classes for building GUIs. The same code runs on different operating systems, but each OS <b>draws the components its own way</b>.',
   to:{f1:{o:1,d:.3},f2:{o:1,d:.4},f3:{o:1,d:.5},hw:{o:1,d:1.2}}},
  {cap:'So AWT components are <b>platform-dependent</b> and <b>heavyweight</b>: they use the OS\'s own resources.',
   to:{hw:{hl:1,d:.2}}},
  {cap:'The hierarchy: <b>Component</b> (every visible element) → <b>Container</b> (holds other components) → <b>Panel</b> and <b>Window</b>.',
   to:{title:{text:'AWT class hierarchy'},code:{o:0},w:{o:0},m:{o:0},l:{o:0},f1:{o:0},f2:{o:0},f3:{o:0},hw:{o:0,hl:0},co:{o:1,s:1,d:.2},ct:{o:1,s:1,d:.6},k1:{o:1,d:.8},pa:{o:1,s:1,d:1.1},k2:{o:1,d:1.3},wi:{o:1,s:1,d:1.5},k3:{o:1,d:1.7}}},
  {cap:'<b>Panel</b> has no title bar and is the parent of <b>Applet</b>. <b>Frame</b>, under Window, is the usual window with a title bar, menu bar and borders.',
   to:{ap:{o:1,s:1,d:.2},k5:{o:1,d:.4},fr:{o:1,s:1,d:.8},k4:{o:1,d:1}}}
 ]},
tryit:{sim:'model',intro:'Which class gives you this?',
 inputs:[{id:'n',label:'You want',type:'select',options:['a normal desktop window with a title bar','a borderless area inside an applet to group buttons','to handle a mouse click on any visible element','a box that can hold other components','a top-level window without using Frame'],value:0}],
 compute:v=>{const r=[['Frame','Title bar, menu bar, borders, resize corners.'],['Panel','No title or border; can be nested.'],['Component','Defines the event handling methods all elements share.'],['Container','Its job is holding and positioning components.'],['Window','Exists, but you usually use its subclass Frame.']][v.n];
  return{svg:'<pre class="out">'+r[0]+'</pre>',outs:[['Class',r[0],'']],note:'<b>Why:</b> '+r[1]};}},
example:{title:'a Frame with a Panel of buttons',
 html:`<pre class="code">import java.awt.*;
public class FrameDemo {
    public static void main(String[] a) {
        Frame f = new Frame("My Window");     // title bar, border
        Panel p = new Panel();                 // borderless container
        p.add(new Button("OK"));
        p.add(new Button("Cancel"));
        f.add(p);
        f.setSize(250, 100);
        f.setVisible(true);
    }
}</pre><p>A window titled "My Window" with two buttons. (Close it from the terminal; adding a WindowListener lets the X button work.)</p>`},
compare:{title:'Panel vs Frame',intro:'Both are containers.',
 items:[{label:'Panel',html:'<p><mark class="d">No</mark> title bar, menu bar or border<br>Lives inside another container<br>Superclass of Applet</p>',effect:'used for grouping inside a window or page.'},
  {label:'Frame',html:'<p><mark class="d">Has</mark> title bar, menu bar, border, resize corners<br>Top-level (subclass of Window)</p>',effect:'used as the main window of an application.'}],
 rule:'Inside something → Panel. Stand-alone window → Frame.'},
quiz:[{q:'Top class of the AWT hierarchy:',options:['Component','Container','Panel','Frame'],answer:0,explain:'Abstract base.',miss:{1:'Below Component.',2:'Lower.',3:'Lower.'},hint:'Every element.'},
 {q:'Applet is a subclass of:',options:['Panel','Frame','Window','Thread'],answer:0,explain:'That is why no title bar.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Borderless.'},
 {q:'AWT components are:',options:['platform-dependent and heavyweight','platform-independent and lightweight','only for applets','drawn by Java itself'],answer:0,explain:'Use OS resources.',miss:{1:'That is Swing.',2:'Also applications.',3:'That is Swing.'},hint:'OS.'},
 {q:'Which has a title bar and menu bar?',options:['Frame','Panel','Container','Component'],answer:0,explain:'Book.',miss:{1:'None.',2:'Abstract idea.',3:'No.'},hint:'Window.'}],
exam:[{q:'Q. Explain the AWT class hierarchy.',marks:'6 marks',a:'<p><b>AWT</b> (java.awt) is an API for GUI applications; its components are platform-dependent and heavyweight.</p><p><b>Component</b>: abstract class at the top; all visible elements are its subclasses; handles events (mouse, keyboard), position and size; stores foreground/background colours and font.</p><p><b>Container</b>: subclass of Component that can hold other components and containers; positions them (layout).</p><p><b>Panel</b>: concrete subclass of Container with no new methods; no title bar, menu bar or border; superclass of Applet.</p><p><b>Window</b>: top-level window not contained in any other object.</p><p><b>Frame</b>: subclass of Window with title bar, menu bar, borders and resizing corners; the usual application window.</p><p>(Diagram: Component → Container → Panel → Applet; Container → Window → Frame.)</p>'}]});

L({id:'java:5.3.2',source:'OOP Using Java, Module V, 5.3.2',
core:`5.3.2: java.awt is one of Java's biggest packages, organised top-down. Book table (main ones): <b>AWTEvent</b> (AWT events), AWTEventMulticaster, <b>BorderLayout</b> (5 regions: North, South, East, West, Center), <b>Button</b>, <b>Canvas</b> (blank window), <b>CardLayout</b> (one component visible at a time), <b>Checkbox</b>, <b>CheckboxGroup</b>, CheckboxMenuItem, <b>Choice</b> (pop-up list), <b>Color</b>, <b>Component</b>, <b>Container</b>, Cursor, <b>Dialog</b>, Dimension, Event, EventQueue, FileDialog, <b>FlowLayout</b> (left to right, top to bottom), <b>Font</b>, FontMetrics, <b>Frame</b>, <b>Graphics</b>, GraphicsDevice, GraphicsEnvironment, GridBagConstraints, <b>GridBagLayout</b>, <b>GridLayout</b> (2-D grid), Image, Insets, <b>Label</b>, <b>List</b>, MediaTracker, <b>Menu</b>, <b>MenuBar</b>, MenuComponent, MenuItem, MenuShortcut, <b>Panel</b>, Point, Polygon, PopupMenu, PrintJob, Rectangle, Robot (automated testing), <b>Scrollbar</b>, ScrollPane, SystemColor, <b>TextArea</b> (multi-line), TextComponent, <b>TextField</b> (single line). <b>Handling events in a Frame</b>: Frame is a Component, so it handles events like an applet. Book program WindowEvents: an applet and a child SampleFrame both implement <b>MouseListener</b> and <b>MouseMotionListener</b>, register with addMouseListener(this) / addMouseMotionListener(this), and in mouseEntered / mouseExited / mousePressed ("Down") / mouseReleased ("Up") / mouseDragged ("*") / mouseMoved store coordinates and call repaint(); paint() shows the message and "Mouse at x, y". A WindowAdapter subclass hides the frame on windowClosing. The applet shows the frame in start() and hides it in stop().`,
terms:[['MouseListener','mouseClicked, mouseEntered, mouseExited, mousePressed, mouseReleased'],['MouseMotionListener','mouseDragged, mouseMoved'],['WindowAdapter','class with empty window-event methods; override what you need'],['repaint()','ask for paint() to run again'],['getX(), getY()','mouse position in the event']],
analogy:{title:'a toolbox with labelled drawers',
 story:`<p>java.awt is a big <b>toolbox</b>. Some drawers hold <b>controls</b> people touch (Button, Checkbox, TextField, List, Choice, Scrollbar), some hold <b>containers</b> (Panel, Frame, Dialog), some hold <b>arrangers</b> (FlowLayout, BorderLayout, GridLayout, CardLayout, GridBagLayout), and some hold <b>drawing tools</b> (Graphics, Color, Font, Image). For events, you put a <b>doorbell</b> on a component (addMouseListener) and write what happens when it rings.</p>`,
 map:[['Control drawer','Button, Checkbox, TextField...'],['Container drawer','Panel, Frame, Dialog'],['Arranger drawer','layout managers'],['Drawing drawer','Graphics, Color, Font, Image'],['Doorbell','listener registration']],
 limit:'a toolbox does not react by itself; listeners make components react to the user.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. The main java.awt classes, and handling mouse events in a Frame.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'Main java.awt classes'},
  {id:'g1',kind:'box',x:170,y:150,w:260,h:70,text:'Controls',sub:'Button · Label · TextField · Checkbox',o:0,s:.6,fill:'#e6eef6'},
  {id:'g2',kind:'box',x:480,y:150,w:260,h:70,text:'Lists + menus',sub:'Choice · List · Menu · MenuBar',o:0,s:.6,fill:'#eaf2e6'},
  {id:'g3',kind:'box',x:790,y:150,w:260,h:70,text:'Containers',sub:'Frame · Panel · Dialog · ScrollPane',o:0,s:.6,fill:'#fff6dc'},
  {id:'g4',kind:'box',x:170,y:270,w:260,h:70,text:'Layouts',sub:'Border · Flow · Grid · Card',o:0,s:.6,fill:'#f8e3dc'},
  {id:'g5',kind:'box',x:480,y:270,w:260,h:70,text:'Drawing',sub:'Graphics · Color · Font · Image',o:0,s:.6,fill:'#e6eef6'},
  {id:'g6',kind:'box',x:790,y:270,w:260,h:70,text:'Events + more',sub:'AWTEvent · EventQueue · Robot',o:0,s:.6,fill:'#eaf2e6'},
  {id:'fr',kind:'box',x:300,y:260,w:340,h:220,text:'',o:0,s:.6,fill:'#fffdf8'},
  {id:'frb',kind:'box',x:300,y:165,w:340,h:30,text:'SampleFrame',size:13,o:0,fill:'#efe6d4'},
  {id:'ms',art:'dot',x:120,y:300,s:1,o:0},
  {id:'st',kind:'text',x:300,y:280,size:16,text:'',o:0},
  {id:'r1',kind:'text',x:720,y:200,size:15,text:'implements MouseListener,',o:0},
  {id:'r2',kind:'text',x:720,y:230,size:15,text:'MouseMotionListener',o:0},
  {id:'r3',kind:'text',x:720,y:290,size:15,text:'addMouseListener(this);',o:0},
  {id:'r4',kind:'text',x:720,y:320,size:15,text:'addMouseMotionListener(this);',o:0},
  {id:'r5',kind:'text',x:720,y:380,size:14,text:'a Frame is a Component: events work as in an applet',o:0}
 ],
 steps:[
  {cap:'<b>java.awt</b> is one of Java\'s biggest packages. Its classes fall into groups: controls, lists and menus, containers, layouts, drawing and events.',
   to:{g1:{o:1,s:1,d:.2},g2:{o:1,s:1,d:.5},g3:{o:1,s:1,d:.8},g4:{o:1,s:1,d:1.1},g5:{o:1,s:1,d:1.4},g6:{o:1,s:1,d:1.7}}},
  {cap:'A <b>Frame</b> is a Component, so it handles events like an applet. It <b>implements</b> the mouse listeners and <b>registers</b> itself.',
   to:{title:{text:'Mouse events in a Frame'},g1:{o:0},g2:{o:0},g3:{o:0},g4:{o:0},g5:{o:0},g6:{o:0},fr:{o:1,s:1,d:.2},frb:{o:1,d:.3},r1:{o:1,d:.6},r2:{o:1,d:.8},r3:{o:1,d:1.2},r4:{o:1,d:1.4},r5:{o:1,d:1.9}}},
  {cap:'Move the mouse in: <b>mouseEntered</b>. Press: <b>mousePressed</b>. Leave: <b>mouseExited</b>. Each handler shows a message.',
   to:{ms:{o:1,d:.1,x:300,y:300,m:1.2},st:{o:1,d:1.3,text:'Mouse entered'}}},
  {cap:'Press the button inside the frame: <b>mousePressed</b> runs.',
   to:{st:{text:'Mouse down',d:.3},ms:{s:1.5,d:.2}}},
  {cap:'Move out of the frame: <b>mouseExited</b> runs.',
   to:{ms:{x:560,y:420,s:1,m:1.2,d:.2},st:{text:'Mouse exited',d:1.2}}}
 ]},
tryit:{sim:'model',intro:'Simulate the WindowEvents applet: choose a mouse action at a point.',
 inputs:[{id:'e',label:'Event',type:'select',options:['mouse enters applet','mouse moves','mouse pressed','mouse released','mouse dragged','mouse leaves applet'],value:2},{id:'x',label:'x',min:0,max:270,step:10,value:120},{id:'y',label:'y',min:10,max:40,step:5,value:30}],
 compute:v=>{let s='',mx=0,my=10,vx=0,vy=0,m='';switch(v.e){case 0:s='Mouse just entered applet window.';mx=0;my=24;m='mouseEntered';break;case 1:vx=v.x;vy=v.y;m='mouseMoved (repaints only 0,0,100,20)';break;case 2:s='Down';mx=v.x;my=v.y;m='mousePressed';break;case 3:s='Up';mx=v.x;my=v.y;m='mouseReleased';break;case 4:s='*';mx=v.x;my=v.y;vx=v.x;vy=v.y;m='mouseDragged';break;case 5:s='Mouse just left applet window.';mx=0;my=24;m='mouseExited';break;}
  return{svg:jApWin(280,40,(s?jTxt(s,mx,my):'')+jTxt('Mouse at '+vx+', '+vy,0,10),{title:'WindowEvents'}),outs:[['Method called',m,'']],note:'Each handler saves the coordinates and message, then repaint() makes paint() draw them.'};}},
example:{title:'a smaller event example',
 html:`<pre class="code">import java.awt.*;
import java.awt.event.*;
import java.applet.*;
/* &lt;applet code="ClickMe" width=250 height=80&gt; &lt;/applet&gt; */
public class ClickMe extends Applet implements MouseListener {
    String msg = "Click anywhere"; int x = 10, y = 20;
    public void init() { addMouseListener(this); }
    public void mousePressed(MouseEvent e) { msg = "Down"; x = e.getX(); y = e.getY(); repaint(); }
    public void mouseReleased(MouseEvent e) { msg = "Up"; repaint(); }
    public void mouseClicked(MouseEvent e) { }
    public void mouseEntered(MouseEvent e) { }
    public void mouseExited(MouseEvent e) { }
    public void paint(Graphics g) { g.drawString(msg, x, y); }
}</pre>`},
compare:{title:'MouseListener vs MouseMotionListener',intro:'Two listener interfaces used in the book program.',
 items:[{label:'MouseListener',html:'<p>mouse<mark class="d">Clicked, Entered, Exited, Pressed, Released</mark></p>',effect:'button presses and entering/leaving.'},
  {label:'MouseMotionListener',html:'<p>mouse<mark class="d">Dragged, Moved</mark></p>',effect:'movement, with or without a button held.'}],
 rule:'Clicks and enter/leave → MouseListener. Movement → MouseMotionListener.'},
quiz:[{q:'Which AWT class creates a single-line text box?',options:['TextField','TextArea','Label','List'],answer:0,explain:'TextArea is multi-line.',miss:{1:'Multi-line.',2:'Display only.',3:'Selectable list.'},hint:'Field.'},
 {q:'BorderLayout has how many regions?',options:['5','4','3','9'],answer:0,explain:'N, S, E, W, Center.',miss:{1:'Plus Center.',2:'No.',3:'No.'},hint:'Compass + centre.'},
 {q:'mouseDragged belongs to:',options:['MouseMotionListener','MouseListener','WindowAdapter','ActionListener'],answer:0,explain:'Movement.',miss:{1:'Clicks.',2:'Windows.',3:'Buttons.'},hint:'Motion.'},
 {q:'Which class is for automated testing of AWT apps?',options:['Robot','Canvas','Insets','Cursor'],answer:0,explain:'Book table.',miss:{1:'Blank window.',2:'Borders.',3:'Pointer image.'},hint:'Automatic.'}],
exam:[{q:'Q. List any ten classes of the java.awt package with their use.',marks:'5 marks',a:'<p>1. <b>Button</b>: push button. 2. <b>Label</b>: displays text. 3. <b>TextField</b>: single-line text input. 4. <b>TextArea</b>: multi-line text. 5. <b>Checkbox</b>: check box. 6. <b>Choice</b>: pop-up list. 7. <b>List</b>: selectable list. 8. <b>Panel</b>: simplest container. 9. <b>Frame</b>: window with title bar and menu bar. 10. <b>BorderLayout / FlowLayout / GridLayout / CardLayout</b>: layout managers. 11. <b>Color</b>: colours. 12. <b>Font</b>: fonts. 13. <b>Graphics</b>: graphics context for drawing. 14. <b>Scrollbar</b>: scroll bar. 15. <b>Dialog</b>: dialog window.</p>'}]});

L({id:'java:5.3.3',source:'OOP Using Java, Module V, 5.3.3',
core:`5.3.3: a <b>layout manager</b> is an object of a class that implements <b>LayoutManager</b>; it positions and sizes components automatically. Set it with <code>void setLayout(LayoutManager obj)</code>; without setLayout the default is used. Pass <code>null</code> to position components yourself with <code>setBounds()</code>. <b>BorderLayout</b>: four narrow edges <b>NORTH, SOUTH, EAST, WEST</b> and a large <b>CENTER</b>; constructors BorderLayout() and BorderLayout(int hgap, int vgap); add with <code>add(comp, BorderLayout.NORTH)</code>. <b>FlowLayout</b>: like words in a text editor, left to right, top to bottom, wrapping to the next line; FlowLayout() centres with 5-pixel gaps; FlowLayout(int align) with LEFT, CENTER, RIGHT, LEADING, TRAILING; FlowLayout(int align, int hgap, int vgap). The book calls FlowLayout "the default": it is the default for <b>Panel and Applet</b> (a Frame's default is BorderLayout). <b>GridLayout</b>: 2-D grid; GridLayout() is one column; GridLayout(rows, cols); GridLayout(rows, cols, hgap, vgap); rows or cols may be 0 for unlimited. <b>CardLayout</b>: a deck of panels ("cards"), one visible at a time; add with <code>add(panel, "name")</code>; switch with <code>first(), last(), next(), previous(), show(container, name)</code> (next/previous wrap around). <b>GridBagLayout</b>: grid where components can have different sizes and rows can have different numbers of columns; each component has a <b>GridBagConstraints</b> object: anchor (default CENTER), fill (NONE, HORIZONTAL, VERTICAL, BOTH), gridx, gridy (default RELATIVE), gridwidth, gridheight (default 1), insets, ipadx, ipady, weightx, weighty (default 0.0).`,
terms:[['LayoutManager','interface for objects that arrange components'],['setLayout()','choose a layout manager'],['BorderLayout','N, S, E, W, CENTER'],['FlowLayout','rows like text, wraps'],['GridLayout','equal cells in rows and columns'],['CardLayout','one panel shown at a time'],['GridBagConstraints','per-component placement rules for GridBagLayout']],
analogy:{title:'arranging furniture',
 story:`<p><b>FlowLayout</b> is putting books on a shelf: left to right, then the next shelf. <b>BorderLayout</b> is a room with a sofa on each wall and a big carpet in the middle. <b>GridLayout</b> is an egg tray: every slot the same size. <b>CardLayout</b> is a stack of photo prints: you see only the top one and flip to the next. <b>GridBagLayout</b> is a custom cupboard where some shelves span two columns.</p>`,
 map:[['Books on a shelf','FlowLayout'],['Sofa on each wall + carpet','BorderLayout'],['Egg tray','GridLayout'],['Stack of photos','CardLayout'],['Custom cupboard','GridBagLayout'],['Placing by hand','setLayout(null) + setBounds()']],
 limit:'furniture stays put; layouts rearrange automatically when the window is resized.'},
watch:{sim:'scene',w:960,h:540,intro:'A short explainer video. Layout managers: BorderLayout, FlowLayout, GridLayout, CardLayout and GridBagLayout.',
 actors:[
  {id:'title',kind:'text',x:480,y:44,size:24,text:'BorderLayout'},
  {id:'n',kind:'box',x:480,y:130,w:520,h:50,text:'NORTH',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'s',kind:'box',x:480,y:390,w:520,h:50,text:'SOUTH',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'w',kind:'box',x:270,y:260,w:100,h:190,text:'WEST',size:14,o:0,s:.6,fill:'#eaf2e6'},
  {id:'e',kind:'box',x:690,y:260,w:100,h:190,text:'EAST',size:14,o:0,s:.6,fill:'#eaf2e6'},
  {id:'c',kind:'box',x:480,y:260,w:300,h:190,text:'CENTER',size:18,o:0,s:.6,fill:'#fff6dc'},
  {id:'bn',kind:'text',x:480,y:460,size:14,text:'add(comp, BorderLayout.NORTH) · default for Frame',o:0},
  {id:'f1',kind:'box',x:250,y:150,w:110,h:44,text:'One',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'f2',kind:'box',x:380,y:150,w:110,h:44,text:'Two',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'f3',kind:'box',x:510,y:150,w:110,h:44,text:'Three',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'f4',kind:'box',x:640,y:150,w:110,h:44,text:'Four',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'f5',kind:'box',x:380,y:210,w:110,h:44,text:'Five',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'f6',kind:'box',x:510,y:210,w:110,h:44,text:'Six',size:15,o:0,s:.6,fill:'#e6eef6'},
  {id:'fn',kind:'text',x:480,y:290,size:14,text:'left to right, wrap to next line · default for Panel and Applet',o:0},
  {id:'g1',kind:'box',x:380,y:340,w:90,h:50,text:'1',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'g2',kind:'box',x:480,y:340,w:90,h:50,text:'2',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'g3',kind:'box',x:580,y:340,w:90,h:50,text:'3',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'g4',kind:'box',x:380,y:400,w:90,h:50,text:'4',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'g5',kind:'box',x:480,y:400,w:90,h:50,text:'5',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'g6',kind:'box',x:580,y:400,w:90,h:50,text:'6',size:15,o:0,s:.6,fill:'#eaf2e6'},
  {id:'gn',kind:'text',x:480,y:465,size:14,text:'GridLayout(2, 3): a 2-D grid',o:0},
  {id:'k3',kind:'box',x:520,y:220,w:260,h:160,text:'card C',o:0,s:.6,fill:'#f8e3dc'},
  {id:'k2',kind:'box',x:500,y:240,w:260,h:160,text:'card B',o:0,s:.6,fill:'#fff6dc'},
  {id:'k1',kind:'box',x:480,y:260,w:260,h:160,text:'card A',o:0,s:.6,fill:'#e6eef6'},
  {id:'kn',kind:'text',x:480,y:400,size:14,text:'one card visible · first() · next() · previous() · show(c, name)',o:0},
  {id:'gb',kind:'text',x:480,y:440,size:14,text:'GridBagLayout: a grid where components can span cells · setLayout(null) + setBounds() to place by hand',o:0}
 ],
 steps:[
  {cap:'A <b>layout manager</b> positions components; set it with <b>setLayout()</b>. <b>BorderLayout</b> has four narrow edges and a big <b>CENTER</b>.',
   to:{n:{o:1,s:1,d:.2},s:{o:1,s:1,d:.4},w:{o:1,s:1,d:.6},e:{o:1,s:1,d:.8},c:{o:1,s:1,d:1},bn:{o:1,d:1.5}}},
  {cap:'<b>FlowLayout</b> places components like words: left to right, wrapping to the next line. <b>GridLayout</b> makes a 2-D grid.',
   to:{title:{text:'FlowLayout and GridLayout'},n:{o:0},s:{o:0},w:{o:0},e:{o:0},c:{o:0},bn:{o:0},f1:{o:1,s:1,d:.2},f2:{o:1,s:1,d:.35},f3:{o:1,s:1,d:.5},f4:{o:1,s:1,d:.65},f5:{o:1,s:1,d:.8},f6:{o:1,s:1,d:.95},fn:{o:1,d:1.2},g1:{o:1,s:1,d:1.6},g2:{o:1,s:1,d:1.7},g3:{o:1,s:1,d:1.8},g4:{o:1,s:1,d:1.9},g5:{o:1,s:1,d:2},g6:{o:1,s:1,d:2.1},gn:{o:1,d:2.3}}},
  {cap:'<b>CardLayout</b> is a deck of panels with one visible at a time; switch with next(), previous() or show(). <b>GridBagLayout</b> lets components span cells.',
   to:{title:{text:'CardLayout and GridBagLayout'},f1:{o:0},f2:{o:0},f3:{o:0},f4:{o:0},f5:{o:0},f6:{o:0},fn:{o:0},g1:{o:0},g2:{o:0},g3:{o:0},g4:{o:0},g5:{o:0},g6:{o:0},gn:{o:0},k3:{o:1,s:1,d:.2},k2:{o:1,s:1,d:.3},k1:{o:1,s:1,d:.4},kn:{o:1,d:.8}}},
  {cap:'next(): card A moves away and <b>card B</b> shows.',
   to:{k1:{o:0,x:200,m:.8,d:.2},gb:{o:1,d:1.2}}}
 ]},
tryit:{sim:'model',intro:'CardLayout: press buttons on the deck "Windows" / "Other".',
 inputs:[{id:'a',label:'Action',type:'select',options:['(start)','cardLO.show(osCards, "Other")','cardLO.show(osCards, "Windows")','cardLO.next(osCards) once','cardLO.next(osCards) twice','cardLO.last(osCards)','cardLO.first(osCards)'],value:0}],
 compute:v=>{const cur=[0,1,0,1,0,1,0][v.a];const card=cur===0?jBtn(40,50,110,22,'[x] Windows 07','box')+jBtn(160,50,110,22,'[ ] Windows 2010','box'):jBtn(60,50,80,22,'[ ] linux','box')+jBtn(160,50,80,22,'[ ] Mac OS','box');
  return{svg:jApWin(300,100,jBtn(90,8,60,22,'Windows')+jBtn(155,8,50,22,'Other')+'<rect x="30" y="40" width="250" height="42" fill="none" stroke="#bbb" stroke-dasharray="4 3"/>'+card,{title:'CardLayoutDemo'}),outs:[['Visible card',cur===0?'"Windows"':'"Other"','']],note:'Only one card is visible. next() and previous() wrap around: with two cards, next twice returns to the first.'};}},
example:{title:'BorderLayout program (corrected)',
 html:`<pre class="code">import java.awt.*;
import java.applet.*;
/* &lt;applet code="BorderLayoutDemo" width=400 height=200&gt; &lt;/applet&gt; */
public class BorderLayoutDemo extends Applet {
    public void init() {
        setLayout(new BorderLayout());
        add(new Button("This is across the top."), BorderLayout.NORTH);
        add(new Label("The footer message might go here."), BorderLayout.SOUTH);
        add(new Button("Right"), BorderLayout.EAST);
        add(new Button("Left"), BorderLayout.WEST);
        String s = "Welcome to the world of Java here we study how to use;\\n" +
                   "Border layout in program code.\\n";    // book missed the ;
        add(new TextArea(s), BorderLayout.CENTER);
    }
}</pre><p>FlowLayout checkbox demo (book): <code>setLayout(new FlowLayout(FlowLayout.LEFT));</code> then four Checkboxes ("Win07" checked), an ItemListener that calls repaint(), and paint() printing each box's getState().</p>`},
compare:{title:'FlowLayout vs GridLayout',intro:'Both put components in rows.',
 items:[{label:'FlowLayout',html:'<p>Components keep their <mark class="d">natural size</mark>; rows wrap</p>',effect:'like words in a paragraph.'},
  {label:'GridLayout',html:'<p>Every cell <mark class="d">same size</mark>; components stretch</p>',effect:'like an egg tray.'}],
 rule:'Natural sizes → Flow. Equal cells → Grid. Edges + centre → Border. One at a time → Card. Mixed sizes → GridBag.'},
quiz:[{q:'Default layout of an Applet/Panel:',options:['FlowLayout','BorderLayout','GridLayout','CardLayout'],answer:0,explain:'(Frame\'s default is BorderLayout.)',miss:{1:'That is Frame\'s default.',2:'No.',3:'No.'},hint:'Like text.'},
 {q:'To place components by hand:',options:['setLayout(null) and setBounds()','setLayout(new FlowLayout())','add(comp, "free")','GridLayout(0,0)'],answer:0,explain:'Book.',miss:{1:'Automatic.',2:'No.',3:'No.'},hint:'null.'},
 {q:'Which layout shows only one component (card) at a time?',options:['CardLayout','GridBagLayout','BorderLayout','FlowLayout'],answer:0,explain:'Deck of cards.',miss:{1:'No.',2:'Five regions.',3:'All visible.'},hint:'Deck.'},
 {q:'GridBagConstraints field that says how a component grows to fill its cell:',options:['fill','anchor','gridx','weightx'],answer:0,explain:'NONE, HORIZONTAL, VERTICAL, BOTH.',miss:{1:'Position in cell.',2:'Column.',3:'Extra space share.'},hint:'Fill.'},
 {q:'FlowLayout() default gap between components:',options:['5 pixels','0','10 pixels','1 pixel'],answer:0,explain:'Book.',miss:{1:'No.',2:'No.',3:'No.'},hint:'Five.'}],
exam:[{q:'Q. What is a layout manager? Explain any four layout managers.',marks:'8 marks',a:'<p>A layout manager is an object of a class that implements the LayoutManager interface. It decides the position and size of components in a container. It is set with <code>setLayout(LayoutManager obj)</code>; passing null disables it and components are placed with setBounds().</p><p><b>1. FlowLayout</b>: arranges components left to right, top to bottom like words in a text editor; default for Panel/Applet. Constructors: FlowLayout(), FlowLayout(int align), FlowLayout(int align, int hgap, int vgap); align = LEFT, CENTER, RIGHT, LEADING, TRAILING.</p><p><b>2. BorderLayout</b>: five regions NORTH, SOUTH, EAST, WEST, CENTER. BorderLayout(), BorderLayout(int hgap, int vgap). add(comp, BorderLayout.NORTH).</p><p><b>3. GridLayout</b>: components in a 2-D grid of equal cells. GridLayout(), GridLayout(rows, cols), GridLayout(rows, cols, hgap, vgap).</p><p><b>4. CardLayout</b>: several panels (cards), only one shown at a time; methods first(), last(), next(), previous(), show(container, name).</p><p><b>5. GridBagLayout</b>: flexible grid; each component\'s size and position set by GridBagConstraints (gridx, gridy, gridwidth, gridheight, fill, anchor, weightx, weighty, insets, ipadx, ipady).</p>'}]});

L({id:'java:5.3.4',source:'OOP Using Java, Module V, 5.3.4',
core:`5.3.4: a full applet using <b>CardLayout</b> (CardLayoutDemo, 300 x 100). It implements <b>ActionListener</b> (button clicks) and <b>MouseListener</b>. In init(): two Buttons "Windows" and "Other" are added (the applet's default FlowLayout places them). A Panel <code>osCards</code> gets <code>setLayout(cardLO)</code> where <code>cardLO = new CardLayout()</code>. Four Checkboxes are created ("Windows 07" checked). <b>winPan</b> holds the two Windows boxes; <b>otherPan</b> holds linux and Mac OS. The two panels are added to the deck with names: <code>osCards.add(winPan, "Windows"); osCards.add(otherPan, "Other");</code> then osCards is added to the applet. Listeners: <code>Win.addActionListener(this)</code>, <code>Other.addActionListener(this)</code>, <code>addMouseListener(this)</code>. <code>mousePressed</code>: <code>cardLO.next(osCards)</code> cycles cards. <code>actionPerformed</code>: if the source is Win, <code>show(osCards, "Windows")</code>, else <code>show(osCards, "Other")</code>. The other four MouseListener methods have empty bodies (required by the interface).`,
terms:[['ActionListener','actionPerformed(ActionEvent) for buttons'],['getSource()','which component fired the event'],['Deck panel','panel whose layout is CardLayout'],['Card','a panel added to the deck with a name'],['Empty implementation','interface methods you must still write']],
analogy:{title:'a two-page menu card',
 story:`<p>A restaurant table has a <b>menu stand</b> (osCards) showing one page at a time. Page "Windows" lists two dishes; page "Other" lists two others. Two <b>tabs</b> on top (buttons) jump to a named page (show). Tapping anywhere on the table (mousePressed) <b>flips to the next page</b> (next), wrapping around.</p>`,
 map:[['Menu stand','osCards Panel with CardLayout'],['Page','winPan / otherPan'],['Page name','"Windows" / "Other"'],['Tabs','Buttons with ActionListener'],['Tap the table','mousePressed → cardLO.next()']],
 limit:'a menu page does not remember ticks; Checkbox states stay when you flip away and back.'},
watch:{sim:'trace',intro:'init() builds the deck.',code:['Win = new Button("Windows"); Other = new Button("Other"); add(Win); add(Other);','cardLO = new CardLayout(); osCards = new Panel(); osCards.setLayout(cardLO);','Panel winPan = new Panel(); winPan.add(win07); winPan.add(win2010);','Panel otherPan = new Panel(); otherPan.add(linux); otherPan.add(mac);','osCards.add(winPan, "Windows"); osCards.add(otherPan, "Other");','add(osCards);','Win.addActionListener(this); Other.addActionListener(this); addMouseListener(this);'],
 steps:[{line:0,vars:{Win:{ref:'B1'},Other:{ref:'B2'}},heap:{B1:{cls:'Button',f:{label:'"Windows"'}},B2:{cls:'Button',f:{label:'"Other"'}}},note:'Two buttons placed by the applet\'s FlowLayout.'},
  {line:1,vars:{cardLO:{ref:'L'},osCards:{ref:'D'}},heap:{L:{cls:'CardLayout',f:{}},D:{cls:'Panel',f:{layout:'cardLO',cards:'[]'}}},note:'The deck panel uses CardLayout.'},
  {line:2,vars:{osCards:{ref:'D'},winPan:{ref:'P1'}},heap:{D:{cls:'Panel',f:{cards:'[]'}},P1:{cls:'Panel',f:{holds:'Windows 07, Windows 2010'}}},note:'Card 1 contents.'},
  {line:3,vars:{osCards:{ref:'D'},winPan:{ref:'P1'},otherPan:{ref:'P2'}},heap:{P1:{cls:'Panel',f:{holds:'Windows 07, Windows 2010'}},P2:{cls:'Panel',f:{holds:'linux, Mac OS'}}},note:'Card 2 contents.'},
  {line:4,vars:{osCards:{ref:'D'}},heap:{D:{cls:'Panel',f:{cards:'["Windows","Other"]',showing:'"Windows"'}}},note:'Named cards; the first added is shown first.'},
  {line:5,vars:{osCards:{ref:'D'}},heap:{D:{cls:'Panel',f:{cards:'["Windows","Other"]',showing:'"Windows"'}}},note:'Deck placed in the applet.'},
  {line:6,vars:{osCards:{ref:'D'}},heap:{D:{cls:'Panel',f:{cards:'["Windows","Other"]',showing:'"Windows"'}}},note:'Buttons → actionPerformed; mouse press → mousePressed.'}]},
tryit:{sim:'model',intro:'Run a sequence of user actions.',
 inputs:[{id:'s',label:'User does',type:'select',options:['clicks Other','clicks Other, then Windows','presses mouse on the applet background','presses mouse twice','clicks Other, then presses mouse'],value:0}],
 compute:v=>{const seq=[['actionPerformed: source is Other → show("Other")'],['show("Other")','show("Windows")'],['mousePressed → next()'],['next()','next() (wraps)'],['show("Other")','next() (wraps to Windows)']][v.s];const end=[1,0,1,0,0][v.s];
  const card=end===0?jBtn(40,50,110,22,'[x] Windows 07','box')+jBtn(160,50,110,22,'[ ] Windows 2010','box'):jBtn(60,50,80,22,'[ ] linux','box')+jBtn(160,50,80,22,'[ ] Mac OS','box');
  return{svg:'<div style="display:flex;gap:12px;flex-wrap:wrap">'+jApWin(300,100,jBtn(90,8,60,22,'Windows')+jBtn(155,8,50,22,'Other')+card,{title:'CardLayoutDemo'})+'<pre class="out">'+seq.join('\n')+'</pre></div>',outs:[['Final card',end?'"Other"':'"Windows"','']],note:'Buttons jump to a named card; mouse presses step through the deck in order.'};}},
example:{title:'the book\'s program',
 html:`<pre class="code">import java.awt.*;
import java.awt.event.*;
import java.applet.*;
/* &lt;applet code="CardLayoutDemo" width=300 height=100&gt; &lt;/applet&gt; */
public class CardLayoutDemo extends Applet implements ActionListener, MouseListener {
    Checkbox win07, win2010, linux, mac;
    Panel osCards; CardLayout cardLO; Button Win, Other;
    public void init() {
        Win = new Button("Windows"); Other = new Button("Other");
        add(Win); add(Other);
        cardLO = new CardLayout();
        osCards = new Panel();
        osCards.setLayout(cardLO);
        win07 = new Checkbox("Windows 07", null, true);
        win2010 = new Checkbox("Windows 2010");
        linux = new Checkbox("linux");
        mac = new Checkbox("Mac OS");
        Panel winPan = new Panel(); winPan.add(win07); winPan.add(win2010);
        Panel otherPan = new Panel(); otherPan.add(linux); otherPan.add(mac);
        osCards.add(winPan, "Windows");
        osCards.add(otherPan, "Other");
        add(osCards);
        Win.addActionListener(this); Other.addActionListener(this);
        addMouseListener(this);
    }
    public void mousePressed(MouseEvent me) { cardLO.next(osCards); }
    public void mouseClicked(MouseEvent me) { }
    public void mouseEntered(MouseEvent me) { }
    public void mouseExited(MouseEvent me) { }
    public void mouseReleased(MouseEvent me) { }
    public void actionPerformed(ActionEvent ae) {
        if (ae.getSource() == Win) cardLO.show(osCards, "Windows");
        else cardLO.show(osCards, "Other");
    }
}</pre>`},
compare:{title:'show() vs next()',intro:'Two ways to change the visible card.',
 items:[{label:'show(deck, "Other")',html:'<pre class="code">cardLO.<mark class="d">show</mark>(osCards, "Other");</pre>',effect:'jump straight to the card with that name.'},
  {label:'next(deck)',html:'<pre class="code">cardLO.<mark class="d">next</mark>(osCards);</pre>',effect:'go to the following card; after the last, back to the first.'}],
 rule:'Known card → show(name). Step through → next()/previous().'},
quiz:[{q:'What layout does osCards use?',options:['CardLayout','FlowLayout','BorderLayout','GridLayout'],answer:0,explain:'setLayout(cardLO).',miss:{1:'That is the applet.',2:'No.',3:'No.'},hint:'Deck.'},
 {q:'Pressing the mouse on the applet calls:',options:['cardLO.next(osCards)','cardLO.first()','show("Other")','repaint()'],answer:0,explain:'mousePressed.',miss:{1:'No.',2:'That is a button.',3:'No.'},hint:'Cycle.'},
 {q:'Why are mouseClicked, mouseEntered etc. written with empty bodies?',options:['An interface\'s methods must all be implemented','They speed up the applet','They are optional','For CardLayout'],answer:0,explain:'MouseListener has five methods.',miss:{1:'No.',2:'Not for interfaces.',3:'No.'},hint:'Interface rule.'},
 {q:'How does actionPerformed know which button was clicked?',options:['ae.getSource()','ae.getX()','ae.getName()','this'],answer:0,explain:'Compared with Win.',miss:{1:'Mouse.',2:'No.',3:'No.'},hint:'Source.'}],
exam:[{q:'Q. Write an applet that uses CardLayout.',marks:'8 marks',a:`<pre class="code">import java.awt.*;
import java.awt.event.*;
import java.applet.*;
/* &lt;applet code="CardLayoutDemo" width=300 height=100&gt; &lt;/applet&gt; */
public class CardLayoutDemo extends Applet implements ActionListener {
    Panel osCards; CardLayout cardLO; Button Win, Other;
    public void init() {
        Win = new Button("Windows"); Other = new Button("Other");
        add(Win); add(Other);
        cardLO = new CardLayout();
        osCards = new Panel();
        osCards.setLayout(cardLO);
        Panel winPan = new Panel();
        winPan.add(new Checkbox("Windows 07", null, true));
        winPan.add(new Checkbox("Windows 2010"));
        Panel otherPan = new Panel();
        otherPan.add(new Checkbox("linux"));
        otherPan.add(new Checkbox("Mac OS"));
        osCards.add(winPan, "Windows");
        osCards.add(otherPan, "Other");
        add(osCards);
        Win.addActionListener(this);
        Other.addActionListener(this);
    }
    public void actionPerformed(ActionEvent ae) {
        if (ae.getSource() == Win) cardLO.show(osCards, "Windows");
        else cardLO.show(osCards, "Other");
    }
}</pre><p><b>Working:</b> osCards is a panel with CardLayout holding two named cards. Only one card is visible. Clicking "Windows" or "Other" calls show() to display that card. (The book also adds a MouseListener whose mousePressed() calls cardLO.next(osCards) to cycle the cards.)</p>`}]});

