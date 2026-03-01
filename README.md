# Micro:bit 첫 프로젝트: Hello 메시지 표시

## 프로젝트 설명
Micro:bit의 LED 화면에 "Hello" 메시지를 스크롤로 표시하고, 버튼으로 다양한 아이콘을 보여주는 프로젝트입니다.

## 기능
- 시작하면 "Hello" 메시지가 LED에 스크롤됩니다
- 버튼 A: 하트 아이콘 표시 ❤️
- 버튼 B: 웃는 얼굴 표시 😊

## 🚀 시작하기

### 1단계: MakeCode 에디터 열기
1. 웹 브라우저에서 https://makecode.microbit.org/ 접속
2. "새 프로젝트" 클릭
3. 프로젝트 이름: "Hello" 입력

### 2단계: 블록 코딩하기

#### 시작할 때 (on start)
```
[on start] 블록 안에:
  └─ show string "Hello"
```

**만드는 방법:**
1. 왼쪽 메뉴에서 "기본" (Basic) 선택
2. "show string" 블록을 드래그해서 "on start" 블록 안에 넣기
3. "Hello"를 입력

#### 버튼 A 눌렀을 때
```
[on button A pressed] 블록:
  └─ show icon ♥ (하트)
```

**만드는 방법:**
1. 왼쪽 메뉴에서 "입력" (Input) 선택
2. "on button A pressed" 블록을 작업 영역에 추가
3. "기본" (Basic)에서 "show icon" 블록을 드래그
4. 하트 아이콘 선택

#### 버튼 B 눌렀을 때
```
[on button B pressed] 블록:
  └─ show icon ☺ (웃는 얼굴)
```

**만드는 방법:**
1. "입력" (Input)에서 "on button B pressed" 블록 추가
2. "show icon" 블록을 넣고 웃는 얼굴 선택

### 3단계: 시뮬레이터에서 테스트
- 화면 왼쪽의 가상 Micro:bit에서 버튼을 클릭해 테스트

### 4단계: Micro:bit에 다운로드
1. 화면 하단의 "다운로드" 버튼 클릭
2. `.hex` 파일이 다운로드됩니다
3. USB로 Micro:bit를 컴퓨터에 연결
4. 다운로드한 파일을 MICROBIT 드라이브로 복사

## 📝 JavaScript 코드 (참고용)
MakeCode에서 "JavaScript" 탭을 클릭하면 아래와 같은 코드를 볼 수 있습니다:

```javascript
// 시작할 때
basic.showString("Hello")

// 버튼 A를 눌렀을 때
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
})

// 버튼 B를 눌렀을 때
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Happy)
})
```

## 🎯 다음 단계: 프로젝트 확장하기

### 쉬운 개선사항:
1. **A+B 버튼 동시 누르기**
   - 다른 아이콘이나 애니메이션 표시

2. **메시지 바꾸기**
   - "Hello" 대신 자기 이름 표시

3. **LED 패턴 그리기**
   - "show leds" 블록으로 직접 패턴 디자인

### 중급 개선사항:
4. **음악 추가**
   - 버튼 누르면 소리 재생

5. **흔들기 감지**
   - 가속도 센서로 Micro:bit 흔들면 반응

6. **카운터 만들기**
   - 버튼 누를 때마다 숫자 증가

## 🔧 문제 해결

### Micro:bit가 인식되지 않을 때:
- USB 케이블 다시 연결
- 다른 USB 포트 시도
- Micro:bit 드라이브가 보이는지 확인

### 프로그램이 작동하지 않을 때:
- Micro:bit의 뒷면 배터리 확인
- Reset 버튼 (뒷면) 눌러보기
- 파일을 다시 다운로드해서 복사

## 📚 유용한 링크
- MakeCode 에디터: https://makecode.microbit.org/
- Micro:bit 공식 가이드: https://microbit.org/get-started/
- 예제 프로젝트: https://makecode.microbit.org/projects

## 🎉 완성!
이제 첫 Micro:bit 프로젝트를 완성했습니다! 다음 프로젝트로 주사위나 온도계를 만들어보세요.
