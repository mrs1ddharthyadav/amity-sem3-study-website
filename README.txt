BCA SEMESTER III STUDY WEBSITE
==============================
Open index.html in any browser (Chrome, Edge, Firefox, phone browser). It is one self-contained
file: no internet, AI account or API key is needed. Progress is saved in that browser.

WHAT IS IN IT
- One screen at a time: Home (5 subjects, illustrated) > Subject (its 5 modules) > Module (topics;
  open one topic to see its subtopics) > Lesson. 490 subtopics, exact book names and order (from the
  Contents pages of the five Amity books). Search button (or press /), "ready only" filter,
  Previous/Next, "Mark as studied", saved quiz results and the step you stopped at.
- Each READY lesson is 8 short steps, one per screen (Back/Next, or the arrow keys):
  big idea in short points + flip cards, everyday analogy, animation with play/pause/step and
  captions, "change it yourself" model, worked example, side-by-side "spot the difference",
  quiz one question at a time with feedback on the exact point missed, finish.
  Separate tab "Exam answer" = what I can write in the exam (short + long answer).

LESSONS COMPLETE (490 of 490). Every subtopic in all five subjects has a full lesson, in book order, nothing skipped.
Green Computing:   1.1.1, 1.1.2, 1.1.3, 1.1.4 (all of topic 1.1) | 1.2.1 to 1.2.7 | 1.3.1 to 1.3.7 | 1.4.1 to 1.4.3
                   (all of Module I)
                   2.1.1 to 2.4.4 (all of Module II)
                   3.1.1 to 3.5.3 (all of Module III)
                   4.1.1 to 4.4.7 (all of Module IV)
                   5.1.1 to 5.3.8 (all of Module V)
OOP Using Java:    1.1.1 to 1.4.3 (all of Module I)
                   2.1.1 to 2.3.5 (all of Module II)
                   3.1.1 to 3.3.4 (all of Module III)
                   4.1.1 to 4.4.5 (all of Module IV)
                   5.1.1 to 5.3.4 (all of Module V): Java is complete
Network Basics:    1.1.1 to 1.3.6 + Case Study (all of Module I)
                   2.1 unit: 1.1.1 to 1.1.8 (book body numbers 2.1.1 to 2.1.7)
                   2.2.1 to 2.3.4 (all of Module II)
                   3.1.1 to 3.2.15 (all of Module III)
                   4.1.1 to 4.5.5 (all of Module IV)
                   5.1.1 to 5.5.5 (all of Module V): Network Basics is complete
DBMS:              1.1.1 to 5.2.7 (all of Modules I to V): Introduction to DBMS is complete
Statistics:        1.1.1 to 5.4.1 (all of Modules I to V): Computational Statistics is complete

BOOK GAPS (marked "check book" / "check title", need your confirmation)
- Network Basics Module I has no title printed.
- Network 2.1 subtopics are numbered 1.1.1-1.1.8 in the book; 1.1.5 and 1.1.7 have the same name.
  The body has one Ethernet section: 1.1.5 covers its first half, 1.1.7 its second half.
- Network 2.2.7 (Request for Comments) has a heading but no text in the book; the lesson
  uses the book's RFC mentions plus standard facts.
- Network 3.2.8 repeats the name of 3.2.6 (its lesson covers connection-oriented mux/demux);
  Contents 3.2.9-3.2.15 = body headings 3.2.8-3.2.14. Network 5.5 has no number on the Contents page.
- Network 4.2.6 "Hierarchical Algorithm": the book prints machine-learning clustering text; the lesson
  teaches hierarchical routing and summarises the printed text. Network 4.4.3 Internetwork Routing
  has no text in the chapter (lesson uses standard textbook content); chapter numbers 4.4.3 =
  Contents 4.4.4, and IPv6 4.4.7 / 4.5.5 headings have no number in the chapter.
- Network 5.4.4 Repeaters is printed as a second "5.4.5" in the chapter. Gateway types in 5.4.3 lost
  their names in the PDF (network, cloud storage, I2O, IoT, VoIP trunk restored). 5.5.5 prints
  "display ..." for IOS show commands; lessons use the real commands and say so.
- Java 5.2.3 is missing from the Contents page (found inside the chapter).
- Statistics 1.2.2 printed as "1.1.2"; 2.5.5 "Combined Mean" sits under Dispersion; 4.2 has no number.
- Repeated topics: Green 2.1.7=3.1.1, 2.1.8=3.1.3, 2.1.10=3.3.4; Stats skewness/moments/kurtosis in Modules II and III.

FOR EDITING: src/ has the source (lessons in src/js/lessons/*.js). Rebuild with:  bash tools/build.sh
- DBMS book errors corrected inside lessons: CREATE DOMAIN typo (3.1.1); duplicate "R" in the outer-join EMP table (3.2.3, it is Ravi); natural join output missing E_CODE (3.2.3); ALTER ADD PRIMARY KEY on a table that already has one (3.2.5); the BCNF EMP example is not even in 2NF (4.2.6); 4NF STUDENT table missing course/hobby combinations (4.2.8); 5NF example is already in 5NF (4.2.10); quick-test schedule in 5.1.9 is not strict.
- Statistics book errors corrected inside lessons: 86 °F/50 °F example should be 59 °F (1.2.2); "implausible" methods means reliable (1.3.1); import/export row reading names wrong countries (1.4.1); wage table says "per month" for daily income and "each group 50 workers" for the total (1.5.2); box plot boys list mistyped (two 22s, no 26) so Q2/Q3/mean differ, and girls' 28 is an outside value, not far out (1.5.4). Module II: mean 391 should be 339 (2.2.1); weighted mean 50.14 (2.2.4); f of 10-20 is 8 (2.2.6); 145 should be 148 (2.5.2); 68% not 63% (2.5.13); 180 companies not 1000 (2.6.1); denominator 410 not 140 (2.6.2); College B total 1800 (2.6.3). Module III: children Q3 needs the (N + 1)/4 rule (3.1.4); Bowley is unit-free (3.1.4); raw-moment mu3 is -480 (3.2.1); coin toss excess kurtosis is -2 (3.2.1); Kelly kurtosis needs 2 in the denominator (3.2.1); Sheppard mu4 is 23.49 (3.2.5); N is 20 and the skew is negative (3.2.6); 1,2,3,4,10 gives beta2 2.79 (3.2.7).
- Statistics Module IV/V book errors corrected inside lessons: Pearson's r dates from 1896 (not 1986) and "Gallon" is Galton; "sigma-x sigma-y" misprinted; "casually" means causally; Yerkes-Dodson misspelt; missing tables replaced with the book's own 4.3.3 data; several sums fixed (4.2.2 r = 0.985, 4.2.3 r = 0.93, 4.2.4 r = 0.99, 4.5.2 multiple regression b0 20.04, b1 2.86, b2 -1.86, 4.5.5 intercept 14.17); 4.5.2 heading does not match its text. Module V: complete disassociation is (AB) = 0; two three-attribute consistency conditions misprinted (5.1.2); missing working for Q, chi-square, C and T filled in; copyright-poll C = 0.20 is 'weak' on the book's own scale, not 'negligible' (5.3.2); chi-square conditions say 10 per cell but the text uses 5 (5.3.1); brothers/sisters chi-square is significant even though C is very weak (5.4.1). Missing tables (wafer case study, 4 x 5 age/health) are noted; practice data is labelled as such.
