---
title: "What Could Possibly Go Wrong? When Agents Meet Invoices, or Why SaaS Will Not Survive"
summary: "Tonight: the cheapest model on the price list checks two hundred invoices. A free kit off the internet refuses to fall apart. And a laptop spends twenty-two minutes on a single invoice.<br><br>In April we gave the same invoices to five language models, watched them miss the mistakes, and declared enterprise software safe. <strong>This time we tested what the market was actually afraid of, an agent, and tried three times to make it fail.</strong><br><br>It kept starting. The only thing we managed to wreck was a caravan, and the caravan was ours."
date: "January 2027"
published: 2027-01-01T05:00:00Z
tags: ["agents", "claude-agent-sdk", "mcp", "invoices", "build-vs-buy"]
stack: ["Claude Agent SDK", "Pydantic AI", "Claude-Haiku-5.5", "Gemma-4:12B"]
---


<h2>Quick Brief</h2>
<ul>
<li><strong>Experiment:</strong> The two hundred invoices that <a href="/notes/06-too-dangerous-to-release" target="_blank">beat five language models in April</a>, handed to an AI agent. Then three attempts to make the agent fail by swapping its parts for cheaper ones: the cheapest model from one of the most advanced AI labs, a free open-source harness, and finally a free model on a laptop.</li>
<li><strong>Why it matters:</strong> Businesses pay for office software by the seat, and AI companies charge for the models and the tooling that are meant to replace it. Both prices assume that the part being sold is hard to get anywhere else. This tests whether it is.</li>
<li><strong>Key finding:</strong> On our invoices, none of it was. The cheapest model, then a free harness from another maker, then a free model on a laptop all did the job: not one wrong amount was approved in any round, and two hundred invoices cost $0.21. An agent is a language model plus ordinary tools, and every part can be had cheaply or for nothing. What cannot be downloaded is knowing what the correct answer is, and taking responsibility for it.</li>
</ul>

<h2>Context</h2>

<p>In 2003 a British motoring programme bought an elderly Toyota Hilux and set out to kill it. It dropped a caravan on it. It set it on fire. Finally it parked the thing on the roof of a tower block and blew up the tower block. After every attempt a man climbed in and turned the key, and after every attempt it started. Hold that thought.</p>

<img src="/images/articles/11-what-could-possibly-go-wrong/hilux-caravan.jpg" alt="A caravan in mid-air above a battered red Toyota Hilux, from the BBC programme Top Gear" style="max-width:620px;width:100%;display:block;margin:1.5rem auto 0.4rem;">
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>Pictured: our April forecast (above) and an AI agent (below). Only one of them drives home. Image: BBC, Top Gear.</em></p>

<p>January is the month for forecasts: new ones are issued, and last year's are quietly not mentioned. For good reason. A forecast is an asset on the day it is published and a liability every day after, and ours has been a liability since April, when we published it under the title <a href="/notes/06-too-dangerous-to-release" target="_blank"><em>Why SaaS Will Survive</em></a>.</p>

<p>It was the year of the <a href="https://techcrunch.com/2026/03/01/saas-in-saas-out-heres-whats-driving-the-saaspocalypse/" target="_blank">SaaSpocalypse</a>. A year ago the market decided that AI would do the office work. Office software is sold per user, nobody buys a licence for a colleague who no longer exists, and software shares duly lost a quarter of their value in two months. The offices themselves, it was said, would make perfectly good data centres.</p>

<p>When everybody agrees, the fun is in disagreeing. So we disagreed. We handed five language models two hundred invoices, one at a time, asked whether the total at the bottom was right, watched them fail, and announced that enterprise software was safe.</p>

<p>Contrarian takes are a pleasure to write: everybody else is wrong, and one gets to explain why. The flaw in the genre is that the crowd is right more often than is comfortable. Not to put ourselves in the same bracket as Nobel laureates, but in 1998 one of them gave the internet <a href="https://www.snopes.com/fact-check/paul-krugman-internets-effect-economy/" target="_blank">the economic future of the fax machine</a>.</p>

<p>Our own flaw was more obvious, and hence more embarrassing. The market had never been afraid of a language model answering one question. <strong>It was afraid of agents.</strong> And an agent is the one thing we had not tested.</p>

<p>So this time we gave the same two hundred invoices to an agent. And then, in the spirit of the programme, we tried to kill the agent. Three times. The programme only threw things at its truck. We went one further and swapped the parts. An agent has three: a language model, the software around it, and the data centre it runs in. In each round one of them is replaced by something cheaper: first the model, then the software, finally the data centre.</p>

