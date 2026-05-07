/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext, useState } from "react";
import { FormikContext } from "formik";
import Input from "../../ui/form/input/InputField";
import Select from "../../ui/form/Select";
import DatePicker from "../../ui/form/DatePicker";
import MultiSelect from "../../ui/form/MultiSelect";
import TextArea from "../../ui/form/input/TextArea";
import Radio from "../../ui/form/input/Radio";
import Checkbox from "../../ui/form/input/Checkbox";
import Switch from "../../ui/form/switch/Switch";
import FileInput from "../../ui/form/input/FileInput";
import DropZone from "../../ui/form/input/DropZone";
import PhoneInput from "../../ui/form/group/PhoneInput";
import DynamicFormSwitcher, { FormOption } from "../logic/DynamicFormSwitcher";
import { Accept } from "react-dropzone";
import { EyeCloseIcon, EyeIcon, TimeIcon } from "../../../icons";

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

export interface BaseInputProps {
  label?: string;
  name?: string;
  id?: string;
  className?: string;
  error?: boolean;
  hint?: string;
  value?: any;
  disabled?: boolean;
  checked?: boolean;
  hidden?: boolean;
  shortcutKey?: string;
  scope?: "global" | "table" | "form" | "modal" | "sidebar";
}

export interface TextInputConfig extends BaseInputProps {
  type: "text" | "email" | "number";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export interface TextAreaInputConfig extends BaseInputProps {
  type: "textarea";
  placeholder?: string;
  rows?: number;
  onChange?: (value: string) => void;
}

export interface SelectInputConfig extends BaseInputProps {
  type: "select";
  options: { label: string; value: any }[];
  placeholder?: string;
  onChange?: (value: any) => void;
  defaultValue?: any;
}

export interface MultiSelectInputConfig extends BaseInputProps {
  type: "multi-select";
  options: { label: string; value: string }[];
  placeholder?: string;
  onChange?: (selectedValues: string[]) => void;
  defaultValue?: string[];
  value?: string[];
}

export interface PasswordInputConfig extends BaseInputProps {
  type: "password";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface DateInputConfig extends BaseInputProps {
  type: "date";
  placeholder?: string;
  /** Controlled value: ISO string or Date object */
  value?: string | Date;
  onChange?: (dates: Date[], currentDateString: string) => void;
}

export interface TimeInputConfig extends BaseInputProps {
  type: "time";
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface PaymentInputConfig extends BaseInputProps {
  type: "payment";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface RadioInputConfig extends BaseInputProps {
  type: "radio";
  onChange?: (value: string) => void;
}

export interface CheckboxInputConfig extends BaseInputProps {
  type: "checkbox";
  onChange?: (checked: boolean) => void;
}

export interface SwitchInputConfig extends BaseInputProps {
  type: "switch";
  onChange?: (checked: boolean) => void;
  color?: "blue" | "gray";
  defaultChecked?: boolean;
}

export interface FileInputConfig extends BaseInputProps {
  type: "file";
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface DropZoneInputConfig extends BaseInputProps {
  type: "dropzone";
  accept?: Accept;
  onDrop?: (acceptedFiles: File[]) => void;
}

export interface PhoneInputConfig extends BaseInputProps {
  type: "phone";
  countries: { code: string; label: string }[];
  placeholder?: string;
  onChange?: (phoneNumber: string) => void;
  selectPosition?: "start" | "end";
}

export interface SwitcherInputConfig extends BaseInputProps {
  type: "switcher";
  options: FormOption[];
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export interface HiddenInputConfig extends BaseInputProps {
  type: "hidden";
}

export type SelectTypeInputsProps =
  | TextInputConfig
  | TextAreaInputConfig
  | SelectInputConfig
  | MultiSelectInputConfig
  | PasswordInputConfig
  | DateInputConfig
  | TimeInputConfig
  | PaymentInputConfig
  | RadioInputConfig
  | CheckboxInputConfig
  | SwitchInputConfig
  | FileInputConfig
  | DropZoneInputConfig
  | PhoneInputConfig
  | SwitcherInputConfig
  | HiddenInputConfig;

// ─────────────────────────────────────────────────────────────────────────────
// Internal: password toggle helper
// ─────────────────────────────────────────────────────────────────────────────

const PasswordInput: React.FC<
  Omit<PasswordInputConfig, "type"> & {
    fValue?: string;
    fOnChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }
> = (props) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <Input
      type={showPassword ? "text" : "password"}
      label={props.label}
      name={props.name}
      id={props.id}
      placeholder={props.placeholder}
      value={props.fValue ?? props.value}
      onChange={props.fOnChange ?? props.onChange}
      className={props.className}
      error={props.error}
      hint={props.hint}
      disabled={props.disabled}
      shortcutKey={props.shortcutKey}
      endIcon={
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="cursor-pointer"
        >
          {showPassword ? (
            <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
          ) : (
            <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
          )}
        </button>
      }
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Formik auto-binding (safe outside Formik — useContext never throws)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Formik field state for `name` when inside a <Formik> tree.
 * Returns undefined values when used outside a Formik context.
 */
function useFormikField(name?: string) {
  // useContext(FormikContext) returns undefined when not inside Formik — safe.
  const formik = useContext(FormikContext as React.Context<any>);

  if (!formik || !name) {
    return {
      fValue: undefined as any,
      fError: false,
      fHint: undefined as string | undefined,
      setField: undefined as ((val: any) => void) | undefined,
      setTouched: undefined as (() => void) | undefined,
    };
  }

  const value   = formik.values[name];
  const error   = formik.errors[name];
  const touched = formik.touched[name];
  const hasError = !!(touched && error);

  return {
    fValue:     value,
    fError:     hasError,
    fHint:      hasError ? String(error) : undefined,
    setField:   (val: any) => formik.setFieldValue(name, val),
    setTouched: () => formik.setFieldTouched(name, true),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Dispatcher
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Dispatcher component that auto-connects to Formik context when available.
 * Props passed explicitly always take precedence over Formik auto-binding.
 * However, when using Formik, fValue is the dynamic state.
 */
const SelectTypeInputs: React.FC<SelectTypeInputsProps> = (props) => {
  const { fValue, fError, fHint, setField, setTouched } = useFormikField(props.name);

  // Explicit props win, then Formik, then defaults
  const err  = props.error ?? fError  ?? false;
  const hint = props.hint  ?? fHint;

  switch (props.type) {
    // ── Text / Email / Number ─────────────────────────────────────────────
    case "text":
    case "email":
    case "number":
      return (
        <Input
          type={props.type}
          label={props.label}
          name={props.name}
          id={props.id}
          placeholder={props.placeholder}
          value={fValue ?? props.value ?? ""}
          onChange={(e) => {
            setField?.(e.target.value);
            props.onChange?.(e);
          }}
          onBlur={setTouched}
          className={props.className}
          error={err}
          hint={hint}
          disabled={props.disabled}
          startIcon={props.startIcon}
          endIcon={props.endIcon}
          shortcutKey={props.shortcutKey}
          scope={props.scope}
        />
      );

    // ── Textarea ──────────────────────────────────────────────────────────
    case "textarea":
      return (
        <TextArea
          label={props.label}
          placeholder={props.placeholder}
          rows={props.rows}
          value={fValue ?? props.value ?? ""}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          className={props.className}
          disabled={props.disabled}
          error={err}
          hint={hint}
          shortcutKey={props.shortcutKey}
          scope={props.scope}
        />
      );

    // ── Password ──────────────────────────────────────────────────────────
    case "password":
      return (
        <PasswordInput
          {...props}
          fValue={fValue ?? ""}
          fOnChange={(e) => {
            setField?.(e.target.value);
            props.onChange?.(e);
          }}
          error={err}
          hint={hint}
        />
      );

    // ── Select ────────────────────────────────────────────────────────────
    case "select":
      return (
        <Select
          id={props.id}
          scope={props.scope}
          label={props.label}
          options={props.options}
          placeholder={props.placeholder}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          className={props.className}
          value={fValue ?? props.value}
          defaultValue={props.defaultValue}
          shortcutKey={props.shortcutKey}
          disabled={props.disabled}
        />
      );

    // ── Multi-select ──────────────────────────────────────────────────────
    case "multi-select":
      return (
        <MultiSelect
          label={props.label || ""}
          options={props.options.map((opt) => ({ value: opt.value, text: opt.label }))}
          placeholder={props.placeholder}
          onChange={(vals) => {
            setField?.(vals);
            props.onChange?.(vals);
          }}
          defaultSelected={props.defaultValue}
          value={fValue ?? props.value}
          disabled={props.disabled}
        />
      );

    // ── Date ──────────────────────────────────────────────────────────────
    case "date":
      return (
        <DatePicker
          id={props.id || props.name || "date-picker"}
          label={props.label}
          placeholder={props.placeholder}
          defaultDate={fValue ?? props.value}
          shortcutKey={props.shortcutKey}
          scope={props.scope}
          onChange={
            (dates, str) => {
              setField?.(str);
              props.onChange?.(dates, str);
            }
          }
        />
      );

    // ── Time ──────────────────────────────────────────────────────────────
    case "time":
      return (
        <Input
          type="time"
          label={props.label}
          name={props.name}
          id={props.id}
          value={fValue ?? props.value ?? ""}
          onChange={(e) => {
            setField?.(e.target.value);
            props.onChange?.(e);
          }}
          onBlur={setTouched}
          className={props.className}
          error={err}
          hint={hint}
          endIcon={<TimeIcon className="size-6 text-gray-500 dark:text-gray-400" />}
        />
      );

    // ── Payment ───────────────────────────────────────────────────────────
    case "payment":
      return (
        <Input
          type="text"
          label={props.label}
          name={props.name}
          id={props.id}
          placeholder={props.placeholder || "Card number"}
          value={fValue ?? props.value ?? ""}
          onChange={(e) => {
            setField?.(e.target.value);
            props.onChange?.(e);
          }}
          onBlur={setTouched}
          className={`pl-[62px] ${props.className || ""}`}
          error={err}
          hint={hint}
          startIcon={
            <div className="flex h-11 w-[46px] items-center justify-center border-r border-gray-200 dark:border-gray-800">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="6.25" cy="10" r="5.625" fill="#E80B26" />
                <circle cx="13.75" cy="10" r="5.625" fill="#F59D31" />
                <path d="M10 14.1924C11.1508 13.1625 11.875 11.6657 11.875 9.99979C11.875 8.33383 11.1508 6.8371 10 5.80713C8.84918 6.8371 8.125 8.33383 8.125 9.99979C8.125 11.6657 8.84918 13.1625 10 14.1924Z" fill="#FC6020" />
              </svg>
            </div>
          }
        />
      );

    // ── Radio ─────────────────────────────────────────────────────────────
    case "radio":
      return (
        <Radio
          id={props.id || ""}
          name={props.name || ""}
          value={props.value || ""}
          checked={fValue !== undefined ? (fValue === props.value) : (props.checked ?? false)}
          label={props.label || ""}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          className={props.className}
          disabled={props.disabled}
        />
      );

    // ── Checkbox ──────────────────────────────────────────────────────────
    case "checkbox":
      return (
        <Checkbox
          id={props.id}
          checked={fValue ?? props.checked ?? false}
          label={props.label}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          className={props.className}
          disabled={props.disabled}
        />
      );

    // ── Switch ────────────────────────────────────────────────────────────
    case "switch":
      return (
        <Switch
          label={props.label || ""}
          checked={fValue ?? props.checked}
          defaultChecked={props.defaultChecked}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          disabled={props.disabled}
          color={props.color}
        />
      );

    // ── File ──────────────────────────────────────────────────────────────
    case "file":
      return (
        <FileInput
          label={props.label}
          id={props.id}
          name={props.name}
          disabled={props.disabled}
          className={props.className}
          onChange={(e) => {
            setField?.(e.target.files?.[0] ?? null);
            props.onChange?.(e);
          }}
        />
      );

    // ── Dropzone ──────────────────────────────────────────────────────────
    case "dropzone":
      return (
        <DropZone
          label={props.label}
          onDrop={(files) => {
            setField?.(files);
            props.onDrop?.(files);
          }}
          accept={props.accept}
          className={props.className}
          hint={hint}
          error={err}
          disabled={props.disabled}
        />
      );

    // ── Phone ─────────────────────────────────────────────────────────────
    case "phone":
      return (
        <PhoneInput
          label={props.label}
          id={props.id}
          name={props.name}
          disabled={props.disabled}
          error={err}
          hint={hint}
          className={props.className}
          placeholder={props.placeholder}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
          countries={props.countries}
          selectPosition={props.selectPosition}
        />
      );

    // ── Switcher ──────────────────────────────────────────────────────────
    case "switcher":
      return (
        <DynamicFormSwitcher
          label={props.label}
          options={props.options}
          defaultValue={props.defaultValue}
          value={fValue ?? props.value}
          onChange={(v) => {
            setField?.(v);
            props.onChange?.(v);
          }}
        />
      );

    // ── Hidden ────────────────────────────────────────────────────────────
    case "hidden":
      return (
        <input
          type="hidden"
          name={props.name}
          id={props.id}
          value={fValue ?? props.value ?? ""}
        />
      );

    default:
      const exhaustiveCheck: never = props;
      return exhaustiveCheck;
  }
};

export default SelectTypeInputs;
