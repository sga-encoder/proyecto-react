/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext, useState, useEffect, useMemo, useCallback } from "react";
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
import DynamicFormSwitcher from "../logic/DynamicFormSwitcher";
import { EyeCloseIcon, EyeIcon, TimeIcon } from "../../../icons";
import Icon from "../../ui/Icon";
import { SelectTypeInputsProps, PasswordInputConfig } from "../../../models/Components/form/composite/SelectTypeInputs";
import Box from "../../ui/layout/Box";
import { cn } from "../../ui/utils/propMapper";
 
const LazyFilterSection = React.lazy(() => import('./FilterSection'));
const LazyTableComponent = React.lazy(() => import('../../tables/TableComponent'));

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
            <Icon icon={EyeIcon} size={5} color="gray-500" darkColor="gray-400" />
          ) : (
            <Icon icon={EyeCloseIcon} size={5} color="gray-500" darkColor="gray-400" />
          )}
        </button>
      }
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Formik auto-binding
// ─────────────────────────────────────────────────────────────────────────────

function useFormikField(name?: string) {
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

  const value = formik.values[name];
  const error = formik.errors[name];
  const touched = formik.touched[name];
  const hasError = !!(touched && error);

  return {
    fValue: value,
    fError: hasError,
    fHint: hasError ? String(error) : undefined,
    setField: (val: any) => formik.setFieldValue(name, val),
    setTouched: () => formik.setFieldTouched(name, true),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Dispatcher
// ─────────────────────────────────────────────────────────────────────────────

const SelectTypeInputs: React.FC<SelectTypeInputsProps> = (props) => {
  const { fValue, fError, fHint, setField, setTouched } = useFormikField(props.name);

  const err = props.error ?? fError ?? false;
  const hint = props.hint ?? fHint;

  switch (props.type) {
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
          endIcon={<Icon icon={TimeIcon} size={6} color="gray-500" darkColor="gray-400" />}
        />
      );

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
          className={cn("pl-[62px]", props.className)}
          error={err}
          hint={hint}
          startIcon={
            <Box display="flex" h={11} w="[46px]" align="center" justify="center" borderRight borderColor="gray-200" darkBorderColor="gray-800">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="6.25" cy="10" r="5.625" fill="#E80B26" />
                <circle cx="13.75" cy="10" r="5.625" fill="#F59D31" />
                <path d="M10 14.1924C11.1508 13.1625 11.875 11.6657 11.875 9.99979C11.875 8.33383 11.1508 6.8371 10 5.80713C8.84918 6.8371 8.125 8.33383 8.125 9.99979C8.125 11.6657 8.84918 13.1625 10 14.1924Z" fill="#FC6020" />
              </svg>
            </Box>
          }
        />
      );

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

    case "hidden":
      return (
        <input
          type="hidden"
          name={props.name}
          id={props.id}
          value={fValue ?? props.value ?? ""}
        />
      );

    case "custom":
      return <>{props.render()}</>;

    case "table": {
      const [filteredData, setFilteredData] = useState(props.data);
      const [localFilterValues, setLocalFilterValues] = useState<Record<string, any>>({});
      
      useEffect(() => {
        setFilteredData(props.data);
      }, [props.data]);

      const tableData = props.filterConfig ? filteredData : props.data;

      // Helper to resolve deep paths (e.g. "profile.name")
      const getDeepValue = useCallback((obj: any, path: string) => {
        return path.split('.').reduce((acc, part) => acc && acc[part], obj);
      }, []);

      // Helper to get row ID/Value/Composite Object
      const getRowValue = useCallback((row: any) => {
        if (!row) return null;
        const key = props.rowKey || 'id';

        if (Array.isArray(key)) {
          return key.reduce((acc: any, k: string) => {
            acc[k] = getDeepValue(row, k);
            return acc;
          }, {});
        }

        if (typeof key === 'function') return key(row);

        return getDeepValue(row, key as string);
      }, [props.rowKey, getDeepValue]);

      const areValuesEqual = useCallback((a: any, b: any) => {
        if (a === b) return true;
        if (a && b && typeof a === 'object' && typeof b === 'object') {
          try {
            return JSON.stringify(a) === JSON.stringify(b);
          } catch (e) {
            return false;
          }
        }
        return String(a) === String(b);
      }, []);

      const handleSelectionChange = useCallback((selectedRows: any[]) => {
        const newValue = props.subType === "radio" 
          ? (selectedRows.length > 0 ? getRowValue(selectedRows[0]) : "")
          : selectedRows;

        setField?.(newValue);
        if ('onChange' in props) {
          (props as any).onChange?.(newValue);
        }
      }, [props.subType, getRowValue, setField, (props as any).onChange]);

      const handleClear = useCallback(() => {
        setField?.("");
        if ('onChange' in props) {
          (props as any).onChange?.("");
        }
      }, [setField, (props as any).onChange]);

      // Find the full row object for the selected value (needed for rendering)
      const selectedValue = fValue ?? props.value;
      const selectedFullRow = useMemo(() => {
        if (props.subType !== "radio" || !selectedValue) return null;
        return props.data.find((d: any) => areValuesEqual(getRowValue(d), selectedValue));
      }, [selectedValue, props.data, props.rowKey]);

      const stabilizedSelectedRows = useMemo(() => {
        return selectedFullRow ? [selectedFullRow] : (Array.isArray(selectedValue) ? selectedValue : []);
      }, [selectedFullRow, selectedValue]);

      // If we have a selection and a render function, show the selection view
      if (props.subType === "radio" && selectedFullRow && props.renderSelected) {
        return <>{props.renderSelected(selectedFullRow, handleClear)}</>;
      }

      return (
        <Box className={props.className}>
          {props.label && (
            <Box mb={2}>
              <span className="text-theme-sm font-medium text-gray-700 dark:text-gray-300">
                {props.label}
              </span>
            </Box>
          )}
          
          {props.filterConfig && (
            <Box mb={4}>
              {/* @ts-ignore */}
              <React.Suspense fallback={<div />}>
                {React.createElement(
                  LazyFilterSection as any,
                  {
                    ...props.filterConfig,
                    data: props.data,
                    onFilteredData: setFilteredData,
                    filterValues: localFilterValues,
                    onFilterChange: (name: string, val: any) => setLocalFilterValues(prev => ({ ...prev, [name]: val })),
                    onSearch: (val: string) => {
                      setLocalFilterValues(prev => ({ ...prev, search: val }));
                      props.filterConfig?.onSearch?.(val);
                    }
                  }
                )}
              </React.Suspense>
            </Box>
          )}
  
          <Box border borderColor="gray-200" darkBorderColor="white/[0.05]" rounded="xl" overflow="hidden">
            {/* @ts-ignore */}
            <React.Suspense fallback={<div />}>
              {React.createElement(
                LazyTableComponent as any,
                {
                  data: tableData,
                  columns: props.columns,
                  selectionMode: props.disabled ? "none" : (props.subType === "checkbox" ? "multiple" : "single"),
                  selectedRows: stabilizedSelectedRows,
                  onSelectionChange: handleSelectionChange,
                  rowKey: props.rowKey,
                  pagination: props.pagination,
                  maxRows: props.maxRows,
                  actions: (props as any).actions,
                  shortcutScope: (props as any).shortcutScope,
                }
              )}
            </React.Suspense>
          </Box>
          
          {err && <p className="mt-1 text-sm text-red-500">{hint}</p>}
        </Box>
      );
    }

    default:
      const exhaustiveCheck: never = props;
      return exhaustiveCheck;
  }
};

export default SelectTypeInputs;