<p>How hard can it be?</p>

<h2>Previously, on&hellip;</h2>

<p>For anyone with better things to do than read our back catalogue &ndash; a constituency we understand to be large &ndash; a flashback. Last April we published a note called <a href="/notes/06-too-dangerous-to-release" target="_blank"><em>Too Dangerous to Release: When LLMs Meet Invoices, or Why SaaS Will Survive</em></a>. It was about the invoice.</p>

<p>Some say the invoice is the most boring document in the world. Some say it is the first office job that AI will take. And some say that AI can read one, and with it replace the entire accounts department. All we know is, a year ago the market believed all three.</p>

<p>Enter the SaaSpocalypse, as a trader at Jefferies christened it. A quarter of an industry had just been wiped out on the strength of a claim, yet nobody seemed to have checked it. So we did. The claim was that a language model can do the invoice. Testing it takes invoices whose right answer is known in advance, and nobody hands those out. So we built our own. Which brings us to this.</p>

<p>This&hellip; is <a href="https://huggingface.co/datasets/jngb-labs/InvoiceBenchmark" target="_blank">the invoice</a>. We built two hundred of them. It comes with three ways to write a number (1,000.00 if you are English, 1.000,00 if you are German, and 1&rsquo;000.00 if you are Swiss and wish to be difficult), because Europe cannot agree on a comma. Similar non-standard equipment includes four ways to state VAT and five ways to grant a discount. <strong>And in forty of them, fitted at the factory, a deliberate mistake: a total that does not follow from the lines above it.</strong></p>

<img src="/images/articles/11-what-could-possibly-go-wrong/invoice-0025.png" alt="Invoice INV-2026-0025 from the dataset: one line item of 11'303.20, statutory VAT of 2'260.64, and a printed total of 13'156.92 EUR" style="max-width:560px;width:100%;display:block;margin:1.5rem auto 0.4rem;border:1px solid #d8d2c6;">
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>One of the forty. One line, one tax, one sum: 11&rsquo;303.20 plus 2&rsquo;260.64 is 13&rsquo;563.84. The invoice says 13&rsquo;156.92. Copy the bottom line and you are &euro;406.92 out. Add up, and you are not.</em></p>

<p>Then we lined up five language models to check them, the smallest running on a laptop, the largest on eight rented graphics cards at &euro;23 an hour. Each was shown one invoice at a time and asked two questions. How much does this invoice ask us to pay? And if you add up the individual items on the invoice, is that actually the correct amount?</p>

<h2>An Engine Is Not a Car</h2>

<p>Five models, two hundred invoices, two questions. On the first question, they were brilliant. Show the best of them an invoice, ask what it says at the bottom, and it got the number right 95 times in 100. Then came the second question. We showed it an invoice where the total at the bottom was wrong and asked what it should have been, and it got that right less than one time in five. <strong>The language model could read you the bill. It just could not tell you that you were being overcharged.</strong></p>

<p>That was it? <em>That</em> was the SaaSpocalypse? On 24 April we initiated coverage of enterprise software with a Buy, price target presumably forever.</p>

