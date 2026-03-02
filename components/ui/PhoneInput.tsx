import * as React from 'react';
import * as PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Command, CommandEmpty, CommandGroup, CommandInput,  CommandItem, CommandList } from './command';
import flags from 'react-phone-number-input/flags';
import { ScrollArea } from './scroll-area';
import { ChevronDown } from 'lucide-react';
import { Button } from './button';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				type={type}
				className={cn(
					'flex h-[51px] w-full rounded-[163px] border border-[#E8E8E8]  px-3.5 py-2 text-base font-medium text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[#28447399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#122536] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
					className
				)}
				ref={ref}
				{...props}
			/>
		);
	}
);
Input.displayName = 'Input';

type PhoneInputProps = Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'onChange' | 'value'
> &
	Omit<PhoneInput.Props<typeof PhoneInput.default>, 'onChange'> & {
		onChange?: (value: PhoneInput.Value) => void;
	};

const PhoneNumberInput: React.ForwardRefExoticComponent<PhoneInputProps> =
	React.forwardRef<
		React.ElementRef<typeof PhoneInput.default>,
		PhoneInputProps
	>(({ className, onChange, ...props }, ref) => {
		return (
			<PhoneInput.default
				ref={ref}
				defaultCountry='NG'
				className={cn(
					'flex rounded-[10.188rem] border border-input [&_input]:border-0 [&_input]:rounded-none [&_input]:rounded-r-[10.188rem] [&>*]:ring-0',
					className
				)}
				flagComponent={FlagComponent}
				countrySelectComponent={CountrySelect}
				inputComponent={Input}
				/**
				 * Handles the onChange event.
				 *
				 * react-phone-number-input might trigger the onChange event as undefined
				 * when a valid phone number is not entered. To prevent this,
				 * the value is coerced to an empty string.
				 *
				 * @param {E164Number | undefined} value - The entered value
				 */
				onChange={(value) => (value ? onChange?.(value) : '')}
				{...props}
			/>
		);
	});
PhoneNumberInput.displayName = 'PhoneNumberInput';


const FlagComponent = ({ country, countryName }: PhoneInput.FlagProps) => {
	const Flag = flags[country];

	return (
		<span className='bg-transparent flex h-4 w-4 overflow-hidden'>
			{Flag && <Flag title={countryName} />}
		</span>
	);
};
FlagComponent.displayName = 'FlagComponent';

type CountrySelectOption = { label: string; value: PhoneInput.Country };

type CountrySelectProps = {
	disabled?: boolean;
	value: PhoneInput.Country;
	onChange: (value: PhoneInput.Country) => void;
	options: CountrySelectOption[];
};

const CountrySelect = ({ value, onChange, options }: CountrySelectProps) => {
	const [open, setOpen] = React.useState(false);

	const handleSelect = React.useCallback(
		(country: PhoneInput.Country) => {
			onChange(country);
		},
		[onChange]
	);

	const selectedCountry = React.useMemo(() => {
		return PhoneInput.getCountries().find((country) => country === value);
	}, [value]);

	return (
		<div className=''>
			<Popover
				open={open}
				onOpenChange={setOpen}
				modal={true}
			>
				<PopoverTrigger asChild>
					<Button
						variant='outline'
						role='combobox'
						aria-expanded={open}
						className='w-fit space-x-1.5  bg-transparent border-0 rounded-none border-r pr-1 hover:bg-transparent hover:text-[#122536]'
					>
						<span className='text-sm text-[#284473]'>
							{selectedCountry
								? ` +${PhoneInput.getCountryCallingCode(selectedCountry)}`
								: 'Phone'}
						</span>

						<ChevronDown className='ml-0.5 h-4 w-4 shrink-0 text-[#284473]' />
					</Button>
				</PopoverTrigger>
				<PopoverContent className='w-[280px] h-[220px] overflow-y-hidden p-0'>
					<Command>
						<CommandInput placeholder='Search country...' />
						<CommandList>
							<ScrollArea className='h-60'>
								<CommandEmpty>No country found.</CommandEmpty>
								<CommandGroup>
									{options.map((country, index) => (
										<CommandItem
											key={index}
											onSelect={() => {
												handleSelect(country.value);
												setOpen(false);
											}}
											className="group"
										>
											<FlagComponent
												country={country.value}
												countryName={country.label}
											/>
											<span className='ml-1 flex-1 text-[#284473] group-hover:text-[#122536]'>{country.label}</span>
											{country.value && (
												<span className='text-[#284473] group-hover:text-[#122536]'>
													{`+${PhoneInput.getCountryCallingCode(
														country.value
													)}`}
												</span>
											)}
										</CommandItem>
									))}
								</CommandGroup>
							</ScrollArea>
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	);
};

export { Input, PhoneNumberInput }
