#  Code Conventions Guide

이 문서는 프로젝트의 코드 스타일과 개발 규칙을 정의합니다. 모든 팀 멤버가 일관된 코드 품질을 유지하기 위해 이 가이드를 따르기를 권장합니다.

---

##  목차

1. [일반 규칙](#일반-규칙)
2. [네이밍 컨벤션](#네이밍-컨벤션)
3. [TypeScript 규칙](#typescript-규칙)
4. [React & JSX 규칙](#react--jsx-규칙)
5. [파일 구조](#파일-구조)
6. [Storybook 규칙](#storybook-규칙)
7. [주석 작성](#주석-작성)
8. [포매팅](#포매팅)
9. [ESLint & Prettier](#eslint--prettier)

---

## 일반 규칙

### 들여쓰기 및 공백

- **들여쓰기**: 2칸 스페이스 사용 (탭 금지)
- **줄의 최대 길이**: 80자 (Prettier 기본값)
- **파일 끝**: 항상 빈 줄로 종료

```typescript
// ✅ Good
function myFunction() {
  return {
    name: 'example',
    value: 42,
  };
}

// ❌ Bad
function myFunction(){
    return {
        name: 'example',
        value: 42
    }
}
```



### 따옴표 사용

- **문자열**: 작은따옴표(`'`) 사용
- **JSX 속성**: 큰따옴표(`"`) 사용
- **템플릿 리터럴**: 백틱(`` ` ``) 사용

```typescript
// ✅ Good
const message = 'Hello, World!';
const element = <Component prop="value" />;
const greeting = `Hello, ${name}!`;

// ❌ Bad
const message = "Hello, World!";
const element = <Component prop='value' />;
const greeting = `Hello, ${name}!`; // 불필요한 백틱
```


### 세미콜론

- 모든 statement 끝에 **세미콜론(`;`)** 필수

```typescript
// ✅ Good
const count = 10;
function greet() {
  console.log('Hi');
}

// ❌ Bad
const count = 10
function greet() {
  console.log('Hi')
}
```


---

## 네이밍 컨벤션

### 변수 & 상수

- **일반 변수**: `camelCase`
- **상수**: `UPPER_SNAKE_CASE` (변하지 않는 값)
- **Boolean 변수**: `is`, `has`, `can`, `should` 접두사 사용

```typescript
// ✅ Good
const maxRetries = 3;
const MAX_TIMEOUT = 5000;
const isActive = true;
const hasPermission = false;
const canEdit = user.role === 'admin';
const shouldRefresh = Date.now() > lastUpdate;

// ❌ Bad
const maxretries = 3;
const max_retries = 3;
const active = true;
const permission = false;
```


### 함수

- **함수명**: `camelCase`
- **동사로 시작**: `get`, `set`, `fetch`, `create`, `delete`, `update`, `validate` 등
- **핸들러 함수**: `handle` 또는 `on` 접두사

```typescript
// ✅ Good
function getUserById(id: string) {}
function fetchUserData() {}
function validateEmail(email: string) {}
function handleClick() {}
function onSubmit() {}

// ❌ Bad
function GetUserById(id: string) {}
function user_data() {}
function check_email(email: string) {}
function clickHandler() {}
```


### 클래스 & 타입

- **클래스명**: `PascalCase`
- **인터페이스**: `I` 접두사 또는 그냥 `PascalCase` (선택 사항)
- **타입**: `PascalCase` 또는 `T` 접두사

```typescript
// ✅ Good
class UserService {}
interface IUser {}
interface User {}
type UserRole = 'admin' | 'user' | 'guest';
type TUser = { name: string; age: number };

// ❌ Bad
class userService {}
interface user {}
type user_role = 'admin' | 'user' | 'guest';
```


### 파일 & 폴더명

- **React 컴포넌트**: `PascalCase.tsx` 또는 `PascalCase/index.tsx`
- **유틸 함수**: `camelCase.ts`
- **폴더명**: `kebab-case` (선택 사항) 또는 `camelCase`
- **상수 파일**: `UPPER_SNAKE_CASE.ts` 또는 `constants.ts`

```
# ✅ Good
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.stories.ts
│   │   └── useButton.ts
│   └── Header/
│       └── Header.tsx
├── utils/
│   ├── helpers.ts
│   └── validators.ts
├── types/
│   └── user.ts
└── constants.ts

# ❌ Bad
src/
├── components/
│   ├── button.tsx
│   ├── BUTTON.tsx
│   └── Button_Component.tsx
├── Utils/
│   └── Helper.ts
```


---

## TypeScript 규칙

### 타입 명시

- **명시적 타입 선언**: 타입 추론이 명확하지 않은 경우 항상 명시

```typescript
// ✅ Good
const user: User = { name: 'John', age: 30 };
const numbers: number[] = [1, 2, 3];
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// ❌ Bad
const user = { name: 'John', age: 30 }; // 타입 불명확
const numbers = [1, 2, 3]; // 타입 추론만 의존
function greet(name) {
  return `Hello, ${name}!`;
}
```


### 인터페이스 & 타입 정의

- **Props 타입**: `{ComponentName}Props` 패턴 사용
- **선택적 속성**: `?` 사용
- **readonly 속성**: 필요시 `readonly` 키워드 사용

```typescript
// ✅ Good
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  readonly theme?: 'primary' | 'secondary';
}

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// ❌ Bad
interface Button {
  label: string;
  onclick: () => void;
  isDisabled: boolean;
}
```


### Any 타입 금지

- `any` 타입 사용 금지, `unknown` 또는 제네릭 사용

```typescript
// ✅ Good
function parseJSON<T>(json: string): T {
  return JSON.parse(json);
}

function handleData(data: unknown): string {
  if (typeof data === 'string') {
    return data;
  }
  return String(data);
}

// ❌ Bad
function parseJSON(json: string): any {
  return JSON.parse(json);
}

function handleData(data: any): string {
  return data.toString();
}
```


---

## React & JSX 규칙

### 컴포넌트 작성

- **함수형 컴포넌트**: 항상 함수형 컴포넌트 사용
- **컴포넌트 명**: `PascalCase`
- **Props 타입**: 명시적으로 정의

```typescript
// ✅ Good
interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
}) => {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
};

// ❌ Bad
export function button(props) {
  return (
    <button onClick={props.onClick}>
      {props.label}
    </button>
  );
}
```


### Props 구조

- **Props 객체 구조분해**: 명시적 사용
- **기본값**: defaultProps 또는 구조분해 시 기본값 설정

```typescript
// ✅ Good
interface CardProps {
  title: string;
  description?: string;
  highlighted?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  description = 'No description',
  highlighted = false,
}) => {
  return (
    <div className={highlighted ? 'card highlighted' : 'card'}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

// ❌ Bad
export const Card = (props) => {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.description || 'No description'}</p>
    </div>
  );
};
```


### Hooks 규칙

- **커스텀 훅**: `use` 접두사 사용
- **훅 호출**: 컴포넌트 최상단에서만 호출
- **의존성 배열**: 누락하지 않기

```typescript
// ✅ Good
function useUserData(userId: string) {
  const [user, setUser] = React.useState<User | null>(null);
  
  React.useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  
  return user;
}

export const UserProfile: React.FC<{ userId: string }> = ({ userId }) => {
  const user = useUserData(userId);
  
  if (!user) return <div>Loading...</div>;
  
  return <div>{user.name}</div>;
};

// ❌ Bad
export const UserProfile = ({ userId }) => {
  const [user, setUser] = React.useState(null);
  
  if (condition) {
    React.useEffect(() => { // ❌ 조건부 훅 호출
      fetchUser(userId).then(setUser);
    });
  }
  
  return <div>{user?.name}</div>;
};
```


### JSX 포매팅

- **속성 줄바꿈**: 여러 속성은 각 줄에 배치
- **닫는 괄호**: 새 줄에 배치

```typescript
// ✅ Good
<Button
  label="Submit"
  onClick={handleSubmit}
  variant="primary"
  disabled={isLoading}
/>

// ❌ Bad
<Button label="Submit" onClick={handleSubmit} variant="primary" disabled={isLoading} />
```


---

## 파일 구조

### 컴포넌트 파일 구조

```typescript
// Button.tsx

// 1. 임포트
import React from 'react';
import { cn } from '@/utils/classNames';

// 2. 타입 정의
interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

// 3. 상수 (필요시)
const BUTTON_VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
};

// 4. 컴포넌트
export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
}) => {
  return (
    <button
      className={cn('btn', BUTTON_VARIANTS[variant])}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

// 5. 기본값 (선택 사항)
Button.displayName = 'Button';
```


---

## Storybook 규칙

### Stories 파일

- **파일명**: `{ComponentName}.stories.ts` 또는 `.tsx`
- **Meta 설정**: 명확한 title과 component 지정
- **기본 Story**: Primary 또는 Default 스토리 포함
- **Args 정의**: 모든 Props에 대한 기본값 제공

```typescript
// Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    variant: { control: { type: 'select', options: ['primary', 'secondary'] } },
    disabled: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: 'Click me',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Click me',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
  },
};
```


---

## 주석 작성

### 주석 스타일

- **한 줄 주석**: `//` 사용
- **여러 줄 주석**: `/* */` 사용
- **JSDoc**: 함수, 컴포넌트에 필수 (선택 사항이지만 권장)

```typescript
// ✅ Good

/**
 * 사용자 데이터를 가져옵니다.
 * @param userId - 사용자 ID
 * @returns 사용자 데이터 Promise
 */
async function fetchUser(userId: string): Promise<User> {
  // API 호출
  const response = await fetch(`/api/users/${userId}`);
  return response.json();
}

/**
 * 버튼 컴포넌트
 * @param label - 버튼 텍스트
 * @param onClick - 클릭 핸들러
 */
export const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>;
};

// ❌ Bad

// 사용자 데이터 가져오기
function getUser(id) {
  return fetch(`/api/users/${id}`).then(r => r.json());
}
```


### 주석 작성 가이드

- **문제 설명 필수**: "왜" 이 코드가 필요한지 작성
- **투두/픽스미**: `TODO:`, `FIXME:`, `HACK:` 사용
- **복잡한 로직**: 로직 설명 주석 추가

```typescript
// ✅ Good
// TODO: 사용자 인증 구현 필요
// FIXME: 메모리 누수 수정 필요 - 이벤트 리스너 정리 안 됨
// HACK: 임시 해결책 - 나중에 리팩토링 필요

// 사용자 입력값 검증 - 최소 8자, 특수문자 포함 필수
const isValidPassword = /^(?=.*[!@#$%^&*])(?=.{8,})/.test(password);

// ❌ Bad
// 검증
const isValidPassword = /^(?=.*[!@#$%^&*])(?=.{8,})/.test(password);
```


---

## 포매팅

### Prettier 설정

Prettier는 다음 규칙에 따라 자동 포매팅합니다:

- **세미콜론**: `;` 필수
- **따옴표**: 작은따옴표(`'`) 사용
- **트레일링 쉼표**: `es5` 스타일
- **줄 길이**: 80자
- **탭 너비**: 2칸 스페이스
- **줄 끝**: LF

```json
// .prettierrc.json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```


---

## ESLint & Prettier

### 설정 활성화

```shell script
# 코드 검사 및 자동 수정
npm run lint:fix

# 코드 포매팅
npm run format

# 포매팅 확인만
npm run format:check
```


### IDE 통합 (WebStorm)

1. **Settings > Languages & Frameworks > JavaScript > Code Quality Tools > ESLint**
    - ✅ Enable 체크
    - Configuration: Automatic

2. **Settings > Languages & Frameworks > JavaScript > Prettier**
    - ✅ Enable on save 체크

3. **Settings > Languages & Frameworks > TypeScript**
    - Reformat code on save 활성화

---

## 체크리스트

코드 작성 후 다음 항목을 확인하세요:

- [ ] 변수/함수명이 컨벤션을 따르는가?
- [ ] 타입이 명시적으로 선언되었는가?
- [ ] Props 인터페이스가 정의되었는가?
- [ ] JSDoc 주석이 있는가?
- [ ] 불필요한 주석이 없는가?
- [ ] Prettier 포매팅이 적용되었는가?
- [ ] ESLint 오류가 없는가?
- [ ] Storybook 스토리가 작성되었는가?

---

## 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Prettier 문서](https://prettier.io/docs/)
- [ESLint 문서](https://eslint.org/docs/)
- [Storybook 가이드](https://storybook.js.org/docs)
```