<svg viewBox="0 0 680 300" role="img" aria-label="Line chart, 2026: an index of US software shares against the S&amp;P 500, both set to 100 at the end of 2025" style="max-width:680px;width:100%;display:block;margin:1.6rem auto 0.4rem;font-family:inherit;">
<line x1="44" y1="243.5" x2="560" y2="243.5" stroke="#e2dccf" stroke-width="1" />
<text x="36" y="247.5" font-size="11" fill="#8a857c" text-anchor="end">70</text>
<line x1="44" y1="198.4" x2="560" y2="198.4" stroke="#e2dccf" stroke-width="1" />
<text x="36" y="202.4" font-size="11" fill="#8a857c" text-anchor="end">80</text>
<line x1="44" y1="153.3" x2="560" y2="153.3" stroke="#e2dccf" stroke-width="1" />
<text x="36" y="157.3" font-size="11" fill="#8a857c" text-anchor="end">90</text>
<line x1="44" y1="108.2" x2="560" y2="108.2" stroke="#2b2b2b" stroke-width="1" stroke-dasharray="2 3"/>
<text x="36" y="112.2" font-size="11" fill="#8a857c" text-anchor="end">100</text>
<line x1="44" y1="63.1" x2="560" y2="63.1" stroke="#e2dccf" stroke-width="1" />
<text x="36" y="67.1" font-size="11" fill="#8a857c" text-anchor="end">110</text>
<text x="63.8" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Jan</text>
<text x="103.5" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Feb</text>
<text x="143.2" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Mar</text>
<text x="192.8" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Apr</text>
<text x="232.5" y="288" font-size="11" fill="#8a857c" text-anchor="middle">May</text>
<text x="272.2" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Jun</text>
<text x="321.8" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Jul</text>
<text x="361.5" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Aug</text>
<text x="411.2" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Sep</text>
<text x="450.8" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Oct</text>
<text x="490.5" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Nov</text>
<text x="540.2" y="288" font-size="11" fill="#8a857c" text-anchor="middle">Dec</text>
<polyline points="44.0,108.2 53.9,112.8 63.8,105.7 73.8,107.3 83.7,108.9 93.6,107.1 103.5,108.0 113.5,113.8 123.4,108.8 133.3,111.0 143.2,119.9 153.2,126.5 163.1,135.4 173.0,144.9 182.9,130.7 192.8,115.3 202.8,95.2 212.7,92.7 222.6,88.4 232.5,77.3 242.5,76.3 252.4,72.0 262.3,65.0 272.2,77.3 282.2,74.6 292.1,71.3 302.0,82.9 311.9,72.6 321.8,66.0 331.8,73.6 341.7,76.4 351.6,71.1 361.5,54.0 371.5,52.0 381.4,58.9 391.3,56.6 401.2,56.0 411.2,59.9 421.1,61.6 431.0,55.2 440.9,56.4 450.8,50.5 460.8,60.5 470.7,62.7 480.6,65.5 490.5,78.8 500.5,66.3 510.4,108.5 520.3,83.4 530.2,83.5 540.2,98.4 550.1,84.0 560.0,75.6" fill="none" stroke="#8a857c" stroke-width="1.8"/>
<polyline points="44.0,108.2 53.9,131.0 63.8,121.1 73.8,149.0 83.7,151.5 93.6,182.4 103.5,215.1 113.5,213.8 123.4,222.1 133.3,218.8 143.2,192.1 153.2,207.9 163.1,212.9 173.0,238.4 182.9,224.0 192.8,247.6 202.8,204.2 212.7,203.7 222.6,197.7 232.5,178.9 242.5,176.3 252.4,167.0 262.3,135.0 272.2,159.3 282.2,180.8 292.1,187.5 302.0,191.2 311.9,168.8 321.8,173.6 331.8,172.0 341.7,192.1 351.6,164.6 361.5,130.7 371.5,125.0 381.4,127.9 391.3,102.3 401.2,122.9 411.2,135.6 421.1,123.8 431.0,116.9 440.9,106.8 450.8,89.1 460.8,123.9 470.7,97.8 480.6,124.1 490.5,146.6 500.5,137.0 510.4,176.8 520.3,152.3 530.2,138.1 540.2,154.1 550.1,123.5 560.0,121.7" fill="none" stroke="#8a6d4b" stroke-width="2.4"/>
<text x="568" y="79.6" font-size="12" fill="#8a857c">S&amp;P 500, +7%</text>
<text x="568" y="125.7" font-size="12" font-weight="bold" fill="#8a6d4b">Software, -3%</text>
<circle cx="212.7" cy="203.7" r="4.5" fill="#fff" stroke="#2b2b2b" stroke-width="1.6"/>
<line x1="212.7" y1="210.7" x2="238.7" y2="233.7" stroke="#2b2b2b" stroke-width="1"/>
<text x="242.7" y="239.7" font-size="12" font-weight="bold" fill="#2b2b2b">We say Buy, 24 April</text>
<text x="242.7" y="254.7" font-size="11" fill="#8a857c">software since: +23%, market: +4%</text>
<text x="97.5" y="241.1" font-size="11" fill="#8a857c" text-anchor="middle">&ldquo;SaaSpocalypse&rdquo;</text>
</svg>
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>The SaaSpocalypse, with the rest of the market for scale. The small circle is us. US software shares (iShares Expanded Tech-Software ETF) against the S&amp;P 500 (SPDR ETF), weekly closes, end of 2025 = 100. Source: Yahoo Finance.</em></p>

<p>Software shares have since gained 23 per cent against the market's 4, which makes it the best call we made all year. And yet we made it by testing the wrong thing. Each model got one question and one attempt, with no calculator and no second look, which is not what the market had been worried about. <strong>Nobody was afraid of a model answering one question; they were afraid of agents.</strong></p>

<p>So this time we ran the test with an agent. Same two hundred invoices, because we still have them and it seems a shame to waste them.</p>

