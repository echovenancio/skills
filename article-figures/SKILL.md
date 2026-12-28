---
name: article-figures
description: Create, adapt, or review code-based explanatory figures for articles, books, and web pages in any subject. Use for technical illustrations, diagrams, charts, and educational animations, including interactive figures. Follow the current project's visual style and the user's requested language. Skip tasks limited to prose or general page layout.
---

# Article Figures

## Choose the language first

Use the output language the user explicitly requests for the figure or its containing work. A figure-specific instruction takes precedence. **Otherwise, use the language of the user's prompt.** Quoted material, source data, project defaults, and the English instructions in this skill do not override that choice.

Apply the choice to every piece of reader-facing information, including titles, labels, callouts, axes, legends, captions, annotations, tooltips, controls, changing values, alternative text, and accessible names. Follow the requested locale for number and date formatting. Preserve scientific notation, formulas, standard unit symbols, proper names, and exact quotations where accuracy requires it.

For example, a Portuguese request with an English source calls for a Portuguese figure. If the same request asks for a figure in Spanish, write the figure in Spanish. If the user requests different languages for different parts, apply each instruction to its stated scope.

## Define what the reader should see

Read the passage, data, and request. Complete the sentence “With this figure, the reader can…” Choose an observable action such as locating an obstruction, comparing two measurements, or predicting what happens when a valve closes. Use that action to decide what to include, where to focus, and how to judge the result.

## Read the project's visual language

- Follow the user's explicit choices. Inspect an approved figure with a similar purpose, the component that displays it, and its rendered styles. Check for transformations applied after the drawing is generated.
- Reuse the project's typography, colors, strokes, fills, spacing, captions, and controls. Keep data and geometry separate from presentation. Map roles such as text, outline, reference, and emphasis to the theme. If styles are missing, inherit the surrounding type and color and keep remaining defaults in one replaceable place.
- Distinguish visual conventions from observed properties. An arrow can use the theme accent. If a solution turns from colorless to pink, preserve that change across themes and label both states. Would the reader reach the same conclusion after a palette or typeface change?

## Choose what to show

- For a mechanism, trace something identifiable through it. Use a cutaway if a part hides the cause. For a transformation, hold the viewpoint steady and show the decisive states. For comparisons, align scales, orientations, and reference points wherever the quantities are comparable.
- Match the representation to the question. To show **where** two curves cross, plot them on shared axes. To show **how much** one exceeds the other, plot their difference against zero.
- Give each detail a purpose. A screw can explain how a lid comes off. To explain a liquid level, concentrate detail on the surface and graduations. Across a sequence, preserve each element's identity and make changes easy to trace.
- When the figure count is open, illustrate relationships that are hard to hold in mind. Merge or remove figures that lead to exactly the same observation.
- Check values, units, directions, proportions, and relationships against the source. Derive positions, displayed values, and results from the same data. Disclose altered scales, assumptions, or simplifications that could mislead readers.

## Design for the available space

- Build the figure in editable code. Prefer existing project components. On the web, SVG works well for line art and selectable text. Choose another medium when element count, motion, or depth warrants it.
- Reserve space for labels in the chosen language before finalizing the composition. Place names near their subjects and end each leader line on the exact part it identifies. Distinguish leader lines from directional arrows. Avoid ambiguous crossings and supplement color with position, shape, pattern, or text.
- At narrow widths, stack comparisons, reposition callouts, or separate steps if labels become too small. Readers should be able to grasp the main point before zooming.
- Place the figure near the passage that needs it. Use the caption to guide a specific observation and alternative text to convey the essential relationship. Avoid repeating the same sentence in the drawing, caption, and description.

## Motion and interaction

Animate changes that readers need to follow. Keep reference points fixed. Give each control an understandable variable and update the drawing, values, and units together. Preserve a useful view when paused or when reduced motion is enabled. Name controls, support keyboard operation, and provide a pause option for continuous loops.

## Verify the result

Inspect the rendered figure in context with fonts loaded at narrow and wide widths. Check for clipping, overlap, contrast, readability, reading order, and consistency with the explanation. Check the chosen language across all states, including generated text and accessible descriptions. For dynamic figures, test extremes and transitions. Check affected project variants such as zoom and dark mode.

For SVGs with text, [check-labels.js](scripts/check-labels.js) flags potential clipping and overlap. In a local Playwright test, pass the file contents as the function in `page.evaluate(code, 'article svg')`. Adjust the selector to match the intended SVGs. Check how many labels were measured. The script compares the bounding boxes of `<text>` elements with each other and the SVG frame. It cannot detect collisions with lines or objects. Inspect warnings before changing the drawing.

When reviewing a figure, make the smallest correction that restores the intended observation. Preserve the rest of the page.
