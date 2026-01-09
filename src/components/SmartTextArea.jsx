import React, { useCallback, useMemo } from "react";
import { createEditor, Transforms, Text, Editor } from "slate";
import { Slate, Editable, withReact, useSlate, ReactEditor } from "slate-react";

const withVariables = (editor) => {
  const { isInline, isVoid } = editor;

  editor.isInline = (element) =>
    element.type === "variable" ? true : isInline(element);

  editor.isVoid = (element) =>
    element.type === "variable" ? true : isVoid(element);

  return editor;
};

const VariableElement = ({ attributes, children, element }) => {
  const editor = useSlate();

  return (
    <span
      {...attributes}
      contentEditable={false}
      className="inline-flex items-center rounded-full bg-blue-100 text-blue-800 px-2 py-[2px] text-[12px] mx-0.5 select-none"
    >
      <span>{element.name}</span>

      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          const path = ReactEditor.findPath(editor, element);
          Transforms.removeNodes(editor, { at: path });
        }}
        className="ml-1 text-blue-600 hover:text-blue-800 focus:outline-none"
      >
        ×
      </button>
      {children}
    </span>
  );
};

const DefaultElement = ({ attributes, children }) => {
  return <span {...attributes}>{children}</span>;
};

const Element = (props) => {
  const { element } = props;

  switch (element.type) {
    case "variable":
      return <VariableElement {...props} />;
    default:
      return <DefaultElement {...props} />;
  }
};

const EMPTY_VALUE = [
  {
    type: "paragraph",
    children: [{ text: "" }],
  },
];

export const SmartTextarea = ({ onChange }) => {
  const editor = useMemo(() => withVariables(withReact(createEditor())), []);

  const insertVariable = useCallback(
    (name) => {
      Transforms.insertNodes(editor, {
        type: "variable",
        name,
        children: [{ text: "" }],
      });
      Transforms.move(editor);
    },
    [editor]
  );

  const handleChange = (value) => {
    const plainText = value
      .map((n) =>
        n.children
          .map((c) => (c.type === "variable" ? `{{${c.name}}}` : c.text))
          .join("")
      )
      .join("");

    onChange?.(plainText);
  };

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "}" && event.shiftKey) {
        const { selection } = editor;
        if (!selection) return;

        const [node] = Editor.node(editor, selection.focus.path);
        if (!Text.isText(node)) return;

        const match = node.text.match(/{{([^}]*)$/);
        if (!match) return;

        event.preventDefault();

        Transforms.delete(editor, {
          distance: match[0].length,
          unit: "character",
          reverse: true,
        });

        insertVariable(match[1]);
      }
    },
    [editor, insertVariable]
  );

  return (
    <Slate editor={editor} initialValue={EMPTY_VALUE} onChange={handleChange}>
      <Editable
        renderElement={Element}
        onKeyDown={handleKeyDown}
        placeholder="Type text and use {{variable}}"
        className="
  w-full
  border rounded
  text-sm
  focus:outline-none focus:border-primary-500

  px-2 py-1
scrollbar
  leading-[18px]    
  min-h-[18px]
  max-h-[108px]   

  overflow-y-auto
  overflow-x-hidden
  break-words
  whitespace-pre-wrap
"
      />
    </Slate>
  );
};

export default SmartTextarea;