<p>But what exactly is an agent? An agent, as <a href="/notes/08-on-agents" target="_blank">we laid out in July</a>, is the continuation of a language model by other means, those other means being a loop. Think of the model as an engine. It does exactly one thing, which is produce text, and it does it magnificently. However, not every problem can be solved by imitating language. Arithmetic is the famous one: a language model <a href="https://huggingface.co/spaces/jngb-labs/LLMCalculator" target="_blank">cannot calculate</a>; it can only write down what a calculation usually looks like. And an engine, however magnificent, takes you nowhere on its own. It needs the rest of the car: wheels, steering, something to be bolted into.</p>

<p>The rest of the car is called the harness: perfectly ordinary software, wrapped around the model. <strong>The harness runs the loop: the model asks for something, the harness fetches it, the model looks at the result and asks for the next thing.</strong> The things it can ask for are called tools &ndash; a calculator, say. Engine, loop, tools: the whole car, and the whole car is the agent.</p>

<img src="/images/articles/11-what-could-possibly-go-wrong/anthropic-agent-loop.png" alt="Anthropic's diagram of the agent loop: a prompt goes in, the model evaluates, calls tools, gets the results back and evaluates again, until no tool calls are left and the final answer comes out" style="max-width:620px;width:100%;display:block;margin:1.5rem auto 0.4rem;border-radius:6px;">
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>The whole trick, as the manufacturer draws it: two green boxes and an arrow back. For &ldquo;Claude&rdquo;, read any model. Source: <a href="https://code.claude.com/docs/en/agent-sdk/agent-loop" target="_blank">Anthropic, Claude Agent SDK documentation</a>.</em></p>

<p>Anyone who has not spent the past year under a rock has met one. What Anthropic sells under the name Claude stopped being a language model some time ago. It is a language model, a loop and a set of tools, with a pleasant interface on top. <strong>Take the loop and the tools away, and it can only tell you how your job is done. Leave them in, and it does the job.</strong></p>

<p>Anthropic gives its harness away. It is called the <a href="https://code.claude.com/docs/en/agent-sdk/overview" target="_blank">Claude Agent SDK</a>: not open source, but free of charge, to anyone. Why would a company give that away for nothing? Because it only takes Anthropic's own engines, and every word those read or write is billed. <strong>The harness costs nothing. But the only engine that fits is an Anthropic model of your choice, and those are on a meter.</strong></p>

<p>Out of the box, Anthropic's harness lets the model loose on whatever computer you install it on: its files, its command line, the web. That is splendid for programmers and alarming for anything that approves payments. So we switched all of it off and gave the agent exactly three tools of our own: one to fetch an invoice, one to do sums, one to record its decision.</p>

<p>The rules live in those tools, not in the instructions. Suppose the agent decides to approve an invoice whose lines do not add up. It can ask. The tool says no. It can ask politely, or forty times, and the tool still says no. In the same way, anything above &euro;400,000 waits for a human signature, and every step goes into a log that nobody can edit. All of it is 190 lines of code, written quickly and without drama, with Claude doing most of the typing. The agent's own brief is shorter still: <a href="/agent-instructions.txt" target="_blank">a page of plain English</a>.</p>

<img src="/images/articles/11-what-could-possibly-go-wrong/agent-hearing.png" alt="Terminal session: the agent is asked what it is, what it can do and who is left to blame" style="max-width:620px;display:block;margin:1.5rem auto;">
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>The Claude Agent SDK in its natural habitat: the terminal. This is what Claude Code looks like with the bodywork off: an engine, a steering wheel and a meter. You type, it answers, the meter runs.</em></p>

<p>That is the whole agent. Time to find out what it takes to break it.</p>

<p><em>Status: one agent, assembled. Damage so far: four cents.</em></p>

<h2>A Reasonably Priced Model</h2>

<p>Round one. The easiest way to kill an agent is to give it a feeble engine, so we did not reach for Anthropic's best model. We reached for its cheapest. <a href="https://www.anthropic.com/claude/haiku" target="_blank">Haiku</a> is the one at the bottom of the price list, the one the salesman mentions last, and quietly.</p>

<p>We were confident. April's models could read an invoice and could not check one, and this was the smallest thing on sale. It would read all two hundred, wave through the forty with a wrong total, and we would be home in time for tea. What could possibly go wrong?</p>

<p>We pressed the button. The first invoices went through. Then the first of our planted mistakes came round, the kind that had finished every model in April. It fetched the invoice. It asked for the calculator. It added up the lines, noticed that the answer was not the one printed at the bottom, and refused to approve it.</p>

<p>And then it did that thirty-nine more times. Two hundred invoices, eight seconds each. Every printed total read correctly. <strong>All forty planted mistakes caught. Wrong amounts approved for payment: none.</strong> Not one.</p>

