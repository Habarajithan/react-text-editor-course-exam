import { Component } from "react";
import { VscBold } from "react-icons/vsc";
import { GoItalic } from "react-icons/go";
import { AiOutlineUnderline } from "react-icons/ai";

import {
  BgContainer,
  TextContainer,
  ImgContainer,
  Heading,
  Img,
  EditorContainer,
  IconsContainer,
  Btn,
  TextArea,
} from "./styledComponent";

class TextEditor extends Component {
  state = {
    isBold: false,
    isItalic: false,
    isUnderline: false,
  };

  onClickBold = () => {
    this.setState((prevState) => ({ isBold: !prevState.isBold }));
  };

  onClickItalic = () => {
    this.setState((prevState) => ({ isItalic: !prevState.isItalic }));
  };

  onClickUnderline = () => {
    this.setState((prevState) => ({ isUnderline: !prevState.isUnderline }));
  };

  render() {
    const { isBold, isItalic, isUnderline } = this.state;
    const boldColor = isBold ? "#faff00" : "#f1f5f9";
    const italicColor = isItalic ? "#faff00" : "#f1f5f9";
    const underlineColor = isUnderline ? "#faff00" : "#f1f5f9";

    return (
      <BgContainer>
        <TextContainer>
          <ImgContainer>
            <Heading>Text Editor</Heading>
            <Img
              src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
              alt="text editor"
            />
          </ImgContainer>
          <EditorContainer>
            <IconsContainer>
              <li>
                <Btn
                  type="button"
                  data-testid="bold"
                  color={boldColor}
                  onClick={this.onClickBold}
                >
                  <VscBold size={25} />
                </Btn>
              </li>
              <li>
                <Btn
                  type="button"
                  data-testid="italic"
                  color={italicColor}
                  onClick={this.onClickItalic}
                >
                  <GoItalic size={25} />
                </Btn>
              </li>
              <li>
                <Btn
                  type="button"
                  data-testid="underline"
                  color={underlineColor}
                  onClick={this.onClickUnderline}
                >
                  <AiOutlineUnderline size={25} />
                </Btn>
              </li>
            </IconsContainer>
            <TextArea
              isBold={isBold}
              isItalic={isItalic}
              isUnderline={isUnderline}
            />
          </EditorContainer>
        </TextContainer>
      </BgContainer>
    );
  }
}

export default TextEditor;