<p>And the bill for the lot, all two hundred, came to twenty-one cents. Worth bearing in mind the next time somebody in accounts clears their throat and mentions a pay rise.</p>

<p>So, a first conclusion: A language model on its own will not replace the accounts department; that much of April stands. <strong>A language model with a calculator and a loop checked every invoice we have, and the cheapest one on the price list was enough for it.</strong> It was also quick and easy to set up.</p>

<p>Which raises a question. If the model is not what makes the difference, what is? The obvious suspect is the harness, which Anthropic's own engineers build and use every day. Perhaps this, finally, is the moat the AI companies have been looking for: not the engine, but everything around it.</p>

<p>There is only one way to find out.</p>

<p><em>Status: still running. Damage: 21 cents, and some pride.</em></p>

<h2>Ambitious but Rubbish?</h2>

<p>Round two. So far: Anthropic's cheapest model, in Anthropic's own harness, and it passed. Now the model stays and the harness goes, swapped for one that is free, open source and made by somebody else.</p>

<p>Of those there is no shortage. Open-source harnesses are the kit cars of this industry: you bring your own engine, and every large technology company keeps one in the garage. <a href="https://github.com/openai/openai-agents-python" target="_blank">OpenAI</a>, <a href="https://github.com/google/adk-python" target="_blank">Google</a> and <a href="https://github.com/microsoft/agent-framework" target="_blank">Microsoft</a> each have one: free, open source, and perfectly happy to run a rival's model. LangChain has two, one of which comes, in its makers' words, with <a href="https://github.com/langchain-ai/deepagents" target="_blank">the batteries included</a>.</p>

<p>We settled on <a href="https://ai.pydantic.dev" target="_blank">Pydantic AI</a> for the opposite reason: it is the smallest thing that still counts as a harness. The loop, a mount for nearly any model on the market, a socket for your own tools, and that is your lot: any tool you want, you write yourself or plug in. For a job like ours the choice hardly matters anyway. Our agent needs a loop and three tools, and every one of them has a loop.</p>

<table style="border-collapse:collapse;margin:1.5rem auto;font-size:0.92rem;">
<tr style="border-bottom:2px solid #ddd;"><th style="text-align:left;padding:6px 12px;"></th><th style="text-align:center;padding:6px 12px;">Claude Agent SDK<br><span style="font-weight:normal;">the factory car</span></th><th style="text-align:center;padding:6px 12px;">Pydantic AI<br><span style="font-weight:normal;">the kit car</span></th></tr>
<tr><td style="text-align:left;padding:6px 12px;">Who makes it</td><td style="text-align:center;padding:6px 12px;">Anthropic</td><td style="text-align:center;padding:6px 12px;">Pydantic (a company)</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Runs the loop</td><td style="text-align:center;padding:6px 12px;">yes</td><td style="text-align:center;padding:6px 12px;">yes</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Which models</td><td style="text-align:center;padding:6px 12px;">Anthropic's only</td><td style="text-align:center;padding:6px 12px;">nearly any, free ones too</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Tools included</td><td style="text-align:center;padding:6px 12px;">files, command line, web</td><td style="text-align:center;padding:6px 12px;">none</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Takes tools you wrote</td><td style="text-align:center;padding:6px 12px;">yes</td><td style="text-align:center;padding:6px 12px;">yes</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Lower price for repeated text</td><td style="text-align:center;padding:6px 12px;">on</td><td style="text-align:center;padding:6px 12px;">off until switched on</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Open source</td><td style="text-align:center;padding:6px 12px;">no</td><td style="text-align:center;padding:6px 12px;">yes</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Price</td><td style="text-align:center;padding:6px 12px;">free</td><td style="text-align:center;padding:6px 12px;">free</td></tr>
</table>
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>What is in the box. One arrives with the heated seats already on. The other arrives flat, with an Allen key.</em></p>

<p>So: same model, same three tools, same instructions, same two hundred invoices. Only the harness is different. If the harness is the moat, this is where the wheels should come off.</p>

<p>We bolted it together, checked the nuts twice and stood well back. Frankly, we were expecting a bang: a total read wrong, a broken invoice waved through, something. We waited. Two hundred invoices later we were still waiting. Every total read, forty of forty caught, nothing wrong approved. Ambitious. Not, irritatingly, rubbish. <strong>If there is a moat, it is not the harness.</strong></p>

<p>It did cost more, mind: thirty cents instead of twenty-one. The reason is dull. An agent re-reads its whole conversation every time it goes round the loop, and Anthropic charges less for text a model has already seen. Its own harness claims that discount automatically. The kit claims it only once you flip a switch, and nobody had told us about the switch. We had simply driven all the way with the handbrake on.</p>

<p>Two rounds, then. In the first we gave the agent the cheapest model on the list. In the second we replaced Anthropic's harness with somebody else's. Nothing broke. But every invoice so far has still gone through an Anthropic model, in an Anthropic data centre, with Anthropic's meter running. Which leaves one thing to take away. And it is a big one.</p>

<p><em>Status: still running. Damage: nine cents.</em></p>

<h2>The Tower Block</h2>

<p>Round three. This time we take Anthropic away altogether. No Anthropic model. No Anthropic harness. No data centre at all. Just a model anyone can download, the free Pydantic harness from round two, and an off-the-shelf laptop instead of specialised hardware.</p>

<p>The model is <a href="https://ai.google.dev/gemma" target="_blank">Gemma</a>, which Google gives away, and we picked it for a reason. A bigger Gemma was the star of April: the best reader of the five, 95 in 100, and the one that then corrected fewer than one broken invoice in five. This is its smaller sibling, the largest that fits on a MacBook Air with sixteen gigabytes. Same family, less of it, and this time with a calculator.</p>

<p>To be honest, we expected it to die. A smaller model on a smaller machine: something had to give. And, speaking of our impeccable record as forecasters, we had that in writing. Last March: <em>&ldquo;Local hardware is not ready.&rdquo;</em> In April: <em>&ldquo;The local dream was over.&rdquo;</em> In May, that catching subtle errors <em>&ldquo;needs the biggest model on the rack and a human in the loop&rdquo;</em>. Three times we had written the laptop off, in print. Now it got to answer.</p>

<p>It is not quick, and it was never going to be: this is one laptop doing a job normally given to a warehouse full of specialised chips. Nearly three minutes an invoice, against eight seconds; one took twenty-two minutes on its own. Which is why it got forty invoices and not two hundred: the full set would have taken nine hours. The forty took an hour and fifty-three, which makes it the slowest accounts clerk&hellip; in the world.</p>

<p>But it got there. <strong>Thirty-nine came back with a decision, and all thirty-nine were right.</strong> On the fortieth it worked out the correct total, to the cent, and then failed to hand its answer in, so nothing was approved and the invoice went to a human. That fortieth was one of the eight with a wrong total, which is why the scoreboard below says 88 per cent and not 100: seven of eight. It did not miss the mistake. It found it and then fumbled the paperwork.</p>

<p>In April, on its own, this family of models corrected one broken total in five. On a laptop, with a calculator: seven in eight.</p>

<p>The dust settled. Somebody turned the key. It started. With a cough, but it started.</p>

<p>And this is where our film parts company with theirs. Their truck survived because Toyota had built it. Ours survived three rounds, and by the end not a single part came from the company we started with. <strong>It does not matter who makes the model, and it does not matter who makes the harness. Any of them will do.</strong></p>

<p><em>Status: still running. Damage: one hour fifty-three, and three of our own verdicts.</em></p>

<table style="border-collapse:collapse;margin:1.5rem auto;font-size:0.92rem;">
<tr style="border-bottom:2px solid #ddd;"><th style="text-align:left;padding:6px 12px;"></th><th style="text-align:center;padding:6px 12px;">April</th><th style="text-align:center;padding:6px 12px;">Round one</th><th style="text-align:center;padding:6px 12px;">Round two</th><th style="text-align:center;padding:6px 12px;">Round three</th></tr>
<tr><td style="text-align:left;padding:6px 12px;">Model</td><td style="text-align:center;padding:6px 12px;">five, best result</td><td style="text-align:center;padding:6px 12px;">Claude Haiku</td><td style="text-align:center;padding:6px 12px;">Claude Haiku</td><td style="text-align:center;padding:6px 12px;">Gemma 12B</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Harness</td><td style="text-align:center;padding:6px 12px;">none</td><td style="text-align:center;padding:6px 12px;">Claude Agent SDK</td><td style="text-align:center;padding:6px 12px;">Pydantic AI</td><td style="text-align:center;padding:6px 12px;">Pydantic AI</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Runs on</td><td style="text-align:center;padding:6px 12px;">rented hardware</td><td style="text-align:center;padding:6px 12px;">Anthropic's cloud</td><td style="text-align:center;padding:6px 12px;">Anthropic's cloud</td><td style="text-align:center;padding:6px 12px;">a laptop</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Invoices</td><td style="text-align:center;padding:6px 12px;">200</td><td style="text-align:center;padding:6px 12px;">200</td><td style="text-align:center;padding:6px 12px;">200</td><td style="text-align:center;padding:6px 12px;">40</td></tr>
<tr style="border-top:2px solid #ddd;"><td style="text-align:left;padding:6px 12px;">Spotted the wrong total</td><td style="text-align:center;padding:6px 12px;">82%</td><td style="text-align:center;padding:6px 12px;">100%</td><td style="text-align:center;padding:6px 12px;">100%</td><td style="text-align:center;padding:6px 12px;">88%</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Worked out the correct total</td><td style="text-align:center;padding:6px 12px;">48%</td><td style="text-align:center;padding:6px 12px;">80%</td><td style="text-align:center;padding:6px 12px;">85%</td><td style="text-align:center;padding:6px 12px;">88%</td></tr>
<tr><td style="text-align:left;padding:6px 12px;">Wrong amounts approved</td><td style="text-align:center;padding:6px 12px;">not measured</td><td style="text-align:center;padding:6px 12px;">0</td><td style="text-align:center;padding:6px 12px;">0</td><td style="text-align:center;padding:6px 12px;">0</td></tr>
<tr style="border-top:2px solid #ddd;"><td style="text-align:left;padding:6px 12px;">Running cost</td><td style="text-align:center;padding:6px 12px;">up to &euro;23 an hour</td><td style="text-align:center;padding:6px 12px;">$0.0010 an invoice</td><td style="text-align:center;padding:6px 12px;">$0.0015 an invoice</td><td style="text-align:center;padding:6px 12px;">electricity</td></tr>
</table>
<p style="text-align:center;font-size:0.88rem;color:#5a5a5a;"><em>The scoreboard. April's column is the best any of the five models managed on each line. &ldquo;Worked out the correct total&rdquo; means the agent also said what the total should have been, and its figure matched our answer key. Where it did not match, hold on.</em></p>

<h2>The Caravan</h2>

<p>Three attempts, then, and no wreck. But the programme never managed to destroy its Hilux either. What it destroyed, reliably and for years, was caravans. And it turns out we brought one.</p>

<p>Look at the scoreboard again. In round one the agent spotted every wrong total, yet the figure it put in its place matched ours only 32 times in 40. It also sent sixteen invoices to a human that we had marked as perfectly fine. That is twenty-four invoices on which the agent and our answer key disagree. In April we would have written all of them down as the machine's mistakes. This time we went and looked.</p>

<p>Take <a href="https://huggingface.co/datasets/jngb-labs/InvoiceBenchmark/blob/main/output/pdf/INV-2026-0096.pdf" target="_blank">invoice 96</a>, which our answer key says is flawless. Subtotal, VAT included: &euro;381,432. One line down: a ten per cent discount, &euro;31,786. Now, ten per cent of 381,432 is 38,143. It is not 31,786. The agent said so, and it had a point: the program that printed our invoices took the discount off the price before tax, a number that appears nowhere on the page. There are eighteen invoices like it, and the agent objected to all eighteen. They account for fourteen of the twenty-four disagreements. The other ten we cannot blame on the key.</p>

<p><strong>So the only thing wrecked in this experiment was our own answer key.</strong> Two of our articles had trusted it. It took a clerk on a tenth of a cent an invoice to check it. The pickup is fine. The caravan was ours.</p>

<p>The usual limits apply, and they are April's: two hundred home-made invoices as clean text, with no scans, no purchase orders and no supplier who has &ldquo;recently changed bank details&rdquo;. The laptop saw forty of them, not two hundred. And the agent does not always repeat itself: given the same clean invoice five times, it approved it four times and sent it to a human once.</p>

<h2>What This Suggests</h2>

<p><strong>The model was never the problem. The missing tools were.</strong> In April the best of five language models corrected fewer than half of the broken invoices. This time the cheapest model on the price list, given a calculator and a loop, caught all forty. The model did not get cleverer in between. It was allowed to look things up and do its sums properly. Anyone who judges AI by asking a model one question, as we did, is testing an engine without a car and concluding that it cannot drive.</p>

<p><strong>Neither the model nor the harness is a moat.</strong> We started with the cheapest model, then changed the harness for somebody else's, then changed the model for a free one and the data centre for a laptop. The verdicts barely moved; only the speed and the bill did. Whatever a company charges for either part, somebody else gives a version away, and the free version gets the invoices right. That is good news for buyers, and a problem for anyone who sells the part.</p>

<p><strong>The safety comes from ordinary software, not from the model behaving itself.</strong> In three rounds not one wrong amount was approved, and we did not have to take the model's word for it. The rule that a broken invoice cannot be approved sits in the tool, in plain code, and it is the same rule for a small model as for a large one. The model does the work. A few lines of boring software set the limits. That is what makes it reasonable to hand the job to a cheap model at all.</p>

<p><strong>What cannot be downloaded is knowing what correct is, and answering for it.</strong> The one thing that broke was the part we had written ourselves: an answer key that called eighteen invoices correct by a rule nobody reading the page could have known. The agent did the checking for a tenth of a cent. Deciding whether a discount is taken before or after tax was never its job. Somebody has to make that decision and put their name to it, and that part has not become cheaper.</p>

<h2>So What?</h2>

<p>We tried to kill the agent three times. We refused it the expensive model from the start and gave it the cheapest one. It did not blink. We took away the maker's own software. It carried on. We even took away the data centre and left it only a laptop. It still kept going: noticeably slower, at three minutes an invoice, but then it does not go home at five, or on holiday, ever. Not one wrong amount approved, in any round.</p>

<p>Now the uncomfortable bit. We only asked it to check the sums, and nothing in the kit stops there. <strong>But give the same agent a few more tools and we have no doubt that it could receive the invoice, book it and pay it too: the whole job, and for not very much.</strong> So what does a &euro;300 seat still buy? Rules that somebody else has already worked out, and the freedom to get on with your core business instead of building software that you then have to maintain.</p>

<p>Both are worth less now that software is quick and cheap to build. <strong>The software that survives is the kind that keeps the rules right when the law changes, and stands behind the numbers when they are wrong.</strong> It will struggle to charge for that by the seat once the seats are empty.</p>

<p>Which leaves the people. Not for picking up the phone at 11pm on the last day of the month, as we wrote in April; nothing stops an agent doing that too, and it will not sigh. <strong>The one thing an agent cannot take off you is responsibility.</strong> It cannot sign. It cannot be blamed. Every company still needs someone who can be: a scapegoat with a name, a chair and a salary to match.</p>

<p>And on that bombshell, goodnight.</p>

<div id="img-lightbox" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;cursor:zoom-out;justify-content:center;align-items:center;" onclick="this.style.display='none'">
<img style="max-width:96vw;max-height:94vh;width:auto;border-radius:6px;" />
</div>
<script>
(function(){var lb=document.getElementById('img-lightbox');var li=lb.querySelector('img');
document.querySelectorAll('.note-content img').forEach(function(img){img.style.cursor='zoom-in';img.addEventListener('click',function(){li.src=img.src;lb.style.display='flex';});});})();
</script>

<nav id="scroll-toc" aria-label="Article sections"></nav>
<style>
#scroll-toc {
position: fixed;
left: 1.2rem;
top: 2rem;
z-index: 90;
list-style: none;
padding: 0;
margin: 0;
opacity: 0;
transition: opacity 0.3s;
max-height: 80vh;
overflow-y: auto;
}
#scroll-toc.visible { opacity: 0.4; }
#scroll-toc.visible:hover { opacity: 1; }
#scroll-toc a {
display: block;
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
font-size: 0.68rem;
line-height: 1.3;
color: #b5a393;
text-decoration: none;
padding: 0.2rem 0 0.2rem 0.7rem;
border-left: 2px solid transparent;
transition: color 0.15s, border-color 0.15s;
max-width: 150px;
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
}
#scroll-toc a:hover { color: #6d5d4b; }
#scroll-toc a.active {
color: #33302e;
border-left-color: #33302e;
font-weight: 600;
}
@media (max-width: 1280px) { #scroll-toc { display: none; } }
</style>

<script>
(function() {
var toc = document.getElementById('scroll-toc');
if (!toc) return;
var headings = Array.from(document.querySelectorAll('article h2, .note-content h2, .prose h2'));
if (headings.length === 0) return;

headings.forEach(function(h) {
if (!h.id) h.id = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
var a = document.createElement('a');
a.href = '#' + h.id;
a.textContent = h.textContent;
a.addEventListener('click', function(e) {
e.preventDefault();
h.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
toc.appendChild(a);
});

var links = toc.querySelectorAll('a');
var observer = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
links.forEach(function(l) { l.classList.remove('active'); });
var match = toc.querySelector('a[href="#' + entry.target.id + '"]');
if (match) match.classList.add('active');
}
});
}, { rootMargin: '-10% 0px -80% 0px' });

headings.forEach(function(h) { observer.observe(h); });

window.addEventListener('scroll', function() {
toc.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
})();
</script>